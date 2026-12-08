"use server";

import { requireSuperAdmin } from "@/lib/auth-guard";
import { getSiteSettings, saveSiteSettings } from "@/lib/settings";

export type FormState = { error?: string; success?: string };

const GA_PATTERN = /^G-[A-Z0-9]{4,20}$/;
const PIXEL_PATTERN = /^\d{10,20}$/;

export async function saveSeo(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireSuperAdmin();

  const seoTitle = String(formData.get("seoTitle") ?? "").trim();
  if (seoTitle.length < 10 || seoTitle.length > 70) {
    return { error: "Judul halaman harus 10 sampai 70 karakter." };
  }

  const seoDescription = String(formData.get("seoDescription") ?? "").trim();
  if (seoDescription.length < 20 || seoDescription.length > 160) {
    return { error: "Deskripsi halaman harus 20 sampai 160 karakter." };
  }

  const gaId = String(formData.get("gaId") ?? "").trim().toUpperCase();
  if (gaId && !GA_PATTERN.test(gaId)) {
    return { error: "Measurement ID Google Analytics harus berbentuk G-XXXXXXXXXX." };
  }

  const pixelId = String(formData.get("pixelId") ?? "").trim();
  if (pixelId && !PIXEL_PATTERN.test(pixelId)) {
    return { error: "ID Meta Pixel harus 10 sampai 20 angka." };
  }

  const current = await getSiteSettings();
  await saveSiteSettings({ ...current, seoTitle, seoDescription, gaId, pixelId });

  return { success: "Pengaturan SEO dan analytics tersimpan." };
}
