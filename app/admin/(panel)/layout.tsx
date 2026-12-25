import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/nav";
import { Logo } from "@/components/logo";
import { requireAdmin } from "@/lib/auth";
import { countMessages } from "@/lib/messages";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="panel">
      <aside>
        <Link href="/admin" aria-label="Accueil du tableau de bord"><Logo /></Link>
        <AdminNav unread={await countMessages("new")} />
        <div className="aside-end">
          <a href="/" target="_blank">Voir le site</a>
          <form action={signOut}><button>Se déconnecter</button></form>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
