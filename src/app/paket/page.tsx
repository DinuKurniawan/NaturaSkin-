import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  getBundles,
  type PublicBundle,
  type PublicBundleProduct,
} from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Paket hemat dan starter kit · NaturaSkin",
  description:
    "Paket contoh NaturaSkin yang menyusun produk sesuai urutan pakai, lengkap dengan harga satuan, harga paket, dan selisihnya.",
};

// ponytail: halaman membaca database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const focusCream =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-cream";

// Ukuran asli foto contoh. Dipakai agar gambar tampil utuh dengan rasio aslinya.
const STOCK_PHOTO_SIZE: Record<string, { width: number; height: number }> = {
  "/images/stock/cat-cleanser.jpg": { width: 1200, height: 800 },
  "/images/stock/cat-moisturizer.jpg": { width: 1200, height: 901 },
  "/images/stock/cat-serum.jpg": { width: 1200, height: 901 },
  "/images/stock/cat-suncare.jpg": { width: 1200, height: 901 },
  "/images/stock/lifestyle-marble.jpg": { width: 1200, height: 1800 },
  "/images/stock/promo-wide.jpg": { width: 1600, height: 1067 },
  "/images/stock/slide-01.jpg": { width: 1200, height: 1800 },
  "/images/stock/slide-02.jpg": { width: 1200, height: 1598 },
  "/images/stock/slide-03.jpg": { width: 1200, height: 1598 },
};

const kindLabel = (kind: PublicBundle["kind"]) =>
  kind === "STARTER_KIT" ? "Starter kit" : "Paket hemat";

