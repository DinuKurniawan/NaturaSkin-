import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import SeoForm from "./seo-form";

export const metadata: Metadata = {
  title: "SEO & Analytics · Pengaturan",
};

export const instant = false;

export default async function SeoPage() {
  const settings = await getSiteSettings();

  return (
    <section className="mx-auto max-w-3xl rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
      <h2 className="font-display text-2xl leading-none text-dash-strong">
        SEO &amp; analytics
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-dash-muted">
        Mengatur judul dan deskripsi situs untuk Google, plus kode pelacakan iklan.
      </p>

      <div className="mt-5">
        <SeoForm defaults={settings} />
      </div>
    </section>
  );
}
