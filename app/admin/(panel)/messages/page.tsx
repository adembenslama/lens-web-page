import Link from "next/link";
import { MessageList } from "@/components/admin/message-list";
import { requireAdmin } from "@/lib/auth";
import { countMessages, readMessages } from "@/lib/messages";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ vue?: string; page?: string }> }) {
  await requireAdmin();
  const { vue, page: raw } = await searchParams;
  const archived = vue === "archives";
  const [{ messages, page, more }, stored] = await Promise.all([readMessages(archived, Math.trunc(Number(raw)) || 1), countMessages("archived")]);
  const link = (target: number) => `/admin/messages?${archived ? "vue=archives&" : ""}page=${target}`;
  return (
    <>
      <header className="title"><h1>Messages</h1></header>
      <nav className="views" aria-label="Classement">
        <Link href="/admin/messages" aria-current={archived ? undefined : "page"}>Reçus</Link>
        <Link href="/admin/messages?vue=archives" aria-current={archived ? "page" : undefined}>Archivés ({stored})</Link>
      </nav>
      <MessageList key={`${archived}-${page}`} messages={messages} empty={archived ? "Aucun message archivé." : "Aucun message pour le moment. Les demandes envoyées depuis le site arrivent ici."} />
      {(page > 1 || more) && (
        <p className="pages">
          {page > 1 && <Link href={link(page - 1)}>Plus récents</Link>}
          {more && <Link href={link(page + 1)}>Plus anciens</Link>}
        </p>
      )}
    </>
  );
}
