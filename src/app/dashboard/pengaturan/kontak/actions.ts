"use server";

import { requireSuperAdmin } from "@/lib/auth-guard";
import { getSiteSettings, saveSiteSettings } from "@/lib/settings";

export type FormState = { error?: string; success?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseWhatsapp(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

function parseSocial(raw: string, expectedHost: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.replace(/^www\./, "");
    if (host !== expectedHost && !host.endsWith(`.${expectedHost}`)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function saveContact(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireSuperAdmin();

  const whatsapp = parseWhatsapp(String(formData.get("whatsapp") ?? ""));
  if (whatsapp === null) {
    return { error: "Nomor WhatsApp harus 8 sampai 15 angka, contoh 6281234567890." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 120 || (email && !EMAIL_PATTERN.test(email))) {
    return { error: "Email tidak valid." };
  }

  const address = String(formData.get("address") ?? "").trim();
  if (address.length > 300) return { error: "Alamat maksimal 300 karakter." };

  const instagram = parseSocial(String(formData.get("instagram") ?? ""), "instagram.com");
  if (instagram === null) {
    return { error: "Link Instagram harus URL https://instagram.com/... yang valid." };
  }

  const tiktok = parseSocial(String(formData.get("tiktok") ?? ""), "tiktok.com");
  if (tiktok === null) {
    return { error: "Link TikTok harus URL https://tiktok.com/... yang valid." };
  }

  const current = await getSiteSettings();
  await saveSiteSettings({ ...current, whatsapp, email, address, instagram, tiktok });

  return { success: "Kontak dan media sosial tersimpan." };
}
