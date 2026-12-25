import { TaswirtyPage } from "@/components/taswirty-page";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const page = t("en").pages.taswirty;
export const metadata = pageMetadata("en", "taswirty", `${page.title} | Lens Production`, page.meta);

export default function Page() {
  return <TaswirtyPage locale="en" />;
}
