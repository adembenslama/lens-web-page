"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const empty: ContactState = { ok: false, errors: {}, values: {} };

export function ContactForm({ locale, project = "mariages" }: { locale: Locale; project?: string }) {
  const [round, setRound] = useState(0);
  return <Form key={round} locale={locale} project={project} again={() => setRound(round + 1)} />;
}

function Form({ locale, project, again }: { locale: Locale; project: string; again: () => void }) {
  const copy = t(locale).contact;
  const [state, action, pending] = useActionState(async (previous: ContactState, data: FormData): Promise<ContactState> => {
    try {
      return await sendMessage(previous, data);
    } catch {
      // The connection dropped: keep what was written
      const values = Object.fromEntries([...data].filter((pair): pair is [string, string] => typeof pair[1] === "string"));
      return { ok: false, errors: { form: copy.errors.server }, values };
    }
  }, empty);
  const { errors, values } = state;
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const handled = useRef(empty);

  // Links such as /contact#sport arrive with the right project selected
  useEffect(() => {
    const wanted = location.hash.slice(1);
    const select = form.current?.elements.namedItem("project");
    if (wanted in copy.projects && select instanceof HTMLSelectElement) select.value = wanted;
  }, [copy.projects]);

  // Effects run again when the visitor comes back to a page kept in memory: move the focus once per answer only
  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.ok) done.current?.focus();
    else form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.ok) {
    return (
      <div className="sent" ref={done} tabIndex={-1} role="status">
        <h3>{copy.sent}</h3>
        <p>{copy.sentText}</p>
        <button type="button" className="link as-link" onClick={again}>{copy.again}</button>
      </div>
    );
  }

  const invalid = (name: "name" | "contact" | "date" | "message") =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  const note = (name: "name" | "contact" | "date" | "message") => errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <form className="form" ref={form} action={action} noValidate>
      <input type="hidden" name="locale" value={locale} />
      <div className="trap" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="name">{copy.name}</label>
        <input id="name" name="name" autoComplete="name" required defaultValue={values.name} {...invalid("name")} />
        {note("name")}
      </div>
      <div>
        <label htmlFor="reach">{copy.contact}</label>
        <input id="reach" name="contact" autoComplete="email" required defaultValue={values.contact} {...invalid("contact")} />
        {note("contact")}
      </div>
      <div>
        <label htmlFor="project">{copy.project}</label>
        {/* The key makes a returned choice survive the reset React does after each send */}
        <select key={values.project ?? project} id="project" name="project" defaultValue={values.project ?? project}>
          {Object.entries(copy.projects).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="date">{copy.date}</label>
        <input id="date" name="date" type="date" defaultValue={values.date} {...invalid("date")} />
        {note("date")}
      </div>
      <div className="wide">
        <label htmlFor="message">{copy.message}</label>
        <textarea id="message" name="message" required maxLength={5000} defaultValue={values.message} {...invalid("message")} />
        {note("message")}
      </div>
      <div className="wide">
        <button className="btn" disabled={pending}>{pending ? copy.sending : copy.send}</button>
        <div role="alert">{errors.form && <p className="error">{errors.form}</p>}</div>
      </div>
    </form>
  );
}
