"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const slides = [
  {
    eyebrow: "Rutinitas pagi",
    title: "Kulit tenang, dimulai dari langkah pertama.",
    body: "Tiga langkah saja: bersihkan, lembapkan, lindungi. Tidak perlu banyak produk untuk mulai.",
    image: "/images/stock/slide-01.jpg",
    alt: "Tiga botol kaca amber di atas kain linen dengan sehelai daun hijau",
    cta: "Lihat katalog",
  },
  {
    eyebrow: "Serum",
    title: "Satu tetes, dipakai setiap hari.",
    body: "Tekstur ringan yang cepat meresap. Komposisi lengkap tercantum di setiap halaman produk.",
    image: "/images/stock/slide-02.jpg",
    alt: "Botol serum merah muda dengan pipet terbuka di atas meja putih berbayang",
    cta: "Telusuri serum",
  },
  {
    eyebrow: "Rutinitas malam",
    title: "Malam yang lebih pelan.",
    body: "Bersihkan sisa hari, lalu tutup dengan pelembap. Urutan pemakaian ada di tiap produk.",
    image: "/images/stock/slide-03.jpg",
    alt: "Botol serum dan krim di atas kain linen dengan tangkai rumput kering",
    cta: "Cara memakai",
  },
];

const button =
  "inline-flex size-11 items-center justify-center rounded-full border border-skin-olive/30 text-skin-olive transition-colors hover:bg-skin-olive hover:text-skin-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = (next: number) => setIndex(((next % total) + total) % total);

  return (
    <section
      id="beranda"
      aria-label="Sorotan NaturaSkin"
      className="scroll-mt-24 bg-skin-sage"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Sorotan produk"
        className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20"
      >
        <div>
          <div className="grid">
            {slides.map((slide, i) => {
              const active = i === index;
              const Tag = i === 0 ? "h1" : "h2";

              return (
                <div
                  key={slide.title}
                  aria-hidden={!active}
                  inert={!active}
                  className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                    {slide.eyebrow}
                  </p>
                  <Tag className="mt-5 max-w-[20ch] font-display text-4xl leading-[1.05] text-skin-olive sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </Tag>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-skin-body">
                    {slide.body}
                  </p>
                  <Link
                    href="/#produk"
                    className="mt-8 inline-flex h-12 items-center rounded-full bg-skin-olive px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                  >
                    {slide.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center gap-3">
            <button type="button" className={button} onClick={() => go(index - 1)}>
              <span className="sr-only">Sorotan sebelumnya</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className={button} onClick={() => go(index + 1)}>
              <span className="sr-only">Sorotan berikutnya</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="ml-2 flex items-center gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === index}
                  aria-label={`Tampilkan sorotan ${i + 1}: ${slide.eyebrow}`}
                  className="group inline-flex size-6 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      i === index
                        ? "w-6 bg-skin-olive"
                        : "w-1.5 bg-skin-olive/30 group-hover:bg-skin-olive/50"
                    }`}
                  />
                </button>
              ))}
            </div>

            <p className="ml-auto text-[11px] uppercase tracking-[0.2em] text-skin-body">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            Sorotan {index + 1} dari {total}: {slides[index].title}
          </p>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] bg-skin-mist shadow-[0_24px_60px_-40px_rgba(36,67,15,0.45)]">
          <Image
            src={slides[index].image}
            alt={slides[index].alt}
            fill
            preload={index === 0}
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="skin-fade object-cover"
          />
        </div>
      </div>
    </section>
  );
}
