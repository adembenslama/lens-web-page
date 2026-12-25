import Link from "next/link";
import { routes, t } from "@/lib/i18n";
import type { Locale, Settings } from "@/lib/types";
import { Logo } from "./logo";
import { Newsletter } from "./newsletter";

export function Footer({ locale, settings, year }: { locale: Locale; settings: Settings; year: string }) {
  const copy = t(locale);
  const own = routes[locale];
  return (
    <footer className="foot on-dark">
      <div className="wrap">
        <Newsletter locale={locale} />
        <div className="cols">
          <div><Logo /></div>
          <ul>
            {(["mariages", "sport", "entreprise"] as const).map((key) => (
              <li key={key}><Link href={own[key]}>{copy.nav[key]}</Link></li>
            ))}
          </ul>
          <ul>
            <li><Link href={own.taswirty}>{copy.nav.taswirty}</Link></li>
            <li><Link href={own.contact}>{copy.nav.contact}</Link></li>
            <li><Link href={own.legal}>{copy.footer.legal}</Link></li>
          </ul>
          <ul>
            <li><a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a></li>
            {settings.instagram && <li><a href={settings.instagram} rel="noopener">Instagram</a></li>}
            {settings.facebook && <li><a href={settings.facebook} rel="noopener">Facebook</a></li>}
          </ul>
        </div>
        <p className="fine">
          <span>{copy.footer.company}, {settings.address[locale]}</span>
          <span>© {year} Lens Production. {copy.footer.rights}</span>
        </p>
      </div>
    </footer>
  );
}
