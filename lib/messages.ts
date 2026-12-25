import "server-only";
import { getDb } from "./db";
import type { Message } from "./types";

const PAGE_SIZE = 50;

/** One page of messages, unread first so that nothing waiting for an answer gets buried. A page past the end gives the last one. */
export async function readMessages(archived: boolean, wanted = 1): Promise<{ messages: Message[]; page: number; more: boolean }> {
  const db = await getDb();
  const where = `status ${archived ? "=" : "<>"} 'archived'`;
  const total = Number((await db.execute(`SELECT COUNT(*) AS n FROM messages WHERE ${where}`)).rows[0].n);
  const last = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(last, Math.max(1, wanted));
  const { rows } = await db.execute({
    sql: `SELECT * FROM messages WHERE ${where} ORDER BY status = 'new' DESC, created_at DESC LIMIT ? OFFSET ?`,
    args: [PAGE_SIZE, (page - 1) * PAGE_SIZE],
  });
  const messages = rows.map((row) => ({
    id: String(row.id),
    createdAt: Number(row.created_at),
    status: String(row.status) as Message["status"],
    name: String(row.name),
    contact: String(row.contact),
    project: String(row.project),
    date: String(row.date),
    body: String(row.body),
    locale: String(row.locale),
  }));
  return { messages, page, more: page < last };
}

export async function countMessages(status: Message["status"]): Promise<number> {
  const { rows } = await (await getDb()).execute({ sql: "SELECT COUNT(*) AS n FROM messages WHERE status = ?", args: [status] });
  return Number(rows[0].n);
}
