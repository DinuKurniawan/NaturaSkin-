import { cacheLife, cacheTag } from "next/cache";
import type { StorePlatform } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

export type OfficialStoreLink = {
  platform: StorePlatform;
  label: string | null;
  url: string;
};

/** Tautan toko global, satu per platform. Tautan khusus produk tidak ikut. */
export async function getOfficialStoreLinks(): Promise<OfficialStoreLink[]> {
  "use cache";
  cacheLife("max");
  cacheTag("store-links");

  try {
    const rows = await getPrisma().storeLink.findMany({
      where: { productId: null },
      orderBy: { createdAt: "asc" },
      select: { platform: true, label: true, url: true },
    });

    const byPlatform = new Map<StorePlatform, OfficialStoreLink>();
    for (const row of rows) {
      if (!byPlatform.has(row.platform)) byPlatform.set(row.platform, row);
    }
    return [...byPlatform.values()];
  } catch {
    return [];
  }
}
