"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Rutinitas pagi",
    title: "Kulit tenang, dimulai dari langkah pertama.",
    body: "Tiga langkah dasar: bersihkan, lembapkan, lindungi. Tidak perlu banyak produk untuk mulai.",
    image: "/images/stock/promo-wide.jpg",
    alt: "Empat botol kaca amber NaturaSkin di atas nampan kayu dengan kain linen",
    cta: "Lihat katalog",
    href: "/produk",
  },
  {
    eyebrow: "Serum",
    title: "Satu tetes, dipakai setiap hari.",
    body: "Tekstur ringan yang cepat meresap. Komposisi lengkap tercantum di setiap halaman produk.",
    image: "/images/stock/cat-serum.jpg",
    alt: "Botol serum pipet NaturaSkin di atas permukaan batu terang",
    cta: "Telusuri serum",
    href: "/produk?kategori=Serum",
  },
  {
    eyebrow: "Rutinitas malam",
    title: "Malam yang lebih pelan.",
    body: "Bersihkan sisa hari, lalu tutup dengan pelembap. Urutan pemakaian ada di tiap produk.",
    image: "/images/stock/cat-moisturizer.jpg",
    alt: "Jar pelembap NaturaSkin dengan tutup kayu di atas permukaan terang",
    cta: "Baca panduan",
    href: "/panduan",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const go = (next: number) => setIndex(((next % total) + total) % total);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), 4000);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <section
      id="beranda"
      aria-label="Sorotan NaturaSkin"
      className="w-full scroll-mt-24 bg-skin-olive-deep text-skin-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Sorotan produk"
        className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:pt-14 lg:pb-10"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          <div className="grid">
            {slides.map((slide, i) => {
              const active = i === index;
              const Tag = i === 0 ? "h1" : "h2";

              return (
                <div
                  key={slide.title}
                  aria-hidden={!active}
                  inert={!active}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-sage/90">
                    {slide.eyebrow}
                  </p>
                  <Tag className="mt-4 max-w-[16ch] font-display text-4xl leading-[1.05] text-skin-cream sm:text-5xl xl:text-[58px]">
                    {slide.title}
                  </Tag>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-skin-cream/85">
                    {slide.body}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={slide.href}
                      className="inline-flex h-12 items-center rounded-full bg-skin-cream px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-skin-olive-deep transition-colors hover:bg-skin-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream"
                    >
                      {slide.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative aspect-[7/5] w-full overflow-hidden rounded-2xl bg-skin-olive shadow-2xl ring-1 ring-skin-cream/15">
            {slides.map((slide, i) => {
              const active = i === index;
              return (
                <div
                  key={slide.image}
                  aria-hidden={!active}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    preload={i === 0}
                    fetchPriority={i === 0 ? "high" : undefined}
                    sizes="(min-width: 1280px) 680px, (min-width: 1024px) 54vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-skin-cream/15 pt-5 sm:gap-6 lg:mt-10">
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <button
                key={slide.title}
                type="button"
                onClick={() => go(i)}
                aria-current={active}
                className={`group flex flex-col items-start border-t-2 pt-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream ${
                  active
                    ? "border-skin-cream text-skin-cream"
                    : "border-transparent text-skin-cream/55 hover:border-skin-cream/40 hover:text-skin-cream/85"
                }`}
              >
                <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 font-display text-base leading-snug sm:text-lg">
                  {slide.eyebrow}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Sorotan {index + 1} dari {total}: {slides[index].title}
        </p>
      </div>
    </section>
  );
}
