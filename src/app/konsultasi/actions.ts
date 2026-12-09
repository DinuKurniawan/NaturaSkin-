"use server";

import { getContent, rowsOf } from "@/lib/content";
import { getPrisma } from "@/lib/prisma";

export type ConsultationState = { error?: string; success?: boolean };

const MAX_NAME = 80;
const MAX_EMAIL = 120;
const MAX_PHONE = 30;
const MAX_MESSAGE = 2000;

export async function sendConsultation(
  _prev: ConsultationState,
  formData: FormData,
): Promise<ConsultationState> {
  // ponytail: no rate limit; add one when this public form starts seeing abuse.
  if (String(formData.get("website") ?? "").trim()) return { success: true };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const skinType = String(formData.get("skinType") ?? "").trim();
  const concern = String(formData.get("concern") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) return { error: "Nama minimal 2 karakter." };
  if (name.length > MAX_NAME) return { error: "Nama maksimal 80 karakter." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Masukkan alamat email yang valid." };
  }
  if (email.length > MAX_EMAIL) return { error: "Email maksimal 120 karakter." };
  if (phone && (phone.length < 6 || phone.length > MAX_PHONE)) {
    return { error: "Nomor telepon 6 sampai 30 karakter, atau kosongkan." };
  }
  const content = await getContent();
  const skinTypes = rowsOf(content, "consultSkinTypes").map((row) => row.title);
  const concerns = rowsOf(content, "consultConcerns").map((row) => row.title);

  if (!skinTypes.includes(skinType)) {
    return { error: "Pilih jenis kulit." };
  }
  if (!concerns.includes(concern)) {
    return { error: "Pilih keluhan utama." };
  }
  if (message.length < 10) return { error: "Ceritakan kondisi kulit minimal 10 karakter." };
  if (message.length > MAX_MESSAGE) return { error: "Cerita maksimal 2000 karakter." };

  await getPrisma().consultation.create({
    data: { name, email, phone: phone || null, skinType, concern, message },
  });

  return { success: true };
}
