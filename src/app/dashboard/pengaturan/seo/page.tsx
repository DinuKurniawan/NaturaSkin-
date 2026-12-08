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
    <section className="rounded-lg border border-dash-border bg-white p-5 sm:p-6">
      <h2 className="text-sm font-semibold text-dash-strong">SEO &amp; analytics</h2>
      <p className="mt-0.5 text-xs text-dash-muted">
        Mengatur judul dan deskripsi situs untuk Google, plus kode pelacakan iklan.
      </p>

      <div className="mt-5">
        <SeoForm defaults={settings} />
      </div>
    </section>
  );
}
