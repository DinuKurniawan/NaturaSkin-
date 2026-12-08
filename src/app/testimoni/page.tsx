import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { formatDate } from "@/lib/format";
import {
  getTestimonialShowcase,
  type PublicMediaMention,
  type PublicTestimonial,
} from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Testimoni pelanggan dan liputan · NaturaSkin",
  description:
    "Catatan pelanggan NaturaSkin tentang tekstur, kemasan, dan cara pakai, plus entri media. Seluruh isi adalah data contoh situs demo.",
  alternates: { canonical: "/testimoni" },
};

// ponytail: testimoni dibaca dari database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const mediaLabels: Record<string, string> = {
  MEDIA: "Liputan",
  INFLUENCER: "Kanal kecantikan",
  AWARD: "Penghargaan",
};

const PHOTOS = [
  {
    src: "/images/stock/lifestyle-marble.jpg",
    width: 1200,
    height: 1800,
    alt: "Dua botol serum dan spatula di atas meja marmer",
    caption: "Meja rias, pagi",
  },
  {
    src: "/images/stock/cat-serum.jpg",
    width: 1200,
    height: 901,
    alt: "Botol serum dan jar krim di atas kain linen",
    caption: "Kemasan yang dipajang",
  },
  {
    src: "/images/stock/slide-02.jpg",
    width: 1200,
    height: 1598,
    alt: "Botol serum dengan pipet di atas meja putih",
    caption: "Rutinitas malam",
  },
  {
    src: "/images/stock/promo-wide.jpg",
    width: 1600,
    height: 1067,
    alt: "Botol kemasan amber di atas nampan kayu",
    caption: "Detail bahan",
  },
];

function Stars({ rating }: { rating: number | null }) {
  if (!rating) return null;

  return (
    <span
      role="img"
      aria-label={`Nilai ${rating} dari 5`}
      className="flex gap-0.5 text-skin-olive"
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <svg
          key={value}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-3.5 ${value <= rating ? "fill-current" : "fill-skin-line"}`}
        >
          <path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function QuotePin({ item, tint }: { item: PublicTestimonial; tint: "shell" | "sage" }) {
  return (
    <figure
      className={`rounded-[26px] p-6 shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] ring-1 ring-skin-olive/10 sm:p-7 ${
        tint === "sage" ? "bg-skin-sage" : "bg-skin-shell"
      }`}
    >
      <Stars rating={item.rating} />
      <blockquote className="mt-4 font-display text-[1.45rem] leading-[1.3] text-skin-ink sm:text-[1.6rem]">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-dashed border-skin-olive/20 pt-5">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-skin-olive/10 font-display text-sm text-skin-olive"
        >
          {initials(item.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-skin-ink">{item.name}</span>
          <span className="block truncate text-xs text-skin-muted">
            {item.detail ?? "Pelanggan"} · {formatDate(item.createdAt)}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function PhotoPin({ photo }: { photo: (typeof PHOTOS)[number] }) {
  return (
    <figure className="rounded-[26px] bg-skin-shell p-3 shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] ring-1 ring-skin-olive/10">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
        className="h-auto w-full rounded-[18px]"
      />
      <figcaption className="flex items-baseline justify-between gap-3 px-3 pt-4 pb-1">
        <span className="font-display text-lg leading-tight text-skin-olive">
          {photo.caption}
        </span>
        <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-skin-muted">
          Foto demo
        </span>
      </figcaption>
    </figure>
  );
}

function CreatorPin({ item, dark }: { item: PublicMediaMention; dark: boolean }) {
  return (
    <article
      className={`rounded-[26px] p-6 shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] sm:p-7 ${
        dark
          ? "bg-skin-olive-deep text-skin-cream"
          : "bg-skin-shell text-skin-ink ring-1 ring-skin-olive/10"
      }`}
    >
      <p
        className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
          dark ? "text-skin-cream/60" : "text-skin-muted"
        }`}
      >
        {mediaLabels[item.kind] ?? "Media"} · {item.year ?? "Contoh"}
      </p>
      <h3
        className={`mt-3 font-display text-2xl leading-snug ${
          dark ? "text-skin-cream" : "text-skin-olive"
        }`}
      >
        {item.title}
      </h3>
      <p
        className={`mt-5 text-sm ${
          dark ? "text-skin-cream/80" : "text-skin-body"
        }`}
      >
        {item.outlet}
      </p>
      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className={`mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4 ${
            dark ? "text-skin-cream" : "text-skin-olive"
          } ${focus}`}
        >
          Buka ulasan
        </a>
      )}
    </article>
  );
}

