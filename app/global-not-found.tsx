import type { Metadata } from "next";
import { sans } from "@/components/fonts";
import { Logo } from "@/components/logo";
import { t } from "@/lib/i18n";
import "./site.css";

export const metadata: Metadata = { title: "404 | Lens Production", robots: { index: false } };

export default function GlobalNotFound() {
  const fr = t("fr").notFound;
  const en = t("en").notFound;
  return (
    <html lang="fr" className={sans.variable}>
      <body>
        <main className="wrap">
          <article className="plain">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <p style={{ marginBottom: "4rem" }}><a href="/"><Logo /></a></p>
            <h1>{fr.title}</h1>
            <p className="lead">{fr.text}</p>
            <p className="lead" lang="en">{en.text}</p>
            <p className="actions" style={{ marginTop: "2rem" }}>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="btn" href="/">{fr.back}</a>
              <a className="link" href="/en" lang="en">{en.back}</a>
            </p>
          </article>
        </main>
      </body>
    </html>
  );
}
