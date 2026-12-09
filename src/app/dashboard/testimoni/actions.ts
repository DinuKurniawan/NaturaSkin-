"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth-guard";
import { invalidateCatalog } from "@/lib/catalog";
import { getPrisma } from "@/lib/prisma";
import { deleteImage, saveImage } from "@/lib/upload";

export type FormState = { error?: string };

const MAX_NAME = 80;
const MAX_DETAIL = 120;
const MAX_QUOTE = 1000;

type Parsed = {
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
  published: boolean;
};

function parseTestimonial(formData: FormData): Parsed | { error: string } {
  const name = String(formData.get("name") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim();
  const ratingRaw = String(formData.get("rating") ?? "").trim();
  const rating = ratingRaw ? Number.parseInt(ratingRaw, 10) : null;
  const published = formData.get("published") === "on";

  if (name.length < 2) return { error: "Nama pengulas minimal 2 karakter." };
  if (name.length > MAX_NAME) return { error: "Nama pengulas maksimal 80 karakter." };
  if (detail.length > MAX_DETAIL) return { error: "Keterangan maksimal 120 karakter." };
  if (quote.length < 10) return { error: "Isi testimoni minimal 10 karakter." };
  if (quote.length > MAX_QUOTE) return { error: "Isi testimoni maksimal 1000 karakter." };
  if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
    return { error: "Rating harus 1 sampai 5, atau kosongkan." };
  }

  return { name, detail: detail || null, quote, rating, published };
}

function readImage(formData: FormData, field: string) {
  const image = formData.get(field);
  return image instanceof File && image.size > 0 ? image : null;
}

async function savePhotos(
  formData: FormData,
  current?: { beforeUrl: string | null; afterUrl: string | null },
) {
  const before = readImage(formData, "before");
  const after = readImage(formData, "after");

  let beforeUrl = current?.beforeUrl ?? null;
  let afterUrl = current?.afterUrl ?? null;
  let savedBefore: string | null = null;

  if (before) {
    const saved = await saveImage(before, "testimonials");
    if ("error" in saved) return saved;
    savedBefore = saved.url;
    beforeUrl = saved.url;
  }

  if (after) {
    const saved = await saveImage(after, "testimonials");
    if ("error" in saved) {
      if (savedBefore) await deleteImage(savedBefore);
      return saved;
    }
    afterUrl = saved.url;
  }

  const replaced = [
    before && current?.beforeUrl ? current.beforeUrl : null,
    after && current?.afterUrl ? current.afterUrl : null,
  ].filter((url): url is string => Boolean(url));

  return { beforeUrl, afterUrl, replaced };
}

export async function createTestimonial(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const parsed = parseTestimonial(formData);
  if ("error" in parsed) return parsed;

  const photos = await savePhotos(formData);
  if ("error" in photos) return photos;

  await getPrisma().testimonial.create({
    data: { ...parsed, beforeUrl: photos.beforeUrl, afterUrl: photos.afterUrl },
  });
  invalidateCatalog();
  redirect("/dashboard/testimoni");
}

export async function updateTestimonial(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const current = await prisma.testimonial.findUnique({
    where: { id },
    select: { beforeUrl: true, afterUrl: true },
  });
  if (!current) return { error: "Testimoni tidak ditemukan." };

  const parsed = parseTestimonial(formData);
  if ("error" in parsed) return parsed;

  const photos = await savePhotos(formData, current);
  if ("error" in photos) return photos;

  await prisma.testimonial.update({
    where: { id },
    data: { ...parsed, beforeUrl: photos.beforeUrl, afterUrl: photos.afterUrl },
  });

  await Promise.all(photos.replaced.map((url) => deleteImage(url)));
  invalidateCatalog();
  redirect("/dashboard/testimoni");
}

export async function deleteTestimonial(id: string) {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const testimonial = await prisma.testimonial.findUnique({
    where: { id },
    select: { beforeUrl: true, afterUrl: true },
  });
  if (!testimonial) redirect("/dashboard/testimoni");

  await prisma.testimonial.delete({ where: { id } });
  await Promise.all(
    [testimonial.beforeUrl, testimonial.afterUrl].map((url) => deleteImage(url)),
  );
  invalidateCatalog();
  redirect("/dashboard/testimoni");
}
