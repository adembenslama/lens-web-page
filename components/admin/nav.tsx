"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { collections } from "@/lib/schema";

export function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  const items = [
    ["/admin", "Accueil"],
    ["/admin/messages", "Messages"],
    ["/admin/newsletter", "Newsletter"],
    ...Object.entries(collections).map(([key, value]) => [`/admin/${key}`, value.label]),
    ["/admin/reglages", "Réglages"],
  ];
  return (
    <nav aria-label="Rubriques">
      {items.map(([href, label]) => (
        <Link key={href} href={href} aria-current={(href === "/admin" ? path === href : path.startsWith(href)) ? "page" : undefined}>
          {label}
          {href === "/admin/messages" && unread > 0 && <span className="badge" aria-label={`${unread} non lus`}>{unread}</span>}
        </Link>
      ))}
    </nav>
  );
}
