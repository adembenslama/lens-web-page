import type { Metadata, Viewport } from "next";
import { SITE_URL, routes, t, type PageKey } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/types";
import { sans, taswirty } from "./fonts";
import { Header } from "./header";
import { Footer } from "./footer";
import "@/app/site.css";

export const siteViewport: Viewport = { themeColor: "#eef2f3" };

export function pageMetadata(locale: Locale, page: PageKey, title: string, description: string): Metadata {
  const image = "/brand/og.jpg";
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: routes[locale][page],
      languages: { fr: routes.fr[page], en: routes.en[page], "x-default": routes.fr[page] },
    },
    openGraph: { title, description, url: routes[locale][page], siteName: "Lens Production", locale: locale === "fr" ? "fr_TN" : "en_US", type: "website", images: [{ url: image, width: 1200, height: 630, alt: "Lens Production" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export async function SiteLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { settings, today } = await getContent();
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#company`,
    name: "Lens Production",
    legalName: "Lens Production SARL",
    description: t(locale).meta.description,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.svg`,
    image: `${SITE_URL}/brand/og.jpg`,
    telephone: settings.phone,
    email: settings.email,
    address: { "@type": "PostalAddress", streetAddress: settings.address[locale], addressCountry: "TN" },
    sameAs: [settings.instagram, settings.facebook].filter(Boolean),
    brand: { "@type": "Brand", name: "Taswirty", url: "https://www.taswirty.tn" },
  };
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${sans.variable} ${taswirty.variable}`}>
      <body>
        <a className="skip" href="#main">{t(locale).skip}</a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer locale={locale} settings={settings} year={today.slice(0, 4)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
