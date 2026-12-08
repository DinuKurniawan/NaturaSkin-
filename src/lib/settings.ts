import { cacheLife, cacheTag, updateTag } from "next/cache";
import { getPrisma } from "@/lib/prisma";

export const SETTING_KEYS = {
  whatsapp: "contact.whatsapp",
  email: "contact.email",
  address: "contact.address",
  instagram: "contact.instagram",
  tiktok: "contact.tiktok",
  seoTitle: "seo.title",
  seoDescription: "seo.description",
  gaId: "analytics.ga_id",
  pixelId: "analytics.pixel_id",
} as const;

export type SettingField = keyof typeof SETTING_KEYS;
export type SiteSettings = Record<SettingField, string>;

export const DEFAULT_SETTINGS: SiteSettings = {
  whatsapp: "",
  email: "",
  address: "",
  instagram: "",
  tiktok: "",
  seoTitle: "Company Profile",
  seoDescription: "Dashboard dan profil perusahaan.",
  gaId: "",
  pixelId: "",
};

const FIELDS = Object.entries(SETTING_KEYS) as [SettingField, string][];

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag("site-settings");

  try {
    const rows = await getPrisma().setting.findMany();
    const values = new Map(rows.map((row) => [row.key, row.value]));
    const result = {} as SiteSettings;
    for (const [field, key] of FIELDS) {
      result[field] = values.get(key) || DEFAULT_SETTINGS[field];
    }
    return result;
  } catch {
    // Bangun tanpa database tetap jalan dengan nilai bawaan.
    return DEFAULT_SETTINGS;
  }
}

export async function saveSiteSettings(values: SiteSettings): Promise<void> {
  const prisma = getPrisma();
  await prisma.$transaction(
    FIELDS.map(([field, key]) =>
      prisma.setting.upsert({
        where: { key },
        create: { key, value: values[field] },
        update: { value: values[field] },
      }),
    ),
  );
  updateTag("site-settings");
}