function ProductPhoto({
  product,
  lead = false,
}: {
  product: PublicBundleProduct;
  lead?: boolean;
}) {
  const size = product.imageUrl ? STOCK_PHOTO_SIZE[product.imageUrl] : undefined;

  return (
    <figure className={lead ? "col-span-2" : undefined}>
      <div className="border border-skin-line bg-skin-sand p-1.5 sm:p-2">
        {product.imageUrl ? (
          size ? (
            <Image
              src={product.imageUrl}
              alt={`Foto contoh ${product.name}`}
              width={size.width}
              height={size.height}
              sizes={
                lead
                  ? "(min-width: 1024px) 30rem, 92vw"
                  : "(min-width: 1024px) 15rem, 46vw"
              }
              className="h-auto w-full"
            />
          ) : (
            <div className="relative aspect-[4/3] bg-skin-sand">
              <Image
                src={product.imageUrl}
                alt={`Foto contoh ${product.name}`}
                fill
                sizes="(min-width: 1024px) 15rem, 46vw"
                className="object-contain"
              />
            </div>
          )
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center bg-skin-sand px-3 text-center text-xs text-skin-muted">
            Foto belum tersedia
          </div>
        )}
      </div>
      {lead && (
        <figcaption className="mt-2 font-display text-sm italic leading-snug text-skin-body">
          {product.name}
          {product.stock === "SOLD_OUT" && (
            <span className="ml-2 font-sans text-[11px] not-italic text-skin-danger">
              Stok habis
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function BundleSpread({ bundle, index }: { bundle: PublicBundle; index: number }) {
  const flip = index % 2 === 1;
  const savingsPercent =
    bundle.savings > 0 && bundle.total > 0
      ? Math.round((bundle.savings / bundle.total) * 100)
      : 0;

  return (
    <article
      id={`paket-${bundle.id}`}
      aria-labelledby={`paket-${bundle.id}-judul`}
      className="scroll-mt-28 py-14 lg:py-24"
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
        <div
          className={
            flip
              ? "md:order-2 md:col-span-5 md:col-start-8 lg:order-2 lg:col-span-5 lg:col-start-8"
              : "md:col-span-5"
          }
        >
          <div className="mx-auto w-full max-w-lg md:mx-0 md:max-w-none">
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
              {bundle.products.map((product, productIndex) => (
                <ProductPhoto
                  key={product.id}
                  product={product}
                  lead={productIndex === 0 || bundle.products.length === 2}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          className={
            flip
              ? "md:order-1 md:col-span-7 md:col-start-1 lg:order-1 lg:col-span-6 lg:col-start-1"
              : "md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7"
          }
        >
          <p className="font-display text-lg italic text-skin-body">
            {kindLabel(bundle.kind)}, {bundle.products.length} produk
          </p>
          <h2
            id={`paket-${bundle.id}-judul`}
            className="mt-2 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.01em] text-skin-olive"
          >
            {bundle.name}
          </h2>
          {bundle.description && (
            <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-skin-body">
              {bundle.description}
            </p>
          )}

          <ul
            aria-label={`Isi ${bundle.name}`}
            className="mt-9 border-t border-skin-line"
          >
            {bundle.products.map((product) => (
              <li key={product.id} className="border-b border-skin-line">
                <Link
                  href={`/produk/${product.id}`}
                  className={`group flex min-h-12 items-center gap-3 py-3 ${focus}`}
                >
                  <span className="font-display text-xl leading-tight text-skin-ink transition-colors group-hover:text-skin-olive">
                    {product.name}
                    {product.stock === "SOLD_OUT" && (
                      <span className="ml-2 inline-block align-[0.15em] font-sans text-[10px] font-medium text-skin-danger">
                        Stok habis
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="min-w-4 flex-1 self-center border-b border-dotted border-skin-muted/40"
                  />
                  <span className="shrink-0 text-sm tabular-nums text-skin-body">
                    {formatRupiah(product.price)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-t border-skin-line pt-5">
            <div className="text-sm leading-relaxed text-skin-body">
              <p>
                Total satuan{" "}
                <span className="ml-1 tabular-nums line-through decoration-skin-muted/70">
                  {formatRupiah(bundle.total)}
                </span>
              </p>
              {bundle.savings > 0 && (
                <p className="mt-1 text-skin-olive">
                  Selisih {formatRupiah(bundle.savings)}
                  {savingsPercent > 0 ? ` (${savingsPercent}%)` : ""}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="font-display text-base italic text-skin-body">
                Harga paket
              </p>
              <p className="mt-0.5 font-display text-4xl leading-none text-skin-olive sm:text-5xl">
                {formatRupiah(bundle.price)}
              </p>
            </div>
          </div>

          <Link
            href="/kontak"
            aria-label={`Tanya paket ${bundle.name}`}
            className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-skin-olive px-7 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
          >
            Tanya paket ini
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function PaketPage() {
  const { bundles, failed } = await getBundles();
  const lowestPrice = bundles.length
    ? Math.min(...bundles.map((bundle) => bundle.price))
    : 0;
  const largestSaving = bundles.length
    ? Math.max(...bundles.map((bundle) => bundle.savings))
    : 0;

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 sm:px-6">
          <div className="mx-auto max-w-7xl pt-6 pb-14 lg:pb-20">
            <nav aria-label="Remah roti" className="text-xs text-skin-muted">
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

            <div className="skin-fade mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-start md:gap-10 lg:gap-16">
              <div className="md:col-span-7">
                <h1 className="font-display text-[clamp(3rem,7.2vw,6.25rem)] font-medium leading-[0.92] tracking-[-0.02em] text-skin-olive">
                  Paket lengkap,
                  <br className="hidden sm:block" /> angka terbuka.
                </h1>
                <p className="mt-7 max-w-[56ch] text-[15px] leading-7 text-pretty text-skin-body">
                  Setiap paket contoh di halaman ini menyusun beberapa produk jadi
                  satu urutan pakai. Harga satuan dan harga paket ditulis
                  berdampingan, jadi selisihnya bisa Anda periksa sendiri.
                </p>
                {bundles.length > 0 && (
                  <p className="mt-6 max-w-md border-t border-skin-line pt-4 text-xs leading-relaxed text-skin-muted">
                    Mulai {formatRupiah(lowestPrice)}. Selisih terbesar antara
                    total satuan dan harga paket adalah{" "}
                    {formatRupiah(largestSaving)}.
                  </p>
                )}
              </div>

              <figure className="md:col-span-5 md:col-start-8 md:mt-10 lg:col-span-4 lg:col-start-9 lg:mt-24">
                <div className="border border-skin-line bg-skin-sand p-2 sm:p-3">
                  <Image
                    src="/images/stock/slide-02.jpg"
                    alt="Botol serum contoh dengan pipet di atas kain dan bunga kering"
                    width={1200}
                    height={1598}
                    preload
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 text-xs text-skin-body">
                  <span className="max-w-xs font-display text-sm italic leading-snug">
                    Serum Hidrasi, satu dari tiga produk di Starter Kit Pemula.
                  </span>
                  <span className="shrink-0 pt-1 font-display text-sm italic text-skin-muted">
                    Foto contoh
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {bundles.length === 0 ? (
          <section
            aria-labelledby="paket-status"
            className="bg-skin-olive px-4 py-16 text-skin-cream sm:px-6 lg:py-24"
          >
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-lg italic text-skin-cream/70">
                {failed ? "Koneksi katalog" : "Katalog"}
              </p>
              <h2
                id="paket-status"
                className="mt-3 font-display text-4xl leading-tight text-skin-cream sm:text-5xl"
              >
                {failed ? "Paket belum bisa dimuat." : "Belum ada paket."}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-skin-cream/80">
                {failed
                  ? "Katalog tidak merespons. Muat ulang halaman ini atau lihat produk satu per satu."
                  : "Paket bundling akan tampil di sini setelah ditambahkan lewat dashboard."}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href={failed ? "/paket" : "/produk"}
                  className={`inline-flex min-h-11 items-center rounded-full bg-skin-cream px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive-deep transition-colors hover:bg-skin-sage ${focusCream}`}
                >
                  {failed ? "Muat ulang" : "Lihat katalog produk"}
                </Link>
                {failed && (
                  <Link
                    href="/produk"
                    className={`inline-flex min-h-11 items-center rounded-full border border-skin-cream/40 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-cream/10 ${focusCream}`}
                  >
                    Lihat produk
                  </Link>
                )}
              </div>
            </div>
          </section>
        ) : (
          <>
            <section
              aria-labelledby="daftar-paket"
              className="bg-skin-olive px-4 py-14 text-skin-cream sm:px-6 lg:py-20"
            >
              <div className="mx-auto max-w-7xl">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                  <h2
                    id="daftar-paket"
                    className="font-display text-4xl leading-none text-skin-cream sm:text-5xl lg:col-span-7"
                  >
                    Daftar paket.
                  </h2>
                  <p className="max-w-sm text-sm leading-relaxed text-skin-cream/75 lg:col-span-4 lg:col-start-9">
                    Setiap paket di bawah ini membuka isi, harga satuan, dan
                    selisih harganya.
                  </p>
                </div>

                <ol className="mt-10 border-t border-skin-cream/20">
                  {bundles.map((bundle, index) => (
                    <li
                      key={bundle.id}
                      className="border-b border-skin-cream/20"
                    >
                      <Link
                        href={`#paket-${bundle.id}`}
                        className={`group flex items-center gap-4 py-5 ${focusCream}`}
                      >
                        <span className="w-7 shrink-0 font-display text-sm italic text-skin-cream/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-2xl leading-tight text-skin-cream transition-colors group-hover:text-skin-sage sm:text-3xl">
                            {bundle.name}
                          </span>
                          <span className="mt-1 block text-xs text-skin-cream/70">
                            {kindLabel(bundle.kind)}, {bundle.products.length}{" "}
                            produk
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-2 hidden flex-1 self-center border-b border-dotted border-skin-cream/25 sm:block"
                        />
                        <span className="ml-auto shrink-0 text-right">
                          <span className="block text-sm tabular-nums text-skin-cream">
                            {formatRupiah(bundle.price)}
                          </span>
                          {bundle.savings > 0 && (
                            <span className="mt-0.5 block text-[11px] text-skin-sage">
                              Hemat {formatRupiah(bundle.savings)}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section
              aria-label="Isi paket"
              className="px-4 sm:px-6"
            >
              <div className="mx-auto max-w-7xl divide-y divide-skin-line">
                {bundles.map((bundle, index) => (
                  <BundleSpread
                    key={bundle.id}
                    bundle={bundle}
                    index={index}
                  />
                ))}
              </div>
            </section>

            <section className="bg-skin-sage px-4 py-14 sm:px-6 lg:py-20">
              <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <h2 className="font-display text-4xl leading-[1.02] text-skin-olive sm:text-5xl">
                    Belum yakin paket mana?
                  </h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-7 text-skin-body">
                    Ceritakan jenis kulit dan urutan yang sekarang dipakai lewat
                    halaman kontak. Kami bantu memilih isi paket atau menyusun
                    kombinasi lain dari produk yang tersedia.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/kontak"
                      className={`inline-flex min-h-12 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
                    >
                      Tanya lewat kontak
                    </Link>
                    <Link
                      href="/panduan"
                      className={`inline-flex min-h-12 items-center rounded-full border border-skin-olive/30 px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-olive/10 ${focus}`}
                    >
                      Baca panduan
                    </Link>
                  </div>
                  <p className="mt-5 max-w-xs text-xs leading-relaxed text-skin-body">
                    Semua paket di halaman ini adalah data contoh, bukan
                    penawaran aktif.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
