"use server";

import { requireRole } from "@/lib/auth-guard";
import {
  CONTENT_DEFAULTS,
  CONTENT_FIELD_LABELS,
  CONTENT_SECTIONS,
  type ContentField,
  type ContentRow,
} from "@/lib/content-config";
import { invalidateContent } from "@/lib/content";
import { getPrisma } from "@/lib/prisma";

export type ContentState = { error?: string; success?: boolean };

const MAX_ROWS = 200;
const MAX_PAYLOAD = 200_000;

const MAX_TEXT: Partial<Record<ContentField, number>> = {
  label: 80,
  title: 160,
  body: 4000,
  href: 300,
  action: 80,
  imageUrl: 300,
  alt: 200,
};

const FIELD_NAMES = Object.keys(CONTENT_FIELD_LABELS) as ContentField[];
const SECTIONS = new Map(CONTENT_SECTIONS.map((section) => [section.key, section]));

export async function saveContent(
  _prev: ContentState,
  formData: FormData,
): Promise<ContentState> {
  await requireRole("super_admin", "content_writer");

  const raw = String(formData.get("payload") ?? "");
  if (!raw) return { error: "Tidak ada konten yang dikirim." };
  if (raw.length > MAX_PAYLOAD) return { error: "Konten terlalu besar." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: "Format konten tidak valid. Muat ulang halaman lalu coba lagi." };
  }
  if (!Array.isArray(parsed)) return { error: "Format konten tidak valid." };
  if (parsed.length > MAX_ROWS) return { error: `Maksimal ${MAX_ROWS} baris konten.` };

  const bySection = new Map<string, Record<string, unknown>[]>();
  for (const item of parsed) {
    if (!item || typeof item !== "object") {
      return { error: "Format konten tidak valid." };
    }
    const source = item as Record<string, unknown>;
    const section = String(source.section ?? "");
    if (!SECTIONS.has(section)) {
      return { error: "Ada bagian konten yang tidak dikenal." };
    }
    const list = bySection.get(section) ?? [];
    list.push(source);
    bySection.set(section, list);
  }

  const rows: ContentRow[] = [];
  const seenCopyLabels = new Set<string>();

  for (const section of CONTENT_SECTIONS) {
    const items = bySection.get(section.key) ?? [];
    if (items.length === 0) {
      return { error: `Bagian "${section.title}" tidak boleh kosong.` };
    }
    if (section.fixed) {
      const expected = CONTENT_DEFAULTS.filter((row) => row.section === section.key).length;
      if (items.length !== expected) {
        return { error: `Jumlah baris bagian "${section.title}" tidak boleh berubah.` };
      }
    }

    for (let position = 0; position < items.length; position += 1) {
      const source = items[position];
      const values = {} as Record<ContentField, string | number>;

      for (const field of FIELD_NAMES) {
        if (field === "width" || field === "height") {
          const number = Number(source[field] || 0);
          if (!Number.isInteger(number) || number < 0 || number > 5000) {
            return {
              error: `${CONTENT_FIELD_LABELS[field]} di "${section.title}" harus angka 0 sampai 5000.`,
            };
          }
          values[field] = number;
          continue;
        }

        const text = String(source[field] ?? "").trim();
        const max = MAX_TEXT[field];
        if (max && text.length > max) {
          return {
            error: `${CONTENT_FIELD_LABELS[field]} di "${section.title}" maksimal ${max} karakter.`,
          };
        }
        if (
          field === "href" &&
          text &&
          !text.startsWith("/") &&
          !text.startsWith("#") &&
          !text.startsWith("http")
        ) {
          return {
            error: `Tautan di "${section.title}" harus diawali /, #, atau http.`,
          };
        }
        if (
          field === "imageUrl" &&
          text &&
          !text.startsWith("/")
        ) {
          return { error: `URL gambar di "${section.title}" harus diawali garis miring.` };
        }
        values[field] = text;
      }

      if (section.key === "aboutCopy") {
        const key = String(source.label ?? "");
        const known = CONTENT_DEFAULTS.some(
          (row) => row.section === section.key && row.label === key,
        );
        if (!known) return { error: "Label teks halaman tentang tidak dikenal." };
        if (seenCopyLabels.has(key)) {
          return { error: `Label teks halaman tentang "${key}" dipakai dua kali.` };
        }
        seenCopyLabels.add(key);
        values.label = key;
      }

      rows.push({ ...values, section: section.key, position } as ContentRow);
    }
  }

  try {
    const prisma = getPrisma();
    await prisma.$transaction([
      prisma.contentEntry.deleteMany({}),
      prisma.contentEntry.createMany({ data: rows }),
    ]);
  } catch {
    return { error: "Konten gagal disimpan. Periksa koneksi database lalu coba lagi." };
  }

  invalidateContent();
  return { success: true };
}
