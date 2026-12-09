"use server";

import { redirect } from "next/navigation";
import type { BundleKind } from "@/generated/prisma/client";
import { requireRole } from "@/lib/auth-guard";
import { invalidateCatalog } from "@/lib/catalog";
import { getPrisma } from "@/lib/prisma";

export type FormState = { error?: string };

const MAX_NAME = 120;
const MAX_DESCRIPTION = 2000;
const MAX_PRODUCTS = 50;
const BUNDLE_KINDS: BundleKind[] = ["HEMAT", "STARTER_KIT"];

type Parsed = {
  name: string;
  description: string | null;
  kind: BundleKind;
  price: number;
  productIds: string[];
};

async function parseBundle(formData: FormData): Promise<Parsed | { error: string }> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const kindRaw = String(formData.get("kind") ?? "");
  const kind = BUNDLE_KINDS.find((value) => value === kindRaw);
  const price = Number.parseInt(String(formData.get("price") ?? ""), 10);
  const productIds = [
    ...new Set(
      formData
        .getAll("productIds")
        .map((value) => String(value).trim())
        .filter(Boolean),
    ),
  ];

  if (name.length < 2) return { error: "Nama paket minimal 2 karakter." };
  if (name.length > MAX_NAME) return { error: "Nama paket maksimal 120 karakter." };
  if (description.length > MAX_DESCRIPTION) {
    return { error: "Deskripsi maksimal 2000 karakter." };
  }
  if (!kind) return { error: "Pilih jenis paket." };
  if (!Number.isInteger(price) || price < 0 || price > 2_000_000_000) {
    return { error: "Harga paket harus angka bulat 0 atau lebih." };
  }
  if (productIds.length < 2) return { error: "Pilih minimal 2 produk untuk paket bundling." };
  if (productIds.length > MAX_PRODUCTS) {
    return { error: `Maksimal ${MAX_PRODUCTS} produk per paket.` };
  }

  const count = await getPrisma().product.count({ where: { id: { in: productIds } } });
  if (count !== productIds.length) return { error: "Produk yang dipilih tidak valid." };

  return {
    name,
    description: description || null,
    kind,
    price,
    productIds,
  };
}

export async function createBundle(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const parsed = await parseBundle(formData);
  if ("error" in parsed) return parsed;

  await getPrisma().bundle.create({
    data: {
      name: parsed.name,
      description: parsed.description,
      kind: parsed.kind,
      price: parsed.price,
      products: { connect: parsed.productIds.map((id) => ({ id })) },
    },
  });
  invalidateCatalog();
  redirect("/dashboard/bundling");
}

export async function updateBundle(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const current = await prisma.bundle.findUnique({ where: { id }, select: { id: true } });
  if (!current) return { error: "Paket tidak ditemukan." };

  const parsed = await parseBundle(formData);
  if ("error" in parsed) return parsed;

  await prisma.bundle.update({
    where: { id },
    data: {
      name: parsed.name,
      description: parsed.description,
      kind: parsed.kind,
      price: parsed.price,
      products: { set: parsed.productIds.map((productId) => ({ id: productId })) },
    },
  });
  invalidateCatalog();
  redirect("/dashboard/bundling");
}

export async function deleteBundle(id: string) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const bundle = await prisma.bundle.findUnique({ where: { id }, select: { id: true } });
  if (!bundle) redirect("/dashboard/bundling");

  await prisma.bundle.delete({ where: { id } });
  invalidateCatalog();
  redirect("/dashboard/bundling");
}
