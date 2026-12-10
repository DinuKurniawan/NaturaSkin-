import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      <header className="overflow-hidden rounded-[28px] bg-dash-teal-500">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_308px]">
          <div className="px-6 py-8 sm:px-9 sm:py-10">
            <p className="text-xs font-medium text-dash-paper/60">Pengaturan kontak</p>
            <h2 className="mt-3 font-display text-[2.5rem] leading-[1.02] tracking-tight text-dash-paper sm:text-5xl">
              Kontak &amp; media sosial
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-dash-paper/75">
              Nomor WhatsApp, email, alamat, dan tautan sosial yang dipakai situs publik. Ubah di
              sini, tanpa menyentuh kode.
            </p>
            <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-dash-paper/60">
              <span>Tampil di footer, halaman kontak, dan tombol produk.</span>
              <Link
                href="/kontak"
                target="_blank"
                className="font-medium text-dash-paper underline decoration-dash-paper/30 underline-offset-4 transition-colors hover:decoration-dash-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-paper"
              >
                Lihat halaman kontak
              </Link>
            </p>
          </div>

          <div className="relative m-3 min-h-[240px] overflow-hidden rounded-2xl bg-dash-sage lg:min-h-[300px]">
            <Image
              src="/images/stock/slide-03.webp"
              alt="Produk perawatan kulit NaturaSkin di atas kain linen"
              fill
              sizes="308px"
              preload
              className="object-contain"
            />
          </div>
        </div>
      </header>

      <ContactForm defaults={settings} />
    </section>
  );
}
