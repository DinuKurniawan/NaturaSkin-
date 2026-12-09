"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import type { StorePlatform } from "@/generated/prisma/client";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { STORE_PLATFORMS } from "@/lib/store-platforms";
import { deleteImage, saveImage } from "@/lib/upload";

export type FormState = { error?: string };

const MAX_LABEL = 80;
const MAX_URL = 500;

type Parsed = {
  platform: StorePlatform;
  label: string | null;
  url: string;
  productId: string | null;
};

function readImage(formData: FormData) {
  const image = formData.get("image");
  return image instanceof File && image.size > 0 ? image : null;
}

async function parseStoreLink(formData: FormData): Promise<Parsed | { error: string }> {
  const platformRaw = String(formData.get("platform") ?? "");
  const platform = STORE_PLATFORMS.find((value) => value === platformRaw);
  const label = String(formData.get("label") ?? "").trim();
  const urlRaw = String(formData.get("url") ?? "").trim();
  const productIdRaw = String(formData.get("productId") ?? "").trim();

  if (!platform) return { error: "Pilih platform yang valid." };
  if (label.length > MAX_LABEL) return { error: "Label toko maksimal 80 karakter." };

  let url: string;
  try {
    const parsed = new URL(urlRaw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { error: "Tautan harus diawali http:// atau https://." };
    }
    url = parsed.toString();
  } catch {
    return { error: "Format tautan tidak valid." };
  }
  if (url.length > MAX_URL) return { error: "Tautan maksimal 500 karakter." };

  let productId: string | null = null;
  if (productIdRaw) {
    const product = await getPrisma().product.findUnique({
      where: { id: productIdRaw },
      select: { id: true },
    });
    if (!product) return { error: "Produk yang dipilih tidak ditemukan." };
    productId = product.id;
  }

  return { platform, label: label || null, url, productId };
}

export async function createStoreLink(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const parsed = await parseStoreLink(formData);
  if ("error" in parsed) return parsed;

  const image = readImage(formData);
  let imageUrl: string | null = null;
  if (image) {
    const saved = await saveImage(image, "stores");
    if ("error" in saved) return saved;
    imageUrl = saved.url;
  }

  await getPrisma().storeLink.create({ data: { ...parsed, imageUrl } });
  updateTag("store-links");
  redirect("/dashboard/toko");
}

export async function updateStoreLink(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const current = await prisma.storeLink.findUnique({
    where: { id },
    select: { id: true, imageUrl: true },
  });
  if (!current) return { error: "Tautan tidak ditemukan." };

  const parsed = await parseStoreLink(formData);
  if ("error" in parsed) return parsed;

  const image = readImage(formData);
  const removeImage = formData.get("removeImage") === "1";
  let imageUrl = current.imageUrl;

  if (image) {
    const saved = await saveImage(image, "stores");
    if ("error" in saved) return saved;
    imageUrl = saved.url;
  } else if (removeImage) {
    imageUrl = null;
  }

  await prisma.storeLink.update({ where: { id }, data: { ...parsed, imageUrl } });
  if ((image || removeImage) && current.imageUrl) await deleteImage(current.imageUrl);
  updateTag("store-links");
  redirect("/dashboard/toko");
}

export async function deleteStoreLink(id: string) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const current = await prisma.storeLink.findUnique({
    where: { id },
    select: { imageUrl: true },
  });

  await prisma.storeLink.deleteMany({ where: { id } });
  if (current?.imageUrl) await deleteImage(current.imageUrl);
  updateTag("store-links");
  redirect("/dashboard/toko");
}
