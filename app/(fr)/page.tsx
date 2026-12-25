import { Home } from "@/components/home";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const { title, description } = t("fr").meta;
export const metadata = pageMetadata("fr", "home", title, description);

export default function Page() {
  return <Home locale="fr" />;
}
