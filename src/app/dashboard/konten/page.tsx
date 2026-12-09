import type { Metadata } from "next";
import { requireRole } from "@/lib/auth-guard";
import { CONTENT_SECTIONS } from "@/lib/content-config";
import { getContent, rowsOf } from "@/lib/content";
import { saveContent } from "./actions";
import ContentEditor from "./content-editor";

export const metadata: Metadata = {
  title: "Konten · Dashboard",
};

export const instant = false;

export default async function KontenPage() {
  await requireRole("super_admin", "content_writer");
  const content = await getContent();

  const sections = CONTENT_SECTIONS.map((section) => ({
    key: section.key,
    title: section.title,
    description: section.description,
    fixed: section.fixed,
    fields: [...section.fields],
    rows: rowsOf(content, section.key),
  }));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl leading-[1.02] text-dash-strong sm:text-5xl">
          Konten halaman publik
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-dash-body">
          Hero, navigasi, promo, profil perusahaan, dan opsi konsultasi. Data tersimpan di
          database dan langsung dipakai halaman publik setelah disimpan.
        </p>
      </header>

      <ContentEditor sections={sections} action={saveContent} />
    </main>
  );
}
