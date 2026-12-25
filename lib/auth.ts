import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "lens_admin";
const DAYS = 7;

const sha = (value: string) => createHash("sha256").update(value).digest();

function config() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.SESSION_SECRET ?? "";
  return password.length >= 12 && secret.length >= 32 ? { password, secret } : null;
}

export const isConfigured = () => config() !== null;

// The password is part of the key, so changing it signs everyone out.
const sign = (expires: string, c: { password: string; secret: string }) =>
  createHmac("sha256", c.secret).update(`${expires}.${sha(c.password).toString("hex")}`).digest("base64url");

export function checkPassword(input: string): boolean {
  const c = config();
  return c !== null && timingSafeEqual(sha(input), sha(c.password));
}

export async function startSession() {
  const c = config();
  if (!c) throw new Error("Admin is not configured");
  const expires = String(Date.now() + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, c)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin(): Promise<boolean> {
  const value = (await cookies()).get(COOKIE)?.value;
  const c = config();
  if (!value || !c) return false;
  const [expires, signature = ""] = value.split(".");
  await io();
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  return timingSafeEqual(sha(signature), sha(sign(expires, c)));
}

/** Call first in every dashboard page and every dashboard action, or check isAdmin() where a redirect would lose work. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** Anonymous per-visitor key for rate limits. The address itself is never stored. */
export async function visitorKey(scope: string): Promise<string> {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? "local";
  return `${scope}:${createHmac("sha256", process.env.SESSION_SECRET ?? "lens").update(ip).digest("hex").slice(0, 32)}`;
}
