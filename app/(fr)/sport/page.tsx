import { DisciplinePage } from "@/components/discipline-page";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const page = t("fr").pages.sport;
export const metadata = pageMetadata("fr", "sport", `${page.metaTitle} | Lens Production`, page.meta);

export default function Page() {
  return <DisciplinePage locale="fr" discipline="sport" />;
}
