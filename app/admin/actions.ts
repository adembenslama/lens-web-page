"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { checkPassword, endSession, isAdmin, isConfigured, requireAdmin, startSession, visitorKey } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import { allowAttempt, getDb } from "@/lib/db";
import { buildSchema, collections, isCollection, settingsFields } from "@/lib/schema";

export type FormState = { errors: Record<string, string>; saved?: number };

// Redirecting would wipe the form being filled in, so forms get a message instead
const EXPIRED = "Votre session a expiré. Reconnectez-vous dans un autre onglet, puis enregistrez de nouveau ici.";

export async function signIn(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  if (!isConfigured()) return { error: "L’accès n’est pas encore configuré." };
  try {
    if (!(await allowAttempt(await visitorKey("login"), 8, 15 * 60_000))) return { error: "Trop d’essais. Réessayez dans 15 minutes." };
  } catch (error) {
    console.error(error);
    return { error: "La base de données ne répond pas. Réessayez dans un instant." };
  }
  if (!checkPassword(String(form.get("password") ?? ""))) return { error: "Mot de passe incorrect." };
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

function validate(fields: Parameters<typeof buildSchema>[0], values: unknown) {
  const parsed = buildSchema(fields).safeParse(values);
  if (parsed.success) return { data: parsed.data };
  return { errors: Object.fromEntries(parsed.error.issues.map((issue) => [issue.path.join("."), issue.message])) };
}

export async function saveItem(collection: string, id: string | null, values: unknown): Promise<FormState> {
  if (!(await isAdmin())) return { errors: { form: EXPIRED } };
  await startSession();
  if (!isCollection(collection)) return { errors: { form: "Rubrique inconnue." } };
  const { data, errors } = validate(collections[collection].fields, values);
  if (!data) return { errors };
  if (typeof data.endDate === "string" && data.endDate && data.date && data.endDate < String(data.date)) {
    return { errors: { endDate: "Le dernier jour doit être après la date de début." } };
  }
  if (data.endDate && !data.date) return { errors: { date: "Indiquez aussi le premier jour." } };
  const db = await getDb();
  if (id) {
    const result = await db.execute({ sql: "UPDATE items SET data = ? WHERE id = ? AND collection = ?", args: [JSON.stringify(data), id, collection] });
    if (result.rowsAffected === 0) return { errors: { form: "Cet élément n’existe plus." } };
  } else {
    await db.execute({
      sql: "INSERT INTO items (id, collection, position, published, data) SELECT ?, ?, COALESCE(MAX(position), -1) + 1, 1, ? FROM items WHERE collection = ?",
      args: [randomUUID(), collection, JSON.stringify(data), collection],
    });
  }
  updateTag(CONTENT_TAG);
  redirect(`/admin/${collection}`);
}

export async function saveSettings(values: unknown): Promise<FormState> {
  if (!(await isAdmin())) return { errors: { form: EXPIRED } };
  await startSession();
  const { data, errors } = validate(settingsFields.flatMap((group) => group.fields), values);
  if (!data) return { errors };
  const db = await getDb();
  await db.execute({ sql: "INSERT INTO kv VALUES ('settings', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value", args: [JSON.stringify(data)] });
  updateTag(CONTENT_TAG);
  return { errors: {}, saved: Date.now() };
}

export async function setPublished(id: string, published: boolean) {
  await requireAdmin();
  await (await getDb()).execute({ sql: "UPDATE items SET published = ? WHERE id = ?", args: [published ? 1 : 0, id] });
  updateTag(CONTENT_TAG);
}

/** Swaps two items. The list shows films by discipline, so the neighbour on screen may not be the neighbour in the table. */
export async function swapItems(collection: string, id: string, otherId: string) {
  await requireAdmin();
  if (!isCollection(collection)) return;
  const tx = await (await getDb()).transaction("write");
  try {
    const { rows } = await tx.execute({ sql: "SELECT id FROM items WHERE collection = ? ORDER BY position, id", args: [collection] });
    const ids = rows.map((row) => String(row.id));
    const from = ids.indexOf(id);
    const to = ids.indexOf(otherId);
    if (from >= 0 && to >= 0) {
      [ids[from], ids[to]] = [ids[to], ids[from]];
      await tx.batch(ids.map((value, position) => ({ sql: "UPDATE items SET position = ? WHERE id = ?", args: [position, value] })));
    }
    await tx.commit();
  } finally {
    tx.close();
  }
  updateTag(CONTENT_TAG);
}

export async function deleteItem(id: string) {
  await requireAdmin();
  await (await getDb()).execute({ sql: "DELETE FROM items WHERE id = ?", args: [id] });
  updateTag(CONTENT_TAG);
}

export async function uploadImage(form: FormData): Promise<{ url?: string; error?: string }> {
  if (!(await isAdmin())) return { error: "Votre session a expiré. Reconnectez-vous dans un autre onglet, puis choisissez l’image de nouveau." };
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choisissez une image." };
  let bytes: Buffer;
  try {
    bytes = await sharp(Buffer.from(await file.arrayBuffer())).rotate().resize(2400, 2400, { fit: "inside", withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
  } catch {
    return { error: "Ce fichier n’est pas une image lisible. Essayez en JPG ou PNG." };
  }
  const id = randomUUID();
  await (await getDb()).execute({ sql: "INSERT INTO media VALUES (?, 'image/webp', ?, ?)", args: [id, new Uint8Array(bytes), Date.now()] });
  return { url: `/media/${id}.webp` };
}

export async function setMessageStatus(id: string, status: "new" | "read" | "archived") {
  await requireAdmin();
  if (!["new", "read", "archived"].includes(status)) return;
  await (await getDb()).execute({ sql: "UPDATE messages SET status = ? WHERE id = ?", args: [status, id] });
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await (await getDb()).execute({ sql: "DELETE FROM messages WHERE id = ?", args: [id] });
}

export async function deleteSubscriber(email: string) {
  await requireAdmin();
  await (await getDb()).execute({ sql: "DELETE FROM subscribers WHERE email = ?", args: [email] });
}
