"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth-guard";
import { invalidateCatalog } from "@/lib/catalog";
import { getPrisma } from "@/lib/prisma";
import { deleteImage, saveImage } from "@/lib/upload";

export type FormState = { error?: string };

const MAX_NAME = 120;
const MAX_DESCRIPTION = 4000;
const MAX_INGREDIENTS = 12;
const MAX_INGREDIENT_LENGTH = 60;
const MAX_TEXTURES = 6;

type Parsed = {
  name: string;
  description: string | null;
  price: number;
  stock: "READY" | "SOLD_OUT";
  categoryId: string;
  bpomNumber: string | null;
  halalNumber: string | null;
  ingredients: string[];
  howToUse: string | null;
  concernIds: string[];
  removedTextures: string[];
};

function parseIngredients(raw: string): { ingredients: string[] } | { error: string } {
  const items = raw
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
  const unique = [...new Set(items)];
  if (unique.length > MAX_INGREDIENTS) {
    return { error: `Maksimal ${MAX_INGREDIENTS} hero ingredients.` as const };
  }
  if (unique.some((item) => item.length > MAX_INGREDIENT_LENGTH)) {
    return { error: `Satu bahan maksimal ${MAX_INGREDIENT_LENGTH} karakter.` as const };
  }
  return { ingredients: unique };
}

async function parseProduct(formData: FormData): Promise<Parsed | { error: string }> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number.parseInt(String(formData.get("price") ?? ""), 10);
  const stock = formData.get("stock") === "SOLD_OUT" ? "SOLD_OUT" : "READY";
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const bpomNumber = String(formData.get("bpomNumber") ?? "").trim();
  const halalNumber = String(formData.get("halalNumber") ?? "").trim();
  const howToUse = String(formData.get("howToUse") ?? "").trim();
  const concernIds = [
    ...new Set(
      formData
        .getAll("concernIds")
        .map((value) => String(value).trim())
        .filter(Boolean),
    ),
  ];
  const removedTextures = formData
    .getAll("removeTexture")
    .map((value) => String(value));

  if (name.length < 2) return { error: "Nama produk minimal 2 karakter." };
  if (name.length > MAX_NAME) return { error: "Nama produk maksimal 120 karakter." };
  if (description.length > MAX_DESCRIPTION) {
    return { error: "Deskripsi maksimal 4000 karakter." };
  }
  if (!Number.isInteger(price) || price < 0 || price > 2_000_000_000) {
    return { error: "Harga harus angka bulat 0 atau lebih." };
  }
  if (bpomNumber.length > 40) return { error: "Nomor BPOM maksimal 40 karakter." };
  if (halalNumber.length > 60) {
    return { error: "Nomor sertifikat Halal maksimal 60 karakter." };
  }
  if (howToUse.length > 2000) return { error: "Cara pakai maksimal 2000 karakter." };

  const parsedIngredients = parseIngredients(String(formData.get("ingredients") ?? ""));
  if ("error" in parsedIngredients) return parsedIngredients;

  const prisma = getPrisma();
  const [category, concernCount] = await Promise.all([
    prisma.category.findUnique({ where: { id: categoryId }, select: { id: true } }),
    prisma.skinConcern.count({ where: { id: { in: concernIds } } }),
  ]);
  if (!category) return { error: "Pilih kategori yang valid." };
  if (concernCount !== concernIds.length) return { error: "Pilih skin concern yang valid." };

  return {
    name,
    description: description || null,
    price,
    stock,
    categoryId,
    bpomNumber: bpomNumber || null,
    halalNumber: halalNumber || null,
    ingredients: parsedIngredients.ingredients,
    howToUse: howToUse || null,
    concernIds,
    removedTextures,
  };
}

function readImage(formData: FormData) {
  const image = formData.get("image");
  return image instanceof File && image.size > 0 ? image : null;
}

function readTextures(formData: FormData) {
  return formData
    .getAll("textures")
    .filter((file): file is File => file instanceof File && file.size > 0);
}

function readTextureOrder(formData: FormData) {
  return formData
    .getAll("textureOrder")
    .flatMap((value) => String(value).split("\n"))
    .map((url) => url.trim())
    .filter(Boolean);
}