export default async function TestimoniPage() {
  const { testimonials, media, failed } = await getTestimonialShowcase();

  const photos = testimonials.filter(
    (item) => item.beforeUrl && item.afterUrl,
  );
  const influencers = media.filter((item) => item.kind === "INFLUENCER");
  const coverage = media.filter((item) => item.kind !== "INFLUENCER");
  const hasContent = testimonials.length > 0 || media.length > 0;

  const rated = testimonials.filter((item) => item.rating);
  const average =
    rated.length > 0
      ? rated.reduce((sum, item) => sum + (item.rating ?? 0), 0) / rated.length
      : null;

  const board: ReactNode[] = [];

  testimonials.forEach((item, index) => {
    board.push(
      <QuotePin key={`quote-${item.id}`} item={item} tint={index % 3 === 1 ? "sage" : "shell"} />,
    );
    const photo = PHOTOS[index];
    if (photo) board.push(<PhotoPin key={`photo-${photo.src}`} photo={photo} />);
    const creator = influencers[index];
    if (creator) {
      board.push(
        <CreatorPin key={`creator-${creator.id}`} item={creator} dark={index % 3 === 2} />,
      );
    }
  });

  influencers.slice(testimonials.length).forEach((item, index) => {
    board.push(
      <CreatorPin key={`creator-${item.id}`} item={item} dark={index % 2 === 1} />,
    );
  });

  PHOTOS.slice(testimonials.length).forEach((photo) => {
    board.push(<PhotoPin key={`photo-${photo.src}`} photo={photo} />);
  });

  board.push(
    <aside
      key="note"
      className="rounded-[26px] border border-dashed border-skin-olive/30 p-6 text-sm leading-relaxed text-skin-body"
    >
      <p className="font-display text-2xl text-skin-olive">Soal isi halaman ini</p>
      <p className="mt-2">
        Semua nama, ulasan, foto, dan liputan adalah data contoh situs demo. Ulasan bukan
        nasihat medis dan tidak menjamin hasil perawatan.
      </p>
    </aside>,
  );

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 pt-8 pb-12 sm:px-6 lg:pt-12 lg:pb-16">
          <div className="mx-auto max-w-7xl">
            <nav
              aria-label="Remah roti"
              className="text-[11px] uppercase tracking-[0.14em] text-skin-muted"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                  >
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-skin-body">
                  Testimoni
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
              <h1 className="skin-fade font-display text-[clamp(3.4rem,8.5vw,7rem)] leading-[0.92] text-skin-olive">
                Catatan dari
                <br />
                <em className="font-normal italic">meja rias.</em>
              </h1>

              <div className="max-w-sm lg:pb-1">
                <p className="text-base leading-relaxed text-skin-body">
                  Apa yang pelanggan catat soal tekstur, kemasan, dan cara pakai. Beberapa foto
                  demo ikut dipajang. Nama, ulasan, dan liputan di sini adalah data contoh.
                </p>

                {average !== null && (
                  <div className="mt-7 flex items-center gap-4 border-t border-skin-line pt-6">
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-5xl leading-none text-skin-olive">
                        {average.toFixed(1).replace(".", ",")}
                      </span>
                      <span className="text-sm text-skin-muted">/ 5</span>
                    </p>
                    <p className="text-xs leading-relaxed text-skin-body">
                      Rata-rata dari {rated.length} ulasan pelanggan
                      <span className="block text-skin-muted">Data contoh</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {failed ? (
          <section className="px-4 pb-16 sm:px-6">
            <div className="mx-auto max-w-7xl rounded-[26px] bg-skin-sand px-6 py-14 text-center">
              <h2 className="font-display text-4xl text-skin-olive">
                Catatan belum bisa dimuat.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Database tidak merespons. Muat ulang halaman ini atau lihat katalog produk.
              </p>
              <Link
                href="/testimoni"
                className={`mt-6 inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
              >
                Muat ulang
              </Link>
            </div>
          </section>
        ) : !hasContent ? (
          <section className="px-4 pb-16 sm:px-6">
            <div className="mx-auto max-w-7xl rounded-[26px] bg-skin-sand px-6 py-14 text-center">
              <h2 className="font-display text-4xl text-skin-olive">
                Papan ini masih kosong.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Ulasan yang sudah diperiksa dan diterbitkan lewat dashboard akan muncul di sini.
              </p>
            </div>
          </section>
        ) : (
          <>
            <section
              aria-labelledby="papan-catatan"
              className="bg-skin-sand px-4 py-12 sm:px-6 lg:py-16"
            >
              <div className="mx-auto max-w-7xl">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2
                    id="papan-catatan"
                    className="font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Papan catatan
                  </h2>
                  <p className="text-xs text-skin-muted">
                    Ulasan pelanggan, kanal kecantikan, dan foto demo
                  </p>
                </div>

                <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
                  {board.map((pin, index) => (
                    <li key={index} className="mb-5 break-inside-avoid">
                      {pin}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {photos.length > 0 && (
              <section
                aria-labelledby="galeri-foto"
                className="px-4 pt-14 sm:px-6 lg:pt-20"
              >
                <div className="mx-auto max-w-7xl">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h2
                        id="galeri-foto"
                        className="font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                      >
                        Sebelum dan sesudah
                      </h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-skin-body">
                        Ditampilkan hanya bila pengulas memberi izin. Hasil setiap orang
                        berbeda dan bukan jaminan hasil.
                      </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                      Foto diunggah lewat dashboard
                    </p>
                  </div>

                  <ul className="mt-8 grid gap-6 md:grid-cols-2">
                    {photos.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-[26px] bg-skin-shell p-3 shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] ring-1 ring-skin-olive/10"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { url: item.beforeUrl, label: "Sebelum" },
                            { url: item.afterUrl, label: "Sesudah" },
                          ].map((photo) => (
                            <figure
                              key={photo.label}
                              className="relative aspect-[4/5] rounded-[18px] bg-skin-sand"
                            >
                              {photo.url && (
                                <Image
                                  src={photo.url}
                                  alt={`Foto ${photo.label.toLowerCase()} (data demo)`}
                                  fill
                                  sizes="(min-width: 768px) 23vw, 46vw"
                                  className="object-contain"
                                />
                              )}
                              <span className="absolute top-3 left-3 rounded-full bg-skin-shell/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-body">
                                {photo.label}
                              </span>
                            </figure>
                          ))}
                        </div>
                        <div className="px-3 pt-4 pb-1">
                          <Stars rating={item.rating} />
                          <blockquote className="mt-2 text-sm leading-relaxed text-skin-body">
                            {item.quote}
                          </blockquote>
                          <p className="mt-2 text-xs text-skin-muted">
                            {item.name}
                            {item.detail ? ` · ${item.detail}` : ""} · Data contoh
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {coverage.length > 0 && (
              <section id="media" aria-labelledby="liputan-media" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-20">
                <div className="mx-auto max-w-7xl">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <h2
                      id="liputan-media"
                      className="font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                    >
                      Disebut di media
                    </h2>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                      Nama media fiktif, data demo
                    </p>
                  </div>

                  <div className="mt-8 grid gap-x-12 md:grid-cols-2">
                    {coverage.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-skin-line py-5"
                      >
                        <h3 className="min-w-0 flex-1 font-display text-2xl leading-snug text-skin-olive">
                          {item.title}
                        </h3>
                        <p className="text-xs text-skin-muted">
                          {item.outlet}
                          {item.year ? ` · ${item.year}` : ""}
                        </p>
                        <p className="basis-full text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                          {mediaLabels[item.kind] ?? "Media"}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section className="px-4 pb-10 sm:px-6">
              <div className="mx-auto max-w-7xl rounded-[30px] bg-skin-olive-deep px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-end lg:justify-between lg:gap-12">
                <div className="max-w-xl">
                  <h2 className="font-display text-4xl leading-[1.02] text-skin-cream sm:text-5xl">
                    Mulai dari kulitmu sendiri.
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-skin-cream/80">
                    Baca catatan di atas sebagai bahan pertimbangan, bukan patokan hasil. Setiap
                    kulit bereaksi berbeda.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
                  <Link
                    href="/produk"
                    className={`inline-flex min-h-11 items-center rounded-full bg-skin-cream px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive-deep transition-colors hover:bg-skin-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream ${focus}`}
                  >
                    Lihat produk
                  </Link>
                  <Link
                    href="/konsultasi"
                    className={`inline-flex min-h-11 items-center rounded-full border border-skin-cream/40 px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream ${focus}`}
                  >
                    Tulis konsultasi
                  </Link>
                </div>
              </div>

              <p className="mx-auto mt-6 max-w-7xl text-xs leading-relaxed text-skin-muted">
                Halaman ini bagian dari situs demo. Nama, foto, ulasan, dan liputan di atas
                adalah data contoh. Ulasan bukan nasihat medis. Bila kulit bereaksi hebat,
                hentikan produk dan temui dokter kulit.
              </p>
            </section>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
