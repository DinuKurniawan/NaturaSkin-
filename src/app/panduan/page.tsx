import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/article-card";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getArticleList } from "@/lib/articles";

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

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

export default async function PanduanPage() {
  const { articles, failed } = await getArticleList();
  const featured = articles.find((article) => article.kind === "PANDUAN");
  const rest = articles.filter((article) => article.slug !== featured?.slug);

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
                Panduan
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrow}>Skin guide</p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                Panduan perawatan kulit.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body">
                Urutan pemakaian, cara membaca komposisi, dan kebiasaan sederhana yang bisa
                diikuti. Tulisan di sini adalah materi contoh, bukan pengganti konsultasi
                tenaga kesehatan.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-skin-olive/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive">
              Data contoh
            </span>
          </div>

          {failed ? (
            <section
              aria-labelledby="panduan-gagal"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="panduan-gagal" className="font-display text-3xl text-skin-olive">
                Panduan belum bisa dimuat.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Database tidak merespons. Muat ulang halaman ini atau kembali ke katalog.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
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
            </section>
          ) : articles.length === 0 ? (
            <section
              aria-labelledby="panduan-kosong"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="panduan-kosong" className="font-display text-3xl text-skin-olive">
                Belum ada tulisan.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Panduan dan artikel akan tampil di sini setelah diterbitkan lewat dashboard.
              </p>
            </section>
          ) : (
            <>
              {featured && (
                <section aria-labelledby="panduan-utama" className="mt-14">
                  <h2 id="panduan-utama" className="sr-only">
                    Panduan utama
                  </h2>
                  <ArticleCard article={featured} featured />
                </section>
              )}

              {rest.length > 0 && (
                <section aria-labelledby="tulisan-lain" className="mt-16">
                  <p className={eyebrow}>Panduan dan bacaan</p>
                  <h2
                    id="tulisan-lain"
                    className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Tulisan lainnya.
                  </h2>
                  <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((article) => (
                      <li key={article.id}>
                        <ArticleCard article={article} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}

          <p className="mt-16 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Artikel, tanggal, dan gambar di atas adalah data
            contoh. Materi edukasi di sini bersifat umum dan bukan pengganti pemeriksaan dokter
            kulit.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