async function saveTextures(files: File[]) {
  const saved: string[] = [];
  for (const file of files) {
    const result = await saveImage(file, "products");
    if ("error" in result) {
      await Promise.all(saved.map((url) => deleteImage(url)));
      return result;
    }
    saved.push(result.url);
  }
  return { urls: saved };
}

export async function createProduct(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const parsed = await parseProduct(formData);
  if ("error" in parsed) return parsed;

  const files = readTextures(formData);
  if (files.length > MAX_TEXTURES) {
    return { error: `Maksimal ${MAX_TEXTURES} foto tekstur per produk.` };
  }

  let imageUrl: string | null = null;
  const image = readImage(formData);
  if (image) {
    const saved = await saveImage(image, "products");
    if ("error" in saved) return saved;
    imageUrl = saved.url;
  }

  const textures = await saveTextures(files);
  if ("error" in textures) {
    await deleteImage(imageUrl);
    return textures;
  }

  await getPrisma().product.create({
    data: {
      name: parsed.name,
      description: parsed.description,
      price: parsed.price,
      stock: parsed.stock,
      categoryId: parsed.categoryId,
      bpomNumber: parsed.bpomNumber,
      halalNumber: parsed.halalNumber,
      ingredients: parsed.ingredients,
      howToUse: parsed.howToUse,
      imageUrl,
      textureUrls: textures.urls,
      concerns: { connect: parsed.concernIds.map((id) => ({ id })) },
    },
  });
  invalidateCatalog();
  redirect("/dashboard/produk");
}

export async function updateProduct(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const current = await prisma.product.findUnique({
    where: { id },
    select: { imageUrl: true, textureUrls: true },
  });
  if (!current) return { error: "Produk tidak ditemukan." };

  const parsed = await parseProduct(formData);
  if ("error" in parsed) return parsed;

  const removed = new Set(parsed.removedTextures);
  const requestedOrder = [...new Set(readTextureOrder(formData))];
  const ordered = [
    ...requestedOrder.filter((url) => current.textureUrls.includes(url)),
    ...current.textureUrls.filter((url) => !requestedOrder.includes(url)),
  ];
  const keptTextures = ordered.filter((url) => !removed.has(url));
  const files = readTextures(formData);
  if (keptTextures.length + files.length > MAX_TEXTURES) {
    return { error: `Maksimal ${MAX_TEXTURES} foto tekstur per produk.` };
  }

  const removeImage = formData.get("removeImage") === "1";
  let imageUrl: string | null = removeImage ? null : current.imageUrl;
  const image = readImage(formData);
  if (image) {
    const saved = await saveImage(image, "products");
    if ("error" in saved) return saved;
    imageUrl = saved.url;
  }

  const textures = await saveTextures(files);
  if ("error" in textures) {
    if (image && imageUrl) await deleteImage(imageUrl);
    return textures;
  }

  await prisma.product.update({
    where: { id },
    data: {
      name: parsed.name,
      description: parsed.description,
      price: parsed.price,
      stock: parsed.stock,
      categoryId: parsed.categoryId,
      bpomNumber: parsed.bpomNumber,
      halalNumber: parsed.halalNumber,
      ingredients: parsed.ingredients,
      howToUse: parsed.howToUse,
      imageUrl,
      textureUrls: [...keptTextures, ...textures.urls],
      concerns: { set: parsed.concernIds.map((concernId) => ({ id: concernId })) },
    },
  });

  if ((image || removeImage) && current.imageUrl) await deleteImage(current.imageUrl);
  const deletedTextures = current.textureUrls.filter((url) => removed.has(url));
  await Promise.all(deletedTextures.map((url) => deleteImage(url)));

  invalidateCatalog();
  redirect("/dashboard/produk");
}

export async function deleteProduct(id: string) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const product = await prisma.product.findUnique({
    where: { id },
    select: { imageUrl: true, textureUrls: true },
  });
  if (!product) redirect("/dashboard/produk");

  await prisma.product.delete({ where: { id } });
  await deleteImage(product.imageUrl);
  await Promise.all(product.textureUrls.map((url) => deleteImage(url)));
  invalidateCatalog();
  redirect("/dashboard/produk");
}
