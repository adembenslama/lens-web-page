import { SubscriberList } from "@/components/admin/subscriber-list";
import { requireAdmin } from "@/lib/auth";
import { readSubscribers } from "@/lib/subscribers";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  await requireAdmin();
  const { q } = await searchParams;
  const search = (typeof q === "string" ? q : "").trim().slice(0, 200);
  const { subscribers, total, found } = await readSubscribers(search);
  const count = total === 0 ? "Aucune inscription pour le moment." : total === 1 ? "1 personne inscrite." : `${total} personnes inscrites.`;
  return (
    <>
      <header className="title">
        <div>
          <h1>Newsletter</h1>
          <p className="muted">{count} Le site garde les adresses mais n’envoie pas la lettre : téléchargez la liste, puis importez-la dans votre outil d’envoi.</p>
        </div>
        {total > 0 && (
          <form className="downloads" action="/admin/newsletter-csv">
            <button className="btn">Télécharger la liste (CSV)</button>
            <button className="plain" name="pour" value="excel">Version pour Excel</button>
          </form>
        )}
      </header>
      {total > 0 && (
        <form className="search" action="/admin/newsletter">
          <label htmlFor="q">Chercher une adresse</label>
          <div><input id="q" name="q" type="search" defaultValue={search} key={search} /><button className="btn small">Chercher</button></div>
        </form>
      )}
      <SubscriberList subscribers={subscribers} empty={search ? "Aucune adresse ne correspond." : "Les adresses laissées en bas du site arrivent ici."} />
      {found > subscribers.length && <p className="muted pages">Les {subscribers.length} inscriptions les plus récentes sur {found}. Le fichier CSV les contient toutes.</p>}
    </>
  );
}
