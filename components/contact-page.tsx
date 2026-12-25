import { getContent } from "@/lib/content";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { ContactSection } from "./contact-section";

export async function ContactPage({ locale }: { locale: Locale }) {
  const { settings } = await getContent();
  return (
    <>
      {/* Links such as /contact#sport need a target, or the page would open at the old scroll position */}
      <div className="targets" aria-hidden="true">{Object.keys(t(locale).contact.projects).map((key) => <span key={key} id={key} />)}</div>
      <ContactSection locale={locale} settings={settings} heading="h1" />
    </>
  );
}
