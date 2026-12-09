"use server";

import { redirect } from "next/navigation";
import type { MediaKind } from "@/generated/prisma/client";
import { requireRole } from "@/lib/auth-guard";
import { invalidateCatalog } from "@/lib/catalog";
import { getPrisma } from "@/lib/prisma";
import { deleteImage, saveImage } from "@/lib/upload";

export type FormState = { error?: string };

const KINDS: MediaKind[] = ["MEDIA", "AWARD", "INFLUENCER"];

type Parsed = {
  title: string;
  outlet: string;
  kind: MediaKind;
  year: number | null;
  url: string | null;
  published: boolean;
};

function parseMedia(formData: FormData): Parsed | { error: string } {
  const title = String(formData.get("title") ?? "").trim();
  const outlet = String(formData.get("outlet") ?? "").trim();
  const kindRaw = String(formData.get("kind") ?? "");
  const kind = KINDS.find((value) => value === kindRaw);
  const yearRaw = String(formData.get("year") ?? "").trim();
  const year = yearRaw ? Number.parseInt(yearRaw, 10) : null;
  const urlRaw = String(formData.get("url") ?? "").trim();
  const published = formData.get("published") === "on";

  if (title.length < 2) return { error: "Judul minimal 2 karakter." };
  if (title.length > 120) return { error: "Judul maksimal 120 karakter." };
  if (outlet.length < 2) return { error: "Nama media atau penyelenggara minimal 2 karakter." };
  if (outlet.length > 80) return { error: "Nama media atau penyelenggara maksimal 80 karakter." };
  if (!kind) return { error: "Pilih jenis bukti yang valid." };
  if (year !== null && (!Number.isInteger(year) || year < 1900 || year > 2100)) {
    return { error: "Tahun harus empat digit, antara 1900 dan 2100." };
  }

  let url: string | null = null;
  if (urlRaw) {
    try {
      const parsedUrl = new URL(urlRaw);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        return { error: "Tautan harus diawali http:// atau https://." };
      }
      url = parsedUrl.toString();
    } catch {
      return { error: "Format tautan tidak valid." };
    }
  }

  return { title, outlet, kind, year, url, published };
}

function readLogo(formData: FormData) {
  const logo = formData.get("logo");
  return logo instanceof File && logo.size > 0 ? logo : null;
}

async function saveLogo(formData: FormData, current?: string | null) {
  const logo = readLogo(formData);
  if (!logo) {
    const remove = formData.get("removeLogo") === "on";
    if (remove && current) return { logoUrl: null, replaced: current };
    return { logoUrl: current ?? null, replaced: null };
  }

  const saved = await saveImage(logo, "media");
  if ("error" in saved) return saved;

  return { logoUrl: saved.url, replaced: current ?? null };
}

export async function createMedia(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const parsed = parseMedia(formData);
  if ("error" in parsed) return parsed;

  const logo = await saveLogo(formData);
  if ("error" in logo) return logo;

  await getPrisma().mediaMention.create({ data: { ...parsed, logoUrl: logo.logoUrl } });
  invalidateCatalog();
  redirect("/dashboard/media");
}

export async function updateMedia(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const current = await prisma.mediaMention.findUnique({
    where: { id },
    select: { logoUrl: true },
  });
  if (!current) return { error: "Data tidak ditemukan." };

  const parsed = parseMedia(formData);
  if ("error" in parsed) return parsed;

  const logo = await saveLogo(formData, current.logoUrl);
  if ("error" in logo) return logo;

  await prisma.mediaMention.update({
    where: { id },
    data: { ...parsed, logoUrl: logo.logoUrl },
  });

  if (logo.replaced) await deleteImage(logo.replaced);
  invalidateCatalog();
  redirect("/dashboard/media");
}

export async function deleteMedia(id: string) {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const media = await prisma.mediaMention.findUnique({
    where: { id },
    select: { logoUrl: true },
  });
  if (!media) redirect("/dashboard/media");

  await prisma.mediaMention.delete({ where: { id } });
  await deleteImage(media.logoUrl);
  invalidateCatalog();
  redirect("/dashboard/media");
}
