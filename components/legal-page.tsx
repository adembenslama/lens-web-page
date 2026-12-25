import { getContent } from "@/lib/content";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function LegalPage({ locale }: { locale: Locale }) {
  const { settings } = await getContent();
  const page = t(locale).pages.legal;
  return (
    <div className="wrap">
      <article className="plain">
        <h1>{page.title}</h1>
        {page.blocks.map(([title, text]) => <section key={title}><h2 className="h3">{title}</h2><p>{text}</p></section>)}
        <section>
          <h2 className="h3">{page.seat}</h2>
          <p>{settings.address[locale]}<br />{settings.phone}<br />{settings.email}</p>
        </section>
      </article>
    </div>
  );
}
