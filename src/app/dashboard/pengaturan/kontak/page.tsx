import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Kontak & Media Sosial · Pengaturan",
};

export const instant = false;

export default async function KontakPage() {
  const settings = await getSiteSettings();

  return (
    <section>
      <div className="rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-dash-strong">Kontak &amp; media sosial</h2>
        <p className="mt-0.5 text-xs text-dash-muted">
          Dipakai halaman publik untuk tombol WhatsApp, email, alamat, dan tautan sosial.
        </p>

        <div className="mt-5">
          <ContactForm defaults={settings} />
        </div>
      </div>
    </section>
  );
}
