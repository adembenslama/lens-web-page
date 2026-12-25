import { getDb } from "@/lib/db";

/** Images uploaded from the dashboard. Their id never points to different bytes, so they cache forever. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}\.webp$/.test(id)) return new Response("Not found", { status: 404 });
  const db = await getDb();
  const { rows } = await db.execute({ sql: "SELECT type, bytes FROM media WHERE id = ?", args: [id.slice(0, 36)] });
  if (!rows[0]) return new Response("Not found", { status: 404 });
  return new Response(rows[0].bytes as ArrayBuffer, {
    headers: { "Content-Type": String(rows[0].type), "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
