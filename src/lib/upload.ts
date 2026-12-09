import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

export type UploadFolder = "products" | "testimonials" | "media" | "articles" | "stores";

type SaveResult = { url: string } | { error: string };

// ponytail: penyimpanan lokal, hilang saat deploy serverless. Ganti ke object storage
// (Cloudinary/UploadThing/S3) sebelum produksi.
export async function saveImage(file: File, folder: UploadFolder): Promise<SaveResult> {
  if (file.size > MAX_BYTES) return { error: "Ukuran gambar maksimal 5 MB." };

  // Nama file dibuat sendiri, ekstensi dari whitelist. Jangan percaya nama dari klien.
  const ext = ALLOWED.get(file.type);
  if (!ext) return { error: "Format gambar harus JPG, PNG, atau WebP." };

  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads", folder);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));

  return { url: `/uploads/${folder}/${name}` };
}

export async function deleteImage(url: string | null) {
  if (!url?.startsWith("/uploads/")) return;
  const relative = url.replace(/^\/uploads\//, "");
  const folder = relative.split("/")[0];
  if (
    folder !== "products" &&
    folder !== "testimonials" &&
    folder !== "media" &&
    folder !== "articles" &&
    folder !== "stores"
  )
    return;

  const file = path.join(
    process.cwd(),
    "public",
    "uploads",
    folder,
    path.basename(url),
  );
  await unlink(file).catch(() => {});
}
