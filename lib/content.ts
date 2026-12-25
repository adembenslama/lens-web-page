import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, isHosted } from "./db";
import { french } from "./french";
import { seedCollections, settings as seedSettings } from "./seed";
import type { CollectionKey, Collections, Content, Settings } from "./types";

export const CONTENT_TAG = "content";

export async function readCollection<K extends CollectionKey>(key: K): Promise<Collections[K][]> {
  const db = await getDb();
  const { rows } = await db.execute({ sql: "SELECT id, position, published, data FROM items WHERE collection = ? ORDER BY position, id", args: [key] });
  return rows.map((row) => ({
    ...JSON.parse(String(row.data)),
    id: String(row.id),
    position: Number(row.position),
    published: Number(row.published) === 1,
  }));
}

export async function readSettings(): Promise<Settings> {
  const db = await getDb();
  const { rows } = await db.execute("SELECT value FROM kv WHERE key = 'settings'");
  return { ...seedSettings, ...(rows[0] ? JSON.parse(String(rows[0].value)) : {}) };
}

function fromSeed(): Omit<Content, "today"> {
  const numbered = Object.fromEntries(
    Object.entries(seedCollections).map(([key, rows]) => [key, rows.map((row, position) => forDisplay({ ...row, position, published: true }))]),
  );
  return { ...(numbered as unknown as Omit<Content, "today" | "settings">), settings: forDisplay(seedSettings) };
}

/** A text left empty in English shows its French version. */
function forDisplay<T extends object>(row: T): T {
  return Object.fromEntries(
    Object.entries(row).map(([name, value]) => [name, value && typeof value === "object" && "fr" in value ? { fr: french(value.fr), en: value.en || french(value.fr) } : value]),
  ) as T;
}

// The last content read by this process, kept for database outages
const store = globalThis as unknown as { __lensContent?: Omit<Content, "today"> };

/** Everything the public pages need. Refreshed hourly (the agenda depends on the date) and on each dashboard save. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Tunis" }).format(new Date());
  try {
    const [une, films, agenda, prestations, equipe, partenaires, settings] = await Promise.all([
      readCollection("une"),
      readCollection("films"),
      readCollection("agenda"),
      readCollection("prestations"),
      readCollection("equipe"),
      readCollection("partenaires"),
      readSettings(),
    ]);
    const live = <T extends { published: boolean }>(rows: T[]) => rows.filter((row) => row.published).map(forDisplay);
    cacheLife("hours");
    store.__lensContent = {
      une: live(une),
      films: live(films),
      agenda: live(agenda).sort((a, b) => a.date.localeCompare(b.date)),
      prestations: live(prestations),
      equipe: live(equipe),
      partenaires: live(partenaires),
      settings: forDisplay(settings),
    };
    return { ...store.__lensContent, today };
  } catch (error) {
    // Never swap the owner's content for the original one: reuse what this process last read. Without that, throwing
    // makes Next.js keep the page it already has. The built-in content only serves a build that has no database.
    // With a hosted database, always throw: a failed build or refresh leaves the current pages online, while the copy
    // kept by one of several servers may be older than those pages.
    if (isHosted || process.env.VERCEL) throw error;
    const fallback = store.__lensContent ?? (process.env.NEXT_PHASE === "phase-production-build" ? fromSeed() : null);
    if (!fallback) throw error;
    console.error("Database unavailable, reusing earlier content:", error);
    cacheLife("minutes");
    return { ...fallback, today };
  }
}
