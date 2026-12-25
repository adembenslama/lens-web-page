import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const page = t("fr").pages.legal;
export const metadata = pageMetadata("fr", "legal", `${page.title} | Lens Production`, page.meta);

export default function Page() {
  return <LegalPage locale="fr" />;
}
