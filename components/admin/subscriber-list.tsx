"use client";

import { deleteSubscriber } from "@/app/admin/actions";
import type { Subscriber } from "@/lib/subscribers";
import { useRun } from "./use-run";

const when = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Africa/Tunis" });

export function SubscriberList({ subscribers, empty }: { subscribers: Subscriber[]; empty: string }) {
  const { pending, run, notice } = useRun();
  if (subscribers.length === 0) return <>{notice}<p className="muted">{empty}</p></>;
  return (
    <>
      {notice}
      <ul className="items" aria-busy={pending}>
        {subscribers.map((one) => (
          <li key={one.email}>
            <div className="item-text">
              <b>{one.email}</b>
              <span className="muted">{when.format(one.createdAt)}{one.locale === "en" && ", depuis le site en anglais"}</span>
            </div>
            <div className="row-actions">
              <button className="danger" disabled={pending} aria-label={`Désinscrire ${one.email}`} onClick={() => confirm(`Retirer ${one.email} de la liste ?`) && run(() => deleteSubscriber(one.email))}>Désinscrire</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
