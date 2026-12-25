"use client";

import Image from "next/image";
import Link from "next/link";
import { deleteItem, swapItems, setPublished } from "@/app/admin/actions";
import { useRun } from "./use-run";

export type Row = { id: string; title: string; detail: string; image: string; dark: boolean; group: string; published: boolean };

export function ItemList({ collection, rows, sortable }: { collection: string; rows: Row[]; sortable: boolean }) {
  const { pending, run, notice } = useRun();

  if (rows.length === 0) return <p className="muted">Rien ici pour le moment.</p>;
  const groups = [...new Set(rows.map((row) => row.group))];
  return <>{notice}{groups.map((group) => {
    const own = rows.filter((row) => row.group === group);
    return (
      <section key={group}>
        {group && <h2>{group}</h2>}
        <ul className="items" aria-busy={pending}>
          {own.map((row, index) => (
            <li key={row.id} className={row.published ? undefined : "hidden-item"}>
              {row.image && <span className={`thumb${row.dark ? " dark" : ""}`}><Image src={row.image} alt="" width={160} height={90} /></span>}
              <div className="item-text">
                <Link href={`/admin/${collection}/${row.id}`}>{row.title}</Link>
                <span className="muted">{row.published ? row.detail : `Masqué${row.detail ? `, ${row.detail}` : ""}`}</span>
              </div>
              <div className="row-actions">
                {sortable && (
                  <>
                    <button disabled={pending || index === 0} aria-label={`Monter ${row.title}`} onClick={() => run(() => swapItems(collection, row.id, own[index - 1].id))}>Monter</button>
                    <button disabled={pending || index === own.length - 1} aria-label={`Descendre ${row.title}`} onClick={() => run(() => swapItems(collection, row.id, own[index + 1].id))}>Descendre</button>
                  </>
                )}
                <button disabled={pending} aria-label={`${row.published ? "Masquer" : "Afficher"} ${row.title}`} onClick={() => run(() => setPublished(row.id, !row.published))}>{row.published ? "Masquer" : "Afficher"}</button>
                <button className="danger" disabled={pending} aria-label={`Supprimer ${row.title}`} onClick={() => confirm(`Supprimer définitivement « ${row.title} » ?`) && run(() => deleteItem(row.id))}>Supprimer</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  })}</>;
}
