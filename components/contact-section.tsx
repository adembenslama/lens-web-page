import { t } from "@/lib/i18n";
import type { Locale, Settings } from "@/lib/types";
import { ContactForm } from "./contact-form";

export function ContactSection({ locale, settings, project, heading: Heading = "h2" }: { locale: Locale; settings: Settings; project?: string; heading?: "h1" | "h2" }) {
  const copy = t(locale).contact;
  return (
    <section className="wrap contact" id="contact">
      <div className="info">
        <Heading className="h2">{copy.title}</Heading>
        <p className="lead">{copy.text}</p>
        <dl>
          <dt className="sr">{t(locale).contact.contact}</dt>
          <dd><a className="link" href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a></dd>
          <dd><a className="link" href={`mailto:${settings.email}`}>{settings.email}</a></dd>
          <dd>{settings.address[locale]}</dd>
        </dl>
      </div>
      <ContactForm locale={locale} project={project} />
    </section>
  );
}
