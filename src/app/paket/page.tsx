import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getBundles, type PublicBundle } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Paket hemat dan starter kit · NaturaSkin",
  description:
    "Daftar paket contoh NaturaSkin: kombinasi beberapa produk dengan satu harga paket.",
};

// ponytail: halaman membaca database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

function BundleCard({
  bundle,
  featured = false,
}: {
  bundle: PublicBundle;
  featured?: boolean;
}) {
  return (
    <article
      className={`overflow-hidden rounded-xl border border-skin-line bg-skin-shell ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <div
        className={`grid gap-px bg-skin-line ${
          bundle.products.length === 2 ? "grid-cols-2" : "grid-cols-3"
        } ${featured ? "lg:h-full" : ""}`}
      >
        {bundle.products.slice(0, 3).map((product) => (
          <div
            key={product.id}
            className={`relative bg-skin-sand ${
              featured ? "aspect-[4/5] lg:aspect-auto" : "aspect-[4/5]"
            }`}
          >
            {product.imageUrl && (
              <Image
                src={product.imageUrl}
                alt=""
                fill
                sizes={featured ? "(min-width: 1024px) 17vw, 33vw" : "(min-width: 1024px) 24vw, 33vw"}
                className="object-cover"
              />
            )}
          </div>
        ))}
      </div>

      <div className={featured ? "p-6 sm:p-8 lg:p-10" : "p-6 sm:p-8"}>
        <h3 className="font-display text-2xl leading-snug text-skin-olive sm:text-3xl">
          {bundle.name}
        </h3>
        {bundle.description && (
          <p className="mt-2 text-sm leading-relaxed text-skin-body">{bundle.description}</p>
        )}

        <ul
          aria-label={`Isi ${bundle.name}`}
          className="mt-5 divide-y divide-skin-line border-y border-skin-line"
        >
          {bundle.products.map((product) => (
            <li key={product.id} className="flex items-center justify-between gap-4">
              <Link
                href={`/produk/${product.id}`}
                className={`inline-flex min-h-11 items-center text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
              >
                {product.name}
              </Link>
              <span className="shrink-0 text-right text-xs tabular-nums text-skin-muted">
                {product.stock === "SOLD_OUT" && (
                  <span className="mr-2 text-skin-danger">Stok habis</span>
                )}
                {formatRupiah(product.price)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted">
            Harga paket
          </p>
          <p className="mt-1 font-display text-3xl text-skin-olive">
            {formatRupiah(bundle.price)}
          </p>
          {bundle.savings > 0 && (
            <p className="mt-1 text-xs text-skin-body">
              Hemat {formatRupiah(bundle.savings)} dari total satuan {formatRupiah(bundle.total)}.
            </p>
          )}
        </div>

        <Link
          href="/kontak"
          className={`mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
        >
          Tanya paket ini
        </Link>
      </div>
    </article>
  );
}

export default async function PaketPage() {
  const { bundles, failed } = await getBundles();
  const starter = bundles.filter((bundle) => bundle.kind === "STARTER_KIT");
  const hemat = bundles.filter((bundle) => bundle.kind === "HEMAT");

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
                Paket
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrow}>Bundling</p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                Paket hemat dan starter kit.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body">
                Kombinasi produk contoh dengan satu harga paket. Isi paket dan harga di bawah
                berasal dari data demo, bukan penawaran aktif.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-skin-olive/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive">
              Data contoh
            </span>
          </div>

          {failed ? (
            <section
              aria-labelledby="paket-gagal"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="paket-gagal" className="font-display text-3xl text-skin-olive">
                Paket belum bisa dimuat.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Katalog tidak merespons. Muat ulang halaman ini atau lihat produk satu per satu.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/paket"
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
          ) : bundles.length === 0 ? (
            <section
              aria-labelledby="paket-kosong"
              className="mt-12 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center"
            >
              <h2 id="paket-kosong" className="font-display text-3xl text-skin-olive">
                Belum ada paket.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Paket bundling akan tampil di sini setelah ditambahkan lewat dashboard.
              </p>
              <Link
                href="/produk"
                className={`mt-6 inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
              >
                Lihat katalog produk
              </Link>
            </section>
          ) : (
            <>
              {starter.length > 0 && (
                <section
                  aria-labelledby="starter-kit"
                  className="mt-14 border-t border-skin-line pt-12 lg:mt-20"
                >
                  <p className={eyebrow}>Mulai dari nol</p>
                  <h2
                    id="starter-kit"
                    className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Starter kit.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body">
                    Rangkaian produk untuk satu urutan pemakaian, dari membersihkan wajah sampai
                    melindungi kulit di pagi hari.
                  </p>

                  <div className="mt-10">
                    <BundleCard bundle={starter[0]} featured />
                  </div>

                  {starter.length > 1 && (
                    <ul className="mt-10 grid gap-6 md:grid-cols-2">
                      {starter.slice(1).map((bundle) => (
                        <li key={bundle.id}>
                          <BundleCard bundle={bundle} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {hemat.length > 0 && (
                <section aria-labelledby="paket-hemat" className="mt-16 lg:mt-24">
                  <p className={eyebrow}>Satu harga, beberapa produk</p>
                  <h2
                    id="paket-hemat"
                    className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Paket hemat.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body">
                    Beberapa produk yang biasa dipakai bersama, dengan harga paket di bawah total
                    harga satuannya.
                  </p>

                  <ul className="mt-10 grid gap-6 md:grid-cols-2">
                    {hemat.map((bundle) => (
                      <li key={bundle.id}>
                        <BundleCard bundle={bundle} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}

          <p className="mt-16 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Nama paket, isi, harga, dan tautan di atas adalah
            data contoh, bukan penawaran yang sedang berjalan.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
