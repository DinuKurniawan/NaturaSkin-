"use server";

import { redirect } from "next/navigation";
import type { ArticleKind } from "@/generated/prisma/client";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteImage, saveImage } from "@/lib/upload";

export type FormState = { error?: string };

const KINDS: ArticleKind[] = ["PANDUAN", "ARTIKEL"];
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Parsed = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  kind: ArticleKind;
  published: boolean;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

function parseArticle(formData: FormData): Parsed | { error: string } {
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const kindRaw = String(formData.get("kind") ?? "");
  const kind = KINDS.find((value) => value === kindRaw);
  const slugRaw = String(formData.get("slug") ?? "").trim().toLowerCase();
  const published = formData.get("published") === "on";

  if (title.length < 2) return { error: "Judul minimal 2 karakter." };
  if (title.length > 120) return { error: "Judul maksimal 120 karakter." };
  if (excerpt.length < 10) return { error: "Ringkasan minimal 10 karakter." };
  if (excerpt.length > 300) return { error: "Ringkasan maksimal 300 karakter." };
  if (content.length < 50) return { error: "Isi artikel minimal 50 karakter." };
  if (content.length > 20000) return { error: "Isi artikel maksimal 20.000 karakter." };
  if (!kind) return { error: "Pilih jenis tulisan yang valid." };

  const slug = slugRaw || slugify(title);
  if (!slug) return { error: "Slug tidak bisa dibuat dari judul. Isi slug manual." };
  if (slug.length > 80) return { error: "Slug maksimal 80 karakter." };
  if (!SLUG_PATTERN.test(slug)) {
    return { error: "Slug hanya boleh memakai huruf kecil, angka, dan tanda hubung." };
  }

  return { slug, title, excerpt, content, kind, published };
}

function readImage(formData: FormData) {
  const image = formData.get("image");
  return image instanceof File && image.size > 0 ? image : null;
}

async function saveArticleImage(formData: FormData, current?: string | null) {
  const image = readImage(formData);
  if (!image) return { imageUrl: current ?? null, replaced: null as string | null };

  const saved = await saveImage(image, "articles");
  if ("error" in saved) return saved;

  return { imageUrl: saved.url, replaced: current ?? null };
}

export async function createArticle(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const parsed = parseArticle(formData);
  if ("error" in parsed) return parsed;

  const prisma = getPrisma();
  const existing = await prisma.article.findUnique({
    where: { slug: parsed.slug },
    select: { id: true },
  });
  if (existing) return { error: "Slug sudah dipakai artikel lain." };

  const image = await saveArticleImage(formData);
  if ("error" in image) return image;

  await prisma.article.create({ data: { ...parsed, imageUrl: image.imageUrl } });
  redirect("/dashboard/panduan");
}

export async function updateArticle(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const current = await prisma.article.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  if (!current) return { error: "Artikel tidak ditemukan." };

  const parsed = parseArticle(formData);
  if ("error" in parsed) return parsed;

  const existing = await prisma.article.findFirst({
    where: { slug: parsed.slug, id: { not: id } },
    select: { id: true },
  });
  if (existing) return { error: "Slug sudah dipakai artikel lain." };

  const image = await saveArticleImage(formData, current.imageUrl);
  if ("error" in image) return image;

  await prisma.article.update({
    where: { id },
    data: { ...parsed, imageUrl: image.imageUrl },
  });

  if (image.replaced) await deleteImage(image.replaced);
  redirect("/dashboard/panduan");
}

export async function deleteArticle(id: string) {
  await requireRole("super_admin", "content_writer");

  const prisma = getPrisma();
  const article = await prisma.article.findUnique({
    where: { id },
    select: { imageUrl: true },
  });
  if (!article) redirect("/dashboard/panduan");

  await prisma.article.delete({ where: { id } });
  await deleteImage(article.imageUrl);
  redirect("/dashboard/panduan");
}
