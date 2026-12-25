import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const page = t("en").pages.legal;
export const metadata = pageMetadata("en", "legal", `${page.title} | Lens Production`, page.meta);

export default function Page() {
  return <LegalPage locale="en" />;
}
