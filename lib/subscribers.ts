import "server-only";
import { getDb } from "./db";

export type Subscriber = { email: string; createdAt: number; locale: string };

const read = (row: Record<string, unknown>): Subscriber => ({ email: String(row.email), createdAt: Number(row.created_at), locale: String(row.locale) });

/** Signing up twice changes nothing, and the visitor is not told whether an address was already there. */
export async function addSubscriber(email: string, locale: string) {
  await (await getDb()).execute({
    sql: "INSERT OR IGNORE INTO subscribers (email, created_at, locale) VALUES (?, ?, ?)",
    args: [email, Date.now(), locale],
  });
}

export const SHOWN = 100;

/** The latest addresses, or those containing `search`, with the total for the whole list. */
export async function readSubscribers(search = ""): Promise<{ subscribers: Subscriber[]; total: number; found: number }> {
  const db = await getDb();
  const like = `%${search.toLowerCase().replace(/[\\%_]/g, "\\$&")}%`;
  const where = "WHERE email LIKE ? ESCAPE '\\'";
  const [all, matching, list] = [
    await db.execute("SELECT COUNT(*) AS n FROM subscribers"),
    await db.execute({ sql: `SELECT COUNT(*) AS n FROM subscribers ${where}`, args: [like] }),
    await db.execute({ sql: `SELECT * FROM subscribers ${where} ORDER BY created_at DESC, email LIMIT ?`, args: [like, SHOWN] }),
  ];
  return { subscribers: list.rows.map(read), total: Number(all.rows[0].n), found: Number(matching.rows[0].n) };
}

export async function allSubscribers(): Promise<Subscriber[]> {
  const { rows } = await (await getDb()).execute("SELECT * FROM subscribers ORDER BY created_at, email");
  return rows.map(read);
}
