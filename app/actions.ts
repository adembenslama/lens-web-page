"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { visitorKey } from "@/lib/auth";
import { allowAttempt, getDb } from "@/lib/db";
import { t } from "@/lib/i18n";
import { addSubscriber } from "@/lib/subscribers";

export type ContactState = { ok: boolean; errors: Partial<Record<"name" | "contact" | "message" | "date" | "form", string>>; values: Record<string, string> };

const PROJECTS = ["mariages", "sport", "entreprise", "photo", "documentaire", "taswirty", "autre"];
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => /^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 8;

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  contact: z.string().trim().max(200, { abort: true }).refine((v) => isEmail(v) || isPhone(v)),
  project: z.string().transform((v) => (PROJECTS.includes(v) ? v : "autre")),
  date: z.union([z.literal(""), z.iso.date()]),
  // Browsers send line breaks as two characters but count them as one
  message: z.string().transform((v) => v.replace(/\r\n/g, "\n").trim()).pipe(z.string().min(1).max(5000)),
});

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const field = (name: string) => String(form.get(name) ?? "");
  const locale = field("locale") === "en" ? "en" : "fr";
  const copy = t(locale).contact.errors;
  const values = Object.fromEntries(["name", "contact", "project", "date", "message"].map((name) => [name, field(name)]));

  // Hidden field that only bots fill in
  if (field("website")) return { ok: true, errors: {}, values: {} };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as "name" | "contact" | "message" | "date";
      errors[key] = copy[key];
    }
    return { ok: false, errors, values };
  }

  try {
    if (!(await allowAttempt(await visitorKey("contact"), 5, 3600_000))) return { ok: false, errors: { form: copy.limit }, values };
    const { name, contact, project, date, message } = parsed.data;
    const db = await getDb();
    await db.execute({
      sql: "INSERT INTO messages (id, created_at, status, name, contact, project, date, body, locale) VALUES (?, ?, 'new', ?, ?, ?, ?, ?, ?)",
      args: [randomUUID(), Date.now(), name, contact, project, date, message, locale],
    });
    return { ok: true, errors: {}, values: {} };
  } catch (error) {
    console.error("Contact form could not be saved:", error);
    return { ok: false, errors: { form: copy.server }, values };
  }
}

export type NewsletterState = { ok: boolean; error: string; email: string };

export async function subscribe(_: NewsletterState, form: FormData): Promise<NewsletterState> {
  const email = String(form.get("email") ?? "").trim();
  const locale = form.get("locale") === "en" ? "en" : "fr";
  const copy = t(locale).newsletter.errors;

  // Hidden field that only bots fill in
  if (form.get("website")) return { ok: true, error: "", email: "" };
  if (email.length > 200 || !z.email().safeParse(email).success) return { ok: false, error: copy.email, email };

  try {
    if (!(await allowAttempt(await visitorKey("newsletter"), 10, 3600_000))) return { ok: false, error: copy.limit, email };
    await addSubscriber(email.toLowerCase(), locale);
    return { ok: true, error: "", email: "" };
  } catch (error) {
    console.error("Newsletter sign-up could not be saved:", error);
    return { ok: false, error: copy.server, email };
  }
}
