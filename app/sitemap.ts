import type { MetadataRoute } from "next";
import { SITE_URL, routes, type PageKey } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes.fr) as PageKey[]).flatMap((page) =>
    (["fr", "en"] as const).map((locale) => ({
      url: SITE_URL + routes[locale][page],
      alternates: { languages: { fr: SITE_URL + routes.fr[page], en: SITE_URL + routes.en[page] } },
    })),
  );
}
