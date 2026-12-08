import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/article-card";
import ArticleImage from "@/components/article-image";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getArticleList } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Skin guide: panduan perawatan kulit · NaturaSkin",
  description:
    "Panduan dan artikel contoh NaturaSkin tentang urutan pemakaian skincare pagi dan malam, membaca daftar bahan, serta kebiasaan harian.",
  alternates: { canonical: "/panduan" },
};

// ponytail: daftar artikel dibaca dari database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";
const focusCream =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-cream";

// Susunan papan tempel: tinggi dan posisi tiap kartu berbeda mengikuti rasio fotonya.
const mosaic = [
  "md:col-span-5",
  "md:col-span-6 md:col-start-7 md:mt-24",
  "md:col-span-5 md:col-start-3",
];

const metaRow = "flex items-baseline justify-between gap-4 border-b border-skin-line py-3";
const metaLabel = "text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted";
const metaValue = "text-xs text-skin-body";

export default async function PanduanPage() {
  const { articles, failed } = await getArticleList();
  const featured = articles.find((article) => article.kind === "PANDUAN");
  const rest = articles.filter((article) => article.slug !== featured?.slug);
  const totalMinutes = articles.reduce((total, article) => total + article.readingMinutes, 0);
  const firstIndex = featured ? 2 : 1;

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section aria-labelledby="panduan-judul" className="border-b border-skin-line">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Remah roti"
              className="text-[10px] uppercase tracking-[0.16em] text-skin-muted"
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
                  Panduan
                </li>
              </ol>
            </nav>

            <div className="grid gap-12 pt-8 pb-14 md:grid-cols-12 md:gap-8 md:pt-12 md:pb-20">
              <div className="md:col-span-8">
                <p className="font-display text-lg italic text-skin-body">Jurnal kulit NaturaSkin</p>
                <h1 id="panduan-judul" className="mt-5 text-skin-olive">
                  <span className="block font-display text-[clamp(4rem,11vw,8.5rem)] leading-[0.8] font-medium tracking-[-0.02em]">
                    Panduan
                  </span>
                  <span className="mt-3 block font-display text-[clamp(2.4rem,6.5vw,4.75rem)] leading-[0.95] italic">
                    perawatan kulit.
                  </span>
                </h1>
                <p className="mt-8 max-w-md text-sm leading-relaxed text-skin-body">
                  Urutan pemakaian, cara membaca komposisi, dan kebiasaan sederhana yang bisa
                  diikuti. Tulisan di sini adalah materi contoh, bukan pengganti konsultasi tenaga
                  kesehatan.
                </p>
              </div>

              <div className="md:col-span-3 md:col-start-10 md:self-end">
                <dl className="border-t border-skin-line">
                  <div className={metaRow}>
                    <dt className={metaLabel}>Tulisan</dt>
                    <dd className={metaValue}>{articles.length}</dd>
                  </div>
                  <div className={metaRow}>
                    <dt className={metaLabel}>Waktu baca</dt>
                    <dd className={metaValue}>{totalMinutes} menit</dd>
                  </div>
                  <div className={metaRow}>
                    <dt className={metaLabel}>Materi</dt>
                    <dd className={metaValue}>Data contoh</dd>
                  </div>
                </dl>
                {featured && (
                  <Link
                    href="#panduan-utama"
                    className={`mt-5 inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.16em] text-skin-olive underline underline-offset-4 transition-colors hover:text-skin-olive-deep ${focus}`}
                  >
                    Panduan utama
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {failed ? (
          <section aria-labelledby="panduan-gagal" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="border-y border-skin-line py-16 text-center">
              <p className="font-display text-lg italic text-skin-body">Jurnal tidak terjangkau</p>
              <h2
                id="panduan-gagal"
                className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl"
              >
                Panduan belum bisa dimuat.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-skin-body">
                Database tidak merespons. Muat ulang halaman ini atau kembali ke katalog.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/panduan"
                  className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
                >
                  Muat ulang
                </Link>
                <Link
                  href="/produk"
                  className={`inline-flex min-h-11 items-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
                >
                  Lihat produk
                </Link>
              </div>
            </div>
          </section>
        ) : articles.length === 0 ? (
          <section aria-labelledby="panduan-kosong" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="border-y border-skin-line py-16 text-center">
              <p className="font-display text-lg italic text-skin-body">Jurnal masih tertutup</p>
              <h2
                id="panduan-kosong"
                className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl"
              >
                Belum ada tulisan.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-skin-body">
                Panduan dan artikel akan tampil di sini setelah diterbitkan lewat dashboard.
              </p>
            </div>
          </section>
        ) : (
          <>
            {featured && (
              <section
                id="panduan-utama"
                aria-labelledby="panduan-utama-judul"
                className="scroll-mt-24 bg-skin-olive text-skin-cream"
              >
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-skin-cream/25 pb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-skin-cream/70">
                    <p>Panduan utama</p>
                    <p>
                      {String(1).padStart(2, "0")} / {String(articles.length).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8 lg:items-end">
                    <div className="flex flex-col md:col-span-7">
                      <p className="font-display text-base italic text-skin-cream/70">
                        {featured.readingMinutes} menit baca
                      </p>
                      <h2
                        id="panduan-utama-judul"
                        className="mt-3 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.01em]"
                      >
                        {featured.title}
                      </h2>
                      <p className="mt-6 max-w-xl text-sm leading-7 text-skin-cream/75 sm:text-[15px]">
                        {featured.excerpt}
                      </p>
                      <Link
                        href={`/panduan/${featured.slug}`}
                        className={`mt-8 inline-flex min-h-11 w-fit items-center border-b border-skin-cream/50 pb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-skin-cream transition-colors hover:border-skin-cream ${focusCream}`}
                      >
                        Baca panduan
                      </Link>
                      <p className="mt-4 text-xs text-skin-cream/55">
                        Terbit {formatDate(featured.createdAt)}
                      </p>
                    </div>

                    {featured.imageUrl && (
                      <figure className="md:col-span-5 lg:col-start-9">
                        <div className="bg-skin-cream p-1.5 sm:p-2">
                          <ArticleImage
                            src={featured.imageUrl}
                            alt={`Ilustrasi contoh untuk ${featured.title}`}
                            sizes="(min-width: 1024px) 28rem, 92vw"
                          />
                        </div>
                        <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-display text-[13px] italic text-skin-cream/60">
                          <span>Foto contoh</span>
                          <span>Panduan</span>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </div>
              </section>
            )}

            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              {rest.length > 0 && (
                <section aria-labelledby="tulisan-lain" className="py-16 lg:py-24">
                  <div className="grid gap-6 border-b border-skin-line pb-8 md:grid-cols-12 md:items-end md:gap-8">
                    <div className="md:col-span-7">
                      <p className="font-display text-lg italic text-skin-body">Indeks bacaan</p>
                      <h2
                        id="tulisan-lain"
                        className="mt-2 font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.01em] text-skin-olive"
                      >
                        Catatan lain.
                      </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-skin-body md:col-span-4 md:col-start-9 md:justify-self-end">
                      Bacaan pendek untuk melengkapi urutan harian dan kebiasaan setelahnya.
                    </p>
                  </div>

                  <ul className="mt-12 grid gap-x-6 gap-y-16 md:mt-16 md:grid-cols-12 md:gap-x-8">
                    {rest.map((article, index) => (
                      <li key={article.id} className={mosaic[index % mosaic.length]}>
                        <ArticleCard article={article} index={firstIndex + index} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <p className="mt-16 max-w-2xl border-t border-skin-line pt-5 pb-10 text-xs leading-relaxed text-skin-muted">
                Halaman ini bagian dari situs demo. Artikel, tanggal, dan gambar di atas adalah data
                contoh. Materi edukasi di sini bersifat umum dan bukan pengganti pemeriksaan dokter
                kulit.
              </p>
            </div>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
