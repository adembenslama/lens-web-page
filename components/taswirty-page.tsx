import Link from "next/link";
import { getContent } from "@/lib/content";
import { TASWIRTY_URL, routes, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { Mark } from "./logo";
import { TaswirtyName } from "./taswirty-name";
import { Wall } from "./wall";

export async function TaswirtyPage({ locale }: { locale: Locale }) {
  const { settings } = await getContent();
  const copy = t(locale);
  const page = copy.pages.taswirty;
  return (
    <div className="tas">
      <div className="wrap">
        <div className="grid">
          <div className="text">
            <TaswirtyName />
            <h1 className="h2">{copy.taswirty.title}</h1>
            <p>{copy.taswirty.text}</p>
            <p className="tas-count"><strong>{settings.taswirtyPhotos[locale]}</strong> {copy.taswirty.count}</p>
            <a className="btn" href={TASWIRTY_URL[locale]} rel="noopener">{copy.taswirty.cta}</a>
            <p className="tas-by"><Mark /> {copy.taswirty.by}</p>
          </div>
          <Wall found={copy.taswirty.found} />
        </div>
        <div className="rows">
          <section className="row">
            <h2>{page.howTitle}</h2>
            <ol>{page.how.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
          </section>
          <section className="row">
            <h2>{page.whoTitle}</h2>
            <ul>{page.who.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
          </section>
          <section className="row">
            <h2>{page.privacyTitle}</h2>
            <div><p>{page.privacy}</p><p>{page.languages}</p></div>
          </section>
        </div>
      </div>
      <div className="bottom">
        <div className="wrap">
          <h2>{page.organise}</h2>
          <Link className="btn" href={`${routes[locale].contact}#taswirty`}>{copy.hero.cta}</Link>
        </div>
      </div>
    </div>
  );
}
