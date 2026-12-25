import { ContactPage } from "@/components/contact-page";
import { pageMetadata } from "@/components/site-layout";
import { t } from "@/lib/i18n";

const page = t("fr").contact;
export const metadata = pageMetadata("fr", "contact", `${page.title} | Lens Production`, page.text);

export default function Page() {
  return <ContactPage locale="fr" />;
}
