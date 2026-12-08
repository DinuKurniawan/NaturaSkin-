import SiteHeaderClient from "@/components/site-header-client";
import { getSiteSettings } from "@/lib/settings";
import { getOfficialStoreLinks } from "@/lib/store-links";

export default async function SiteHeader() {
  const [settings, storeLinks] = await Promise.all([
    getSiteSettings(),
    getOfficialStoreLinks(),
  ]);

  return (
    <SiteHeaderClient storeLinks={storeLinks} whatsapp={settings.whatsapp} />
  );
}
