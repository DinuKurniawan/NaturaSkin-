import SiteHeaderClient from "@/components/site-header-client";
import { getContent, rowsOf } from "@/lib/content";
import { getSiteSettings } from "@/lib/settings";
import { getOfficialStoreLinks } from "@/lib/store-links";

export default async function SiteHeader() {
  const [settings, storeLinks, content] = await Promise.all([
    getSiteSettings(),
    getOfficialStoreLinks(),
    getContent(),
  ]);

  const links = rowsOf(content, "nav")
    .filter((link) => link.label && link.href)
    .map((link) => ({ href: link.href, label: link.label }));

  return (
    <SiteHeaderClient
      storeLinks={storeLinks}
      whatsapp={settings.whatsapp}
      links={links}
    />
  );
}