import Link from "next/link";
import { notFound } from "next/navigation";
import { EditForm } from "@/components/admin/edit-form";
import { requireAdmin } from "@/lib/auth";
import { readCollection } from "@/lib/content";
import { collections, isCollection } from "@/lib/schema";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function ItemPage({ params }: { params: Promise<{ collection: string; id: string }> }) {
  await requireAdmin();
  const { collection, id } = await params;
  if (!isCollection(collection)) notFound();
  const definition = collections[collection];
  const isNew = id === "nouveau";
  const item = isNew ? {} : (await readCollection(collection)).find((row) => row.id === id);
  if (!item) notFound();
  return (
    <>
      <header className="title">
        <div><p><Link href={`/admin/${collection}`}>{definition.label}</Link></p><h1>{isNew ? definition.add : `Modifier : ${definition.singular.toLowerCase()}`}</h1></div>
      </header>
      <EditForm groups={[{ title: "", fields: definition.fields }]} initial={item as Record<string, unknown>} target={{ collection, id: isNew ? null : id }} cancel={`/admin/${collection}`} />
    </>
  );
}
