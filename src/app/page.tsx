import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CopyCode from "@/components/copy-code";
import HeroSlider from "@/components/hero-slider";
import ProductCard from "@/components/product-card";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getBundles, getCatalog } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "NaturaSkin: Perawatan kulit harian untuk rutinitas pagi dan malam",
  description:
    "Katalog pembersih, serum, pelembap, dan tabir surya dengan daftar bahan tertulis lengkap.",
  openGraph: {
    title: "NaturaSkin: Perawatan kulit harian untuk rutinitas pagi dan malam",
    description:
      "Katalog pembersih, serum, pelembap, dan tabir surya dengan daftar bahan tertulis lengkap.",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/images/stock/slide-01.jpg", width: 1600, height: 1066 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NaturaSkin: Perawatan kulit harian untuk rutinitas pagi dan malam",
    description:
      "Katalog pembersih, serum, pelembap, dan tabir surya dengan daftar bahan tertulis lengkap.",
    images: ["/images/stock/slide-01.jpg"],
  },
};

// ponytail: katalog dibaca langsung dari database; route diblokir sebentar alih-alih streaming.
export const instant = false;

const CATEGORY_PHOTOS: Record<string, { src: string; alt: string }> = {
  Pembersih: {
    src: "/images/stock/cat-cleanser.jpg",
    alt: "Botol pembersih wajah gel NaturaSkin",
  },
  Serum: {
    src: "/images/stock/cat-serum.jpg",
    alt: "Botol serum pipet NaturaSkin",
  },
  Pelembap: {
    src: "/images/stock/cat-moisturizer.jpg",
    alt: "Jar pelembap NaturaSkin dengan tutup kayu",
  },
  "Tabir Surya": {
    src: "/images/stock/cat-suncare.jpg",
    alt: "Tube tabir surya SPF 50 NaturaSkin",
  },
};

