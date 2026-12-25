"use client";

import { deleteMessage, setMessageStatus } from "@/app/admin/actions";
import { fullDate } from "@/lib/dates";
import { t } from "@/lib/i18n";
import type { Message } from "@/lib/types";
import { useRun } from "./use-run";

const when = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Tunis" });

export function MessageList({ messages, empty }: { messages: Message[]; empty: string }) {
  const { pending, run, notice } = useRun();
  const projects = t("fr").contact.projects as Record<string, string>;

  const longDate = (value: string) => (Number.isNaN(Date.parse(value)) ? value : fullDate(value, "fr"));

  if (messages.length === 0) return <>{notice}<p className="muted">{empty}</p></>;
  return (
    <>
    {notice}
    <ul className="messages" aria-busy={pending}>
      {messages.map((message) => (
        <li key={message.id} className={message.status}>
          <div className="message-head">
            <h3>{message.name}</h3>
            <span className="muted">{when.format(message.createdAt)}</span>
          </div>
          <p className="muted">
            {projects[message.project] ?? message.project}
            {message.date && `, pour le ${longDate(message.date)}`}
            {message.locale === "en" && ", écrit depuis le site en anglais"}
          </p>
          <p className="message-body">{message.body}</p>
          <div className="row-actions">
            <a className="btn small" href={message.contact.includes("@") ? `mailto:${encodeURIComponent(message.contact).replace("%40", "@")}` : `tel:${message.contact.replace(/[^+\d]/g, "")}`}>{message.contact}</a>
            {message.status === "new" && <button disabled={pending} onClick={() => run(() => setMessageStatus(message.id, "read"))}>Marquer comme lu</button>}
            {message.status === "read" && <button disabled={pending} onClick={() => run(() => setMessageStatus(message.id, "new"))}>Marquer comme non lu</button>}
            {message.status === "archived"
              ? <button disabled={pending} onClick={() => run(() => setMessageStatus(message.id, "read"))}>Désarchiver</button>
              : <button disabled={pending} onClick={() => run(() => setMessageStatus(message.id, "archived"))}>Archiver</button>}
            <button className="danger" disabled={pending} onClick={() => confirm(`Supprimer définitivement le message de ${message.name} ?`) && run(() => deleteMessage(message.id))}>Supprimer</button>
          </div>
        </li>
      ))}
    </ul>
    </>
  );
}
