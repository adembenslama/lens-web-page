import { SiteLayout, siteViewport } from "@/components/site-layout";

export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="fr">{children}</SiteLayout>;
}
