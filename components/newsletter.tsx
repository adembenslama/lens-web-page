"use client";

import { useActionState, useEffect, useRef } from "react";
import { subscribe, type NewsletterState } from "@/app/actions";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const empty: NewsletterState = { ok: false, error: "", email: "" };

export function Newsletter({ locale }: { locale: Locale }) {
  const copy = t(locale).newsletter;
  const [state, action, pending] = useActionState(async (previous: NewsletterState, data: FormData): Promise<NewsletterState> => {
    try {
      return await subscribe(previous, data);
    } catch {
      // The connection dropped: keep the address
      return { ok: false, error: copy.errors.server, email: String(data.get("email") ?? "") };
    }
  }, empty);
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const handled = useRef(empty);

  // Move the focus once per answer, not each time a page kept in memory comes back
  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.ok) done.current?.focus();
    else input.current?.focus();
  }, [state]);

  return (
    <section className="letter" aria-labelledby="newsletter">
      <div>
        <h2 id="newsletter">{copy.title}</h2>
        <p>{copy.text}</p>
      </div>
      {state.ok ? (
        <p className="done" ref={done} tabIndex={-1} role="status">{copy.done}</p>
      ) : (
        <form action={action} noValidate>
          <input type="hidden" name="locale" value={locale} />
          <div className="trap" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label htmlFor="newsletter-email">{copy.email}</label>
          <div className="line">
            <input ref={input} id="newsletter-email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={state.email} aria-invalid={state.error ? true : undefined} aria-describedby={state.error ? "newsletter-error" : "newsletter-note"} />
            <button className="btn" disabled={pending}>{pending ? copy.sending : copy.send}</button>
          </div>
          <div role="alert">{state.error && <p className="error" id="newsletter-error">{state.error}</p>}</div>
          <p className="fineprint" id="newsletter-note">{copy.note}</p>
        </form>
      )}
    </section>
  );
}
