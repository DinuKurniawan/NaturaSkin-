import type { StorePlatform } from "@/generated/prisma/client";

export const STORE_PLATFORMS: StorePlatform[] = [
  "SHOPEE",
  "TOKOPEDIA",
  "TIKTOK_SHOP",
  "WHATSAPP",
];

export const PLATFORM_LABELS: Record<StorePlatform, string> = {
  SHOPEE: "Shopee",
  TOKOPEDIA: "Tokopedia",
  TIKTOK_SHOP: "TikTok Shop",
  WHATSAPP: "WhatsApp",
};
