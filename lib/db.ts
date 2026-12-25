import "server-only";
import { mkdirSync } from "node:fs";
import { createClient, type Client, type InStatement } from "@libsql/client";
import { seedCollections, settings as seedSettings } from "./seed";

/**
 * One SQLite-compatible database for everything.
 * Locally (or on a VPS) it is a file; on Vercel it is a hosted libSQL database. Turso sets the TURSO_ names itself.
 */
const url = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL || "file:./data/lens.db";
/** On a separate server rather than in a file here */
export const isHosted = !url.startsWith("file:");
const authToken = process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN;

/** Raise this whenever the tables below change: a database that already has this version is not set up again. */
const SCHEMA = "1";

const store = globalThis as unknown as { __lensDb?: Promise<Client> };

async function open(): Promise<Client> {
  // Vercel throws written files away, so messages would be lost without a word
  if (process.env.VERCEL && !isHosted) throw new Error("No hosted database: set DATABASE_URL and DATABASE_AUTH_TOKEN");
  if (url.startsWith("file:./")) mkdirSync(url.slice(5).replace(/\/[^/]*$/, ""), { recursive: true });
  // With a file, other processes (build workers) may hold the lock: wait for it. Inside one process a single
  // connection makes requests queue, because waiting for a lock held by the same process would block it.
  const options = isHosted ? { authToken, fetch: request } : { timeout: 8000, concurrency: 1 };
  const db = createClient({ url, ...options });
  if (await isReady(db)) return db;
  // One batch is one request and all or nothing, so a distant database is set up quickly and never by halves
  await db.batch(
    [
      `CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, collection TEXT NOT NULL, position INTEGER NOT NULL, published INTEGER NOT NULL DEFAULT 1, data TEXT NOT NULL)`,
      `CREATE INDEX IF NOT EXISTS items_by_collection ON items (collection, position)`,
      `CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY, created_at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new', name TEXT NOT NULL, contact TEXT NOT NULL, project TEXT NOT NULL, date TEXT NOT NULL, body TEXT NOT NULL, locale TEXT NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, created_at INTEGER NOT NULL, locale TEXT NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, type TEXT NOT NULL, bytes BLOB NOT NULL, created_at INTEGER NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS attempts (key TEXT NOT NULL, at INTEGER NOT NULL)`,
      `CREATE INDEX IF NOT EXISTS attempts_by_key ON attempts (key, at)`,
      ...seed(),
      { sql: "INSERT OR REPLACE INTO kv VALUES ('schema', ?)", args: [SCHEMA] },
    ],
    "write",
  );
  return db;
}

/**
 * How the hosted database is called. "no-store" because Next.js otherwise keeps the answers read during a build and
 * reuses them in the next one, bringing back deleted content. The time limit lets a form show its error message.
 */
const request = (input: Request) => fetch(input, { cache: "no-store", signal: AbortSignal.timeout(10_000) });

async function isReady(db: Client): Promise<boolean> {
  const { rows: tables } = await db.execute("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'kv'");
  if (tables.length === 0) return false;
  const { rows } = await db.execute({ sql: "SELECT 1 FROM kv WHERE key = 'schema' AND value = ?", args: [SCHEMA] });
  return rows.length > 0;
}

/** Fills a new database once: the "seeded" flag means later deletions in the dashboard are never undone. */
function seed(): InStatement[] {
  const once = "WHERE NOT EXISTS (SELECT 1 FROM kv WHERE key = 'seeded')";
  return [
    ...Object.entries(seedCollections).flatMap(([collection, rows]) =>
      rows.map(({ id, ...data }, position) => ({
        sql: `INSERT OR IGNORE INTO items (id, collection, position, published, data) SELECT ?, ?, ?, 1, ? ${once}`,
        args: [id, collection, position, JSON.stringify(data)],
      })),
    ),
    { sql: `INSERT OR IGNORE INTO kv SELECT 'settings', ? ${once}`, args: [JSON.stringify(seedSettings)] },
    "INSERT OR IGNORE INTO kv VALUES ('seeded', '1')",
  ];
}

export function getDb(): Promise<Client> {
  store.__lensDb ??= open().catch((error) => {
    store.__lensDb = undefined;
    throw error;
  });
  return store.__lensDb;
}

/** Sliding-window limiter. Returns false once `max` attempts were made within `windowMs`. */
export async function allowAttempt(key: string, max: number, windowMs: number): Promise<boolean> {
  const db = await getDb();
  const now = Date.now();
  await db.execute({ sql: "DELETE FROM attempts WHERE at < ?", args: [now - 24 * 3600_000] });
  // One statement, so requests arriving together cannot all pass the check before any is counted
  const result = await db.execute({
    sql: "INSERT INTO attempts SELECT ?, ? WHERE (SELECT COUNT(*) FROM attempts WHERE key = ? AND at > ?) < ?",
    args: [key, now, key, now - windowMs, max],
  });
  return result.rowsAffected === 1;
}
