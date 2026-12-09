import { cacheLife, cacheTag, updateTag } from "next/cache";
import {
  CONTENT_DEFAULTS,
  CONTENT_SECTIONS,
  type ContentRow,
} from "@/lib/content-config";
import { getPrisma } from "@/lib/prisma";

const CONTENT_TAG = "site-content";

export type SiteContent = Record<string, ContentRow[]>;

export function invalidateContent() {
  updateTag(CONTENT_TAG);
}

function defaultsFor(section: string): ContentRow[] {
  return CONTENT_DEFAULTS.filter((row) => row.section === section);
}

/**
 * Semua konten halaman publik, dikelompokkan per section. Bila database kosong
 * atau tidak terjangkau, nilai bawaan di content-config dipakai supaya halaman
 * tetap utuh.
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);

  let rows: ContentRow[] = [];
  try {
    rows = await getPrisma().contentEntry.findMany({
      orderBy: [{ section: "asc" }, { position: "asc" }],
      select: {
        section: true,
        position: true,
        label: true,
        title: true,
        body: true,
        href: true,
        action: true,
        imageUrl: true,
        alt: true,
        width: true,
        height: true,
      },
    });
  } catch {
    // Tanpa database, seluruh halaman memakai konten bawaan.
  }

  const grouped = new Map<string, ContentRow[]>();
  for (const row of rows) {
    const list = grouped.get(row.section) ?? [];
    list.push(row);
    grouped.set(row.section, list);
  }

  const result: SiteContent = {};
  for (const section of CONTENT_SECTIONS) {
    const stored = grouped.get(section.key);
    result[section.key] = stored?.length ? stored : defaultsFor(section.key);
  }
  return result;
}

export function rowsOf(content: SiteContent, section: string): ContentRow[] {
  return content[section] ?? defaultsFor(section);
}

/** Ambil isi `body` dari konten bernama, misalnya paragraf halaman tentang. */
export function copyOf(rows: ContentRow[], key: string): string {
  return rows.find((row) => row.label === key)?.body ?? "";
}
