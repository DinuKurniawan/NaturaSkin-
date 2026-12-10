import type { Metadata } from "next";
import Image from "next/image";
import BrandMark from "@/components/brand-mark";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Masuk · NaturaSkin",
  description: "Masuk ke meja kerja NaturaSkin.",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

/**
 * Rasio diambil dari dimensi asli tiap berkas. Foto dirender selebar kolom
 * dengan tinggi otomatis, jadi tidak ada bagian gambar yang terpotong.
 */
const pins = [
  {
    src: "/images/stock/slide-01.webp",
    width: 1200,
    height: 1800,
    alt: "Deretan botol perawatan kulit NaturaSkin di atas nampan kayu",
    label: "Ritual pagi",
  },
  {
    src: "/images/stock/cat-cleanser.webp",
    width: 1200,
    height: 800,
    alt: "Botol pembersih wajah NaturaSkin",
    label: "Pembersih",
  },
  {
    src: "/images/stock/cat-serum.webp",
    width: 1200,
    height: 901,
    alt: "Botol serum pipet NaturaSkin",
    label: "Serum",
  },
  {
    src: "/images/stock/lifestyle-marble.webp",
    width: 1200,
    height: 1800,
    alt: "Susunan produk NaturaSkin di atas meja marmer terang",
    label: "Meja rias",
  },
  {
    src: "/images/stock/cat-moisturizer.webp",
    width: 1200,
    height: 901,
    alt: "Jar pelembap NaturaSkin dengan tutup kayu",
    label: "Pelembap",
  },
  {
    src: "/images/stock/slide-02.webp",
    width: 1200,
    height: 1598,
    alt: "Botol serum NaturaSkin di atas tatakan kayu",
    label: "Botani",
  },
  {
    src: "/images/stock/cat-suncare.webp",
    width: 1200,
    height: 901,
    alt: "Botol tabir surya NaturaSkin di atas meja",
    label: "Tabir surya",
  },
  {
    src: "/images/stock/slide-03.webp",
    width: 1200,
    height: 1598,
    alt: "Rangkaian produk NaturaSkin untuk ritual malam",
    label: "Ritual malam",
  },
  {
    src: "/images/stock/promo-wide.webp",
    width: 1600,
    height: 1067,
    alt: "Rangkaian lengkap produk NaturaSkin",
    label: "Rak lengkap",
  },
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-skin-cream font-sans text-skin-ink [color-scheme:light] lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="login-rise flex min-h-screen flex-col justify-between px-5 py-7 sm:px-10 lg:sticky lg:top-0 lg:h-screen lg:min-h-0 lg:px-14 lg:py-10 xl:px-20">
        <div className="flex items-center justify-between gap-4">
          <BrandMark />
          <span className="rounded-full border border-skin-line bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-body">
            Staf &amp; mitra
          </span>
        </div>

        <div className="mx-auto w-full max-w-[25.5rem] py-14 lg:py-8">
          <h1 className="font-display text-[clamp(2.75rem,4.2vw,4.125rem)] leading-[0.95] tracking-tight text-skin-olive">
            Selamat datang
            <br />
            kembali.
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-skin-body">
            Masuk untuk mengelola katalog, pesanan, dan pesan konsultasi pelanggan
            NaturaSkin.
          </p>

          <LoginForm />

          <p className="mt-7 text-sm text-skin-body">
            Belum punya akses?{" "}
            <a
              href="mailto:admin@perusahaan.com"
              className={`font-medium text-skin-olive underline decoration-skin-olive/40 underline-offset-4 transition-colors hover:decoration-skin-olive ${focusRing}`}
            >
              Hubungi admin
            </a>
          </p>
        </div>

        <p className="text-[11px] text-skin-muted">
          © 2026 NaturaSkin · Situs demo
        </p>
      </section>

      <aside
        aria-label="Papan inspirasi NaturaSkin"
        className="login-rise border-t border-skin-line bg-skin-sand px-5 pb-12 pt-10 [animation-delay:120ms] sm:px-10 lg:border-l lg:border-t-0 lg:px-10 lg:pb-14 lg:pt-12 xl:px-14"
      >
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-6">
            <p className="font-display text-2xl leading-none text-skin-olive">
              Papan: di balik layar
            </p>
            <span className="rounded-full border border-skin-line bg-white px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-skin-body">
              Disimpan oleh tim
            </span>
          </div>

          <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
            <figure className="relative mb-3 break-inside-avoid -rotate-2 rounded-[22px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(32,42,24,0.5)] ring-1 ring-skin-line/70 sm:mb-4">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-2 size-1.5 -translate-x-1/2 rounded-full bg-skin-olive/40"
              />
              <blockquote className="font-display text-[22px] italic leading-[1.25] text-skin-olive">
                “Kulit yang tenang datang dari ritual yang diulang.”
              </blockquote>
              <figcaption className="mt-4 text-[11px] text-skin-body">
                Tim NaturaSkin
              </figcaption>
            </figure>

            {pins.map((pin) => (
              <figure
                key={pin.src}
                className="mb-3 break-inside-avoid rounded-[22px] bg-white p-2 shadow-[0_18px_40px_-30px_rgba(32,42,24,0.5)] ring-1 ring-skin-line/70 transition-transform duration-500 motion-safe:hover:-translate-y-1 sm:mb-4"
              >
                <Image
                  src={pin.src}
                  width={pin.width}
                  height={pin.height}
                  alt={pin.alt}
                  sizes="(min-width: 1024px) 16vw, 44vw"
                  className="h-auto w-full rounded-[15px]"
                />
                <figcaption className="px-1.5 pb-1 pt-2.5 text-[11px] text-skin-body">
                  {pin.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
}
