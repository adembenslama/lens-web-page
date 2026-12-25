import Link from "next/link";
import { notFound } from "next/navigation";
import { ItemList, type Row } from "@/components/admin/item-list";
import { requireAdmin } from "@/lib/auth";
import { readCollection } from "@/lib/content";
import { fullDate, until } from "@/lib/dates";
import { collections, isCollection } from "@/lib/schema";
import type { L } from "@/lib/types";

const groups: Record<string, string> = { mariages: "Mariages", sport: "Sport", entreprise: "Entreprise" };

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function CollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  await requireAdmin();
  const { collection } = await params;
  if (!isCollection(collection)) notFound();
  const definition = collections[collection];
  const items = (await readCollection(collection)) as unknown as (Record<string, unknown> & { id: string; published: boolean })[];
  if (definition.sorted) items.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  const rows: Row[] = items.map((item) => {
    const title = item[definition.title];
    return {
      id: item.id,
      published: item.published,
      title: typeof title === "string" ? title : (title as L).fr,
      detail: [item.date && fullDate(String(item.date), "fr"), item.endDate && String(item.endDate) > String(item.date) && until(String(item.endDate), "fr"), item.client, (item.place as L)?.fr, (item.role as L)?.fr].filter(Boolean).join(", "),
      image: String(item.image ?? item.poster ?? item.photo ?? item.logo ?? ""),
      dark: Boolean(item.logo),
      group: definition.sorted ? "" : groups[String(item.discipline)] ?? "",
    };
  });

  return (
    <>
      <header className="title">
        <div><h1>{definition.label}</h1><p className="muted">{definition.help}</p></div>
        <Link className="btn" href={`/admin/${collection}/nouveau`}>{definition.add}</Link>
      </header>
      <ItemList collection={collection} rows={rows} sortable={!definition.sorted} />
    </>
  );
}
