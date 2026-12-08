import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { formatDate } from "@/lib/format";
import { getTestimonialShowcase } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Testimoni, ulasan, dan liputan · NaturaSkin",
  description:
    "Galeri ulasan pelanggan NaturaSkin, foto sebelum dan sesudah yang diizinkan, serta liputan media dan beauty creator. Seluruh isi adalah data contoh situs demo.",
  alternates: { canonical: "/testimoni" },
};

// ponytail: testimoni dibaca dari database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

const card = "rounded-xl border border-skin-line bg-skin-shell";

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

const mediaLabels: Record<string, string> = {
  MEDIA: "Liputan",
  INFLUENCER: "Beauty creator",
  AWARD: "Penghargaan",
};

export default async function TestimoniPage() {
  const { testimonials, media, failed } = await getTestimonialShowcase();

  const photos = testimonials.filter(
    (item) => item.beforeUrl && item.afterUrl,
  );
  const influencers = media.filter((item) => item.kind === "INFLUENCER");
  const coverage = media.filter((item) => item.kind !== "INFLUENCER");
  const hasContent = testimonials.length > 0 || media.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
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

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <p className={eyebrow}>Testimoni</p>
              <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                Ulasan pelanggan, foto, dan liputan.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                Cerita pelanggan, foto sebelum dan sesudah yang diunggah dengan izin, serta
                liputan media. Nama, foto, dan judul di halaman ini adalah data contoh untuk
                situs demo.
              </p>
            </div>

            <div className="rounded-xl bg-skin-sand p-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-olive">
                Catatan demo
              </p>
              <p className="mt-2 text-sm leading-relaxed text-skin-body">
                Testimoni di sini tidak boleh dipakai sebagai bukti sosial nyata. Ganti dengan
                ulasan asli yang sudah mendapat izin sebelum situs dipakai publik.
              </p>
            </div>
          </div>

          {failed ? (
            <section
              aria-labelledby="testimoni-gagal"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="testimoni-gagal" className="font-display text-3xl text-skin-olive">
                Testimoni belum bisa dimuat.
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
            </section>
          ) : !hasContent ? (
            <section
              aria-labelledby="testimoni-kosong"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="testimoni-kosong" className="font-display text-3xl text-skin-olive">
                Belum ada testimoni tayang.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Ulasan yang sudah diperiksa dan diterbitkan lewat dashboard akan muncul di sini.
              </p>
            </section>
          ) : (
            <>
              {photos.length > 0 && (
                <section aria-labelledby="galeri-foto" className="mt-16">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className={eyebrow}>Galeri</p>
                      <h2
                        id="galeri-foto"
                        className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                      >
                        Sebelum dan sesudah, dengan izin.
                      </h2>
                    </div>
                    <p className="max-w-sm text-xs leading-relaxed text-skin-muted">
                      Foto hanya ditampilkan bila pengulas memberi izin. Hasil setiap orang
                      berbeda dan bukan jaminan hasil.
                    </p>
                  </div>

                  <ul className="mt-8 grid gap-5 md:grid-cols-2">
                    {photos.map((item) => (
                      <li key={item.id} className={`${card} overflow-hidden`}>
                        <div className="grid grid-cols-2 gap-px bg-skin-line">
                          {[
                            { url: item.beforeUrl, label: "Sebelum" },
                            { url: item.afterUrl, label: "Sesudah" },
                          ].map((photo) => (
                            <div key={photo.label} className="relative aspect-[4/5] bg-skin-sand">
                              <Image
                                src={photo.url ?? ""}
                                alt={`Foto ${photo.label.toLowerCase()} (contoh demo)`}
                                fill
                                sizes="(min-width: 768px) 25vw, 50vw"
                                className="object-cover"
                              />
                              <span className="absolute top-3 left-3 rounded-full bg-skin-shell/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-body">
                                {photo.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="p-5 sm:p-6">
                          <Stars rating={item.rating} />
                          <blockquote className="mt-3 text-sm leading-relaxed text-skin-body">
                            {item.quote}
                          </blockquote>
                          <p className="mt-4 text-xs text-skin-muted">
                            {item.name}
                            {item.detail ? ` · ${item.detail}` : ""} · Data contoh
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {testimonials.length > 0 && (
                <section aria-labelledby="ulasan-pelanggan" className="mt-16">
                  <p className={eyebrow}>Ulasan</p>
                  <h2
                    id="ulasan-pelanggan"
                    className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Apa yang mereka catat.
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-skin-body">
                    Ulasan membahas tekstur, kemasan, dan kemudahan mengikuti petunjuk. Ulasan
                    tidak menjanjikan hasil perawatan.
                  </p>

                  <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((item) => (
                      <li key={item.id} className={`${card} flex flex-col p-5 sm:p-6`}>
                        <Stars rating={item.rating} />
                        <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-skin-body">
                          {item.quote}
                        </blockquote>
                        <div className="mt-6 border-t border-skin-line pt-4">
                          <p className="text-sm font-medium text-skin-ink">{item.name}</p>
                          <p className="mt-0.5 text-xs text-skin-muted">
                            {item.detail ?? "Pelanggan"}
                          </p>
                          <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-skin-muted">
                            Data contoh · {formatDate(item.createdAt)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {photos.length === 0 && (
                    <p className="mt-6 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
                      Galeri sebelum-sesudah belum berisi foto yang diizinkan tayang. Foto dapat
                      diunggah lewat dashboard pada testimoni terpilih.
                    </p>
                  )}
                </section>
              )}

              {influencers.length > 0 && (
                <section
                  aria-labelledby="beauty-creator"
                  className="mt-16 border-t border-skin-line pt-12"
                >
                  <p className={eyebrow}>Beauty creator</p>
                  <h2
                    id="beauty-creator"
                    className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Ulasan dari kanal kecantikan.
                  </h2>
                  <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {influencers.map((item) => (
                      <li key={item.id} className={`${card} p-5 sm:p-6`}>
                        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted">
                          {mediaLabels[item.kind]} · {item.year ?? "Contoh"}
                        </p>
                        <p className="mt-3 font-display text-2xl leading-snug text-skin-olive">
                          {item.title}
                        </p>
                        <p className="mt-3 text-sm text-skin-body">{item.outlet}</p>
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`mt-4 inline-flex min-h-11 items-center text-sm font-medium text-skin-olive underline underline-offset-4 hover:text-skin-olive-deep ${focus}`}
                          >
                            Buka ulasan
                          </a>
                        ) : (
                          <p className="mt-4 text-xs text-skin-muted">Tautan contoh, data demo.</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {coverage.length > 0 && (
                <section
                  id="media"
                  aria-labelledby="liputan-media"
                  className="mt-16 scroll-mt-24"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4 border-t border-skin-line pt-12">
                    <div>
                      <p className={eyebrow}>Media</p>
                      <h2
                        id="liputan-media"
                        className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                      >
                        Liputan dan catatan lain.
                      </h2>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                      Nama media fiktif, data demo
                    </span>
                  </div>

                  <ul className="mt-8 divide-y divide-skin-line border-y border-skin-line">
                    {coverage.map((item) => (
                      <li key={item.id} className="flex flex-wrap items-baseline gap-x-6 gap-y-2 py-5">
                        <span className="w-40 shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted">
                          {item.outlet} · {item.year ?? "Contoh"}
                        </span>
                        <span className="min-w-0 flex-1 font-display text-xl leading-snug text-skin-olive sm:text-2xl">
                          {item.title}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em] text-skin-muted">
                          {mediaLabels[item.kind] ?? "Media"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="mt-16 grid gap-6 rounded-xl bg-skin-sand p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <h2 className="font-display text-3xl leading-tight text-skin-olive">
                    Mulai dari kulitmu sendiri.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body">
                    Baca ulasan sebagai bahan pertimbangan, bukan patokan hasil. Setiap kulit
                    bereaksi berbeda dan produk yang cocok belum tentu sama untuk semua orang.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/produk"
                    className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
                  >
                    Lihat produk
                  </Link>
                  <Link
                    href="/konsultasi"
                    className={`inline-flex min-h-11 items-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
                  >
                    Tulis konsultasi
                  </Link>
                </div>
              </section>
            </>
          )}

          <p className="mt-12 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Nama, foto, ulasan, dan liputan di atas adalah data
            contoh. Ulasan bukan nasihat medis dan tidak menjamin hasil perawatan. Bila kulit
            bereaksi hebat, hentikan produk dan temui dokter kulit.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