const GUIDE_LINKS = [
  {
    title: "Komposisi dan nomor izin",
    detail: "Daftar bahan lengkap dan nomor izin tercantum di setiap halaman produk.",
    href: "/produk",
    action: "Cek katalog",
  },
  {
    title: "Panduan urutan pakai",
    detail: "Langkah pagi dan malam disusun berdasarkan tekstur paling ringan.",
    href: "/panduan",
    action: "Baca panduan",
  },
  {
    title: "Konsultasi kecocokan bahan",
    detail: "Pilih keluhan kulit untuk melihat rekomendasi produk yang relevan.",
    href: "/konsultasi",
    action: "Isi konsultasi",
  },
  {
    title: "Pertanyaan stok dan pesanan",
    detail: "Kirim pertanyaan langsung lewat formulir kontak atau WhatsApp.",
    href: "/kontak",
    action: "Kirim pesan",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

export default async function Home() {
  const [{ categories, products, testimonials, media, failed }, { bundles }] =
    await Promise.all([getCatalog(), getBundles()]);
  const featuredBundle = bundles.find((bundle) => bundle.kind === "STARTER_KIT") ?? bundles[0];

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <HeroSlider />

        {categories.length > 0 && (
          <section
            aria-labelledby="kategori-heading"
            className="border-b border-skin-line bg-skin-shell px-4 py-14 sm:px-6 lg:py-20"
          >
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                    Kategori
                  </p>
                  <h2
                    id="kategori-heading"
                    className="mt-2 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Pilih sesuai langkah rutinitas
                  </h2>
                </div>
                <Link
                  href="/produk"
                  className={`inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.16em] text-skin-olive underline-offset-4 hover:underline ${focusRing}`}
                >
                  Semua kategori
                </Link>
              </div>

              <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {categories.slice(0, 4).map((category) => {
                  const stock = CATEGORY_PHOTOS[category.name];
                  const imageSrc = stock?.src ?? category.imageUrl;
                  const imageAlt = stock?.alt ?? `Kategori ${category.name}`;

                  return (
                    <li key={category.id}>
                      <Link
                        href={`/produk?kategori=${encodeURIComponent(category.name)}`}
                        className={`group block rounded-xl ${focusRing}`}
                      >
                        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-skin-sand">
                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={imageAlt}
                              fill
                              sizes="(min-width: 1024px) 25vw, 50vw"
                              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="size-full bg-skin-mist" />
                          )}
                        </div>
                        <p className="mt-3 font-display text-xl text-skin-ink transition-colors group-hover:text-skin-olive">
                          {category.name}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        <section id="produk" aria-labelledby="produk-heading" className="px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                  Katalog
                </p>
                <h2
                  id="produk-heading"
                  className="mt-2 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                >
                  Produk unggulan
                </h2>
                {!failed && products.length > 0 && (
                  <p className="mt-2 text-sm text-skin-body">
                    Menampilkan {products.length} produk terdaftar dengan status stok terkini.
                  </p>
                )}
              </div>
              <Link
                href="/produk"
                className={`inline-flex min-h-11 items-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-olive hover:text-skin-cream ${focusRing}`}
              >
                Lihat semua produk
              </Link>
            </div>

            {failed ? (
              <div className="mt-8 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center">
                <p className="font-display text-2xl text-skin-olive">Katalog belum bisa dimuat.</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                  Basis data demo tidak merespons saat ini. Muat ulang halaman atau buka halaman
                  katalog untuk mencoba lagi.
                </p>
                <Link
                  href="/produk"
                  className={`mt-6 inline-flex h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focusRing}`}
                >
                  Buka katalog
                </Link>
              </div>
            ) : products.length === 0 ? (
              <div className="mt-8 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center">
                <p className="font-display text-2xl text-skin-olive">Katalog demo masih kosong.</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                  Jalankan <code className="rounded bg-skin-sand px-1.5 py-0.5 font-mono text-xs">npm run db:seed</code>{" "}
                  untuk mengisi data contoh, lalu muat ulang halaman ini.
                </p>
              </div>
            ) : (
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                {products.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section
          id="paket-hemat"
          aria-labelledby="paket-heading"
          className="bg-skin-olive-deep px-4 py-16 text-skin-cream sm:px-6 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-cream/80">
                  Paket &amp; promo contoh
                </p>
                <h2
                  id="paket-heading"
                  className="mt-3 font-display text-3xl leading-[1.05] text-skin-cream sm:text-4xl lg:text-5xl"
                >
                  Rutinitas lengkap,
                  <br className="hidden sm:block" /> satu harga paket.
                </h2>
              </div>

              <div className="max-w-sm">
                <p className="text-sm leading-relaxed text-skin-cream/85">
                  Pembersih, serum, dan pelembap disusun jadi satu paket. Salin kode promo, lalu
                  sebutkan saat bertanya stok lewat kontak.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/paket"
                    className="inline-flex h-11 items-center rounded-full bg-skin-cream px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive-deep transition-colors hover:bg-skin-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream"
                  >
                    Lihat paket
                  </Link>
                  <Link
                    href="/kontak"
                    className="inline-flex h-11 items-center rounded-full border border-skin-cream/40 px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream"
                  >
                    Tanya stok
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
              <div className="grid overflow-hidden rounded-3xl bg-skin-cream text-skin-ink shadow-2xl shadow-skin-olive-deep/30 sm:grid-cols-[1fr_auto]">
                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <CopyCode code="NATURA15" />
                    {featuredBundle && (
                      <div className="sm:border-l sm:border-skin-line sm:pl-6 sm:text-right">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-skin-muted">
                          Contoh paket
                        </p>
                        <p className="mt-1 font-display text-xl leading-snug text-skin-olive">
                          {featuredBundle.name}
                        </p>
                        <p className="mt-1 text-xs tabular-nums text-skin-body">
                          {featuredBundle.products.length} produk ·{" "}
                          {formatRupiah(featuredBundle.price)}
                        </p>
                        {featuredBundle.savings > 0 && (
                          <p className="mt-0.5 text-xs text-skin-olive">
                            Hemat {formatRupiah(featuredBundle.savings)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="mt-5 max-w-sm border-t border-skin-line pt-4 text-xs leading-relaxed text-skin-body">
                    Berlaku untuk paket pilihan selama stok tersedia. Situs demo ini belum
                    memproses pembayaran langsung.
                  </p>
                </div>

                <div className="relative flex flex-row items-center justify-center gap-3 border-t border-dashed border-skin-olive/25 bg-skin-sage px-8 py-6 sm:w-44 sm:flex-col sm:gap-1 sm:border-t-0 sm:border-l">
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 -left-3 size-6 rounded-full bg-skin-olive-deep"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 -right-3 size-6 rounded-full bg-skin-olive-deep sm:top-auto sm:right-auto sm:-bottom-3 sm:-left-3"
                  />
                  <span className="font-display text-5xl leading-none text-skin-olive sm:text-6xl">
                    15%
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-skin-body">
                    potongan
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-3xl bg-skin-olive-deep">
                {[
                  { src: "/images/stock/cat-cleanser.jpg", alt: "Botol pembersih wajah NaturaSkin" },
                  { src: "/images/stock/cat-serum.jpg", alt: "Botol serum pipet NaturaSkin" },
                  { src: "/images/stock/cat-moisturizer.jpg", alt: "Jar pelembap NaturaSkin" },
                ].map((image) => (
                  <div key={image.src} className="relative aspect-[3/4] lg:aspect-auto">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 11vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="panduan" aria-labelledby="panduan-heading" className="bg-skin-sand px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                Transparansi informasi
              </p>
              <h2
                id="panduan-heading"
                className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
              >
                Panduan dan konsultasi ditulis terbuka.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-skin-body">
                Setiap produk menyertakan daftar bahan, urutan pemakaian, dan opsi konsultasi
                keluhan kulit agar Anda bisa memilih sesuai kebutuhan.
              </p>

              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl bg-skin-mist">
                <Image
                  src="/images/stock/lifestyle-marble.jpg"
                  alt="Susunan botol perawatan kulit NaturaSkin di atas meja marmer terang"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <ul className="divide-y divide-skin-line border-y border-skin-line bg-skin-shell/60 px-6 rounded-2xl">
              {GUIDE_LINKS.map((item) => (
                <li
                  key={item.href}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="max-w-md">
                    <h3 className="font-display text-2xl text-skin-ink">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-skin-body">{item.detail}</p>
                  </div>
                  <Link
                    href={item.href}
                    className={`inline-flex min-h-11 shrink-0 items-center text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive underline-offset-4 hover:underline ${focusRing}`}
                  >
                    {item.action}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {(testimonials.length > 0 || media.length > 0) && (
          <section
            aria-labelledby="ulasan-heading"
            className="border-t border-skin-line bg-skin-shell px-4 py-14 sm:px-6 lg:py-20"
          >
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                    Data contoh tersimpan
                  </p>
                  <h2
                    id="ulasan-heading"
                    className="mt-2 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Ulasan &amp; liputan media
                  </h2>
                </div>
                <Link
                  href="/testimoni"
                  className={`inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.16em] text-skin-olive underline-offset-4 hover:underline ${focusRing}`}
                >
                  Lihat semua ulasan
                </Link>
              </div>

              {testimonials.length > 0 && (
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                  {testimonials.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-skin-line bg-skin-cream p-6"
                    >
                      <p className="text-sm leading-relaxed text-skin-ink">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-5 border-t border-skin-line pt-4">
                        <p className="font-display text-lg text-skin-olive">{item.name}</p>
                        {item.detail && (
                          <p className="text-xs text-skin-muted">{item.detail}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {media.length > 0 && (
                <div className="mt-10 border-t border-skin-line pt-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-skin-muted">
                    Catatan liputan demo
                  </p>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {media.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl border border-skin-line bg-skin-sand/60 px-5 py-4"
                      >
                        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-olive">
                          {item.outlet}
                          {item.year ? ` · ${item.year}` : ""}
                        </p>
                        <p className="mt-1.5 text-sm text-skin-ink">{item.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
