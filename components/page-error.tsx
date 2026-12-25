"use client";

import { useEffect } from "react";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function PageError({ locale, error, retry }: { locale: Locale; error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  const copy = t(locale).broken;
  return (
    <section className="wrap">
      <div className="plain" role="alert">
        <h1>{copy.title}</h1>
        <p className="lead">{copy.text}</p>
        <p className="actions" style={{ marginTop: "2rem" }}><button className="btn" onClick={() => retry()}>{copy.retry}</button></p>
      </div>
    </section>
  );
}
