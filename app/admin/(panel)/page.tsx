import Link from "next/link";
import { MessageList } from "@/components/admin/message-list";
import { requireAdmin } from "@/lib/auth";
import { readCollection } from "@/lib/content";
import { fullDate } from "@/lib/dates";
import { countMessages, readMessages } from "@/lib/messages";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function AdminHome() {
  await requireAdmin();
  const [{ messages }, unread, agenda] = await Promise.all([readMessages(false), countMessages("new"), readCollection("agenda")]);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Tunis" }).format(new Date());
  const next = agenda.filter((item) => item.published && (item.endDate || item.date) >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  return (
    <>
      <header className="title"><h1>Bonjour</h1></header>
      <div className="two">
        <section>
          <h2>{unread === 0 ? "Aucun nouveau message" : unread === 1 ? "1 nouveau message" : `${unread} nouveaux messages`}</h2>
          <MessageList messages={messages.filter((message) => message.status === "new").slice(0, 5)} empty="Les demandes envoyées depuis le site arrivent ici." />
          <p><Link href="/admin/messages">Tous les messages</Link></p>
        </section>
        <section>
          <h2>Prochaines dates</h2>
          {next.length === 0 && <p className="muted">Aucune date à venir.</p>}
          <ul className="plain-list">
            {next.map((item) => (
              <li key={item.id}><Link href={`/admin/agenda/${item.id}`}>{item.title}</Link><span className="muted">{fullDate(item.date, "fr")}, {item.place.fr}</span></li>
            ))}
          </ul>
          <p><Link href="/admin/agenda/nouveau">Ajouter une date</Link></p>
        </section>
      </div>
    </>
  );
}
