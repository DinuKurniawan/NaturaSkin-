"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth-guard";
import { invalidateCatalog } from "@/lib/catalog";
import { getPrisma } from "@/lib/prisma";

export type FormState = { error?: string };

const MAX_NAME = 60;

function parseName(formData: FormData, noun: string): { name: string } | { error: string } {
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) return { error: `Nama ${noun} minimal 2 karakter.` };
  if (name.length > MAX_NAME) return { error: `Nama ${noun} maksimal ${MAX_NAME} karakter.` };
  return { name };
}

export async function createCategory(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const parsed = parseName(formData, "kategori");
  if ("error" in parsed) return parsed;

  const prisma = getPrisma();
  const existing = await prisma.category.findUnique({ where: { name: parsed.name } });
  if (existing) return { error: "Kategori itu sudah ada." };

  await prisma.category.create({ data: { name: parsed.name } });
  invalidateCatalog();
  redirect("/dashboard/kategori");
}

export async function deleteCategory(id: string) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const used = await prisma.product.count({ where: { categoryId: id } });
  if (used > 0) redirect("/dashboard/kategori?error=kategori-dipakai");

  await prisma.category.delete({ where: { id } });
  invalidateCatalog();
  redirect("/dashboard/kategori");
}

export async function updateCategoryImage(formData: FormData) {
  await requireRole("super_admin", "admin_katalog");

  const id = String(formData.get("id") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  if (!id) redirect("/dashboard/kategori");
  if (imageUrl && (!imageUrl.startsWith("/") || imageUrl.length > 300)) {
    redirect("/dashboard/kategori?error=foto");
  }

  await getPrisma().category.update({
    where: { id },
    data: { imageUrl: imageUrl || null },
  });
  invalidateCatalog();
  redirect("/dashboard/kategori");
}

export async function createConcern(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const parsed = parseName(formData, "skin concern");
  if ("error" in parsed) return parsed;

  const prisma = getPrisma();
  const existing = await prisma.skinConcern.findUnique({ where: { name: parsed.name } });
  if (existing) return { error: "Skin concern itu sudah ada." };

  await prisma.skinConcern.create({ data: { name: parsed.name } });
  invalidateCatalog();
  redirect("/dashboard/kategori");
}

export async function deleteConcern(id: string) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const used = await prisma.product.count({ where: { concerns: { some: { id } } } });
  if (used > 0) redirect("/dashboard/kategori?error=concern-dipakai");

  await prisma.skinConcern.delete({ where: { id } });
  invalidateCatalog();
  redirect("/dashboard/kategori");
}
