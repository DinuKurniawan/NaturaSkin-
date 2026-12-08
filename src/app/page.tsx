import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CopyCode from "@/components/copy-code";
import HeroSlider from "@/components/hero-slider";
import ProductCard from "@/components/product-card";
import PromoPopup from "@/components/promo-popup";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "NaturaSkin — Perawatan kulit harian",
  description:
    "Halaman demo NaturaSkin: katalog contoh pembersih, serum, pelembap, dan tabir surya, plus ulasan dan liputan media contoh.",
};

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

const demoTag =
  "inline-flex items-center rounded-full border border-skin-olive/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive";

const features = [
  {
    title: "Komposisi terbuka",
    body: "Bahan dan urutan pemakaian tercantum di setiap halaman produk.",
    path: "M12 21c0-7 4-11 9-13-1 8-4 12-9 13Zm0 0C12 14 8 10 3 8c1 8 4 12 9 13Z",
  },
  {
    title: "Cara pakai jelas",
    body: "Langkah pemakaian ditulis per produk, bukan disamaratakan.",
    path: "M4 5h9a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3V5Zm12 3a3 3 0 0 1 3-3h1v14h-1a3 3 0 0 0-3 3",
  },
  {
    title: "Bisa ditanya",
    body: "Pertanyaan soal bahan atau ukuran bisa dikirim lewat formulir kontak.",
    path: "M3 6h18v12H3V6Zm0 1 9 7 9-7",
  },
  {
    title: "Situs demo",
    body: "Harga, ulasan, dan media di halaman ini adalah data contoh.",
    path: "M12 8v5m0 3.5v.5M12 3l9 16H3l9-16Z",
  },
];

// ponytail: katalog dibaca langsung dari database; route diblokir sebentar alih-alih streaming.
export const instant = false;

export default async function Home() {
  const { categories, products, testimonials, media } = await getCatalog();

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <PromoPopup />

      <main className="flex-1">
        <HeroSlider />

        <section aria-label="Yang kami sediakan" className="border-b border-skin-line bg-skin-shell">
          <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-9 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-3">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="mt-0.5 size-6 shrink-0 text-skin-olive"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={feature.path} />
                </svg>
                <div>
                  <p className="text-[12px] font-medium tracking-wide text-skin-ink">
                    {feature.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-skin-body">{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {categories.length > 0 && (
          <section id="kategori" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <p className={eyebrow}>Empat kategori</p>
                <h2 className="mt-3 font-display text-3xl text-skin-olive sm:text-4xl">
                  Belanja per kategori
                </h2>
              </div>

              <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                {categories.slice(0, 4).map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/produk?kategori=${encodeURIComponent(category.name)}`}
                      className="group block overflow-hidden rounded-xl border border-skin-line bg-skin-shell transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-skin-sand">
                        {category.imageUrl && (
                          <Image
                            src={category.imageUrl}
                            alt={`Kategori ${category.name}, foto contoh`}
                            fill
                            sizes="(min-width: 1024px) 25vw, 50vw"
                            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                          />
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-skin-line px-4 py-3.5">
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-skin-ink">
                          {category.name}
                        </span>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="size-4 text-skin-body transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="produk" className="scroll-mt-24 border-t border-skin-line bg-skin-cream px-4 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={eyebrow}>Katalog</p>
                <h2 className="mt-3 font-display text-3xl text-skin-olive sm:text-4xl">
                  Produk terlaris
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/produk"
                  className="text-[11px] font-medium uppercase tracking-[0.12em] text-skin-olive underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  Lihat semua produk
                </Link>
                <span className={demoTag}>Data contoh</span>
                <span className="text-xs text-skin-muted">{products.length} produk</span>
              </div>
            </div>

            {products.length === 0 ? (
              <p className="mt-10 max-w-prose text-sm leading-relaxed text-skin-body">
                Katalog demo belum diisi. Jalankan <code className="font-mono">npm run db:seed</code>{" "}
                lalu muat ulang halaman ini.
              </p>
            ) : (
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                {products.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="promo" className="scroll-mt-24 bg-skin-mist px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className={eyebrow}>Pesanan pertama</p>
              <h2 className="mt-3 max-w-[22ch] font-display text-3xl leading-tight text-skin-olive sm:text-4xl">
                Diskon 15% dengan kode di bawah.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-skin-body">
                Salin kodenya, lalu sebutkan saat menghubungi kami. Ini promo contoh: situs demo
                ini belum memproses transaksi.
              </p>
              <div className="mt-6">
                <CopyCode code="NATURA15" />
              </div>
              <Link
                href="/kontak"
                className="mt-7 inline-flex h-12 items-center rounded-full bg-skin-olive px-7 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
              >
                Tanya stok
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] rounded-tr-[5rem] bg-skin-sage">
              <Image
                src="/images/stock/promo-wide.jpg"
                alt="Empat botol kaca amber di atas nampan kayu dengan kain linen"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section id="testimoni" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className={eyebrow}>Testimoni</p>
                  <h2 className="mt-3 font-display text-3xl text-skin-olive sm:text-4xl">
                    Kata mereka
                  </h2>
                </div>
                <span className={demoTag}>Ulasan contoh</span>
              </div>

              <ul className="mt-10 grid gap-5 md:grid-cols-3">
                {testimonials.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col rounded-xl border border-skin-line bg-skin-shell p-6"
                  >
                    <div
                      className="flex gap-0.5 text-skin-olive"
                      role="img"
                      aria-label={`Nilai ${item.rating ?? 0} dari 5`}
                    >
                      {Array.from({ length: 5 }, (_, i) => (
                        <svg
                          key={i}
                          viewBox="0 0 20 20"
                          className={`size-3.5 ${i < (item.rating ?? 0) ? "opacity-100" : "opacity-20"}`}
                          fill="currentColor"
                        >
                          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5Z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 font-display text-xl leading-snug text-skin-ink italic">
                      “{item.quote}”
                    </blockquote>
                    <div className="mt-5 border-t border-skin-line pt-4">
                      <p className="text-sm font-medium text-skin-ink">{item.name}</p>
                      {item.detail && <p className="mt-0.5 text-xs text-skin-muted">{item.detail}</p>}
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-skin-muted">
                Semua ulasan di bagian ini ditulis sebagai contoh untuk situs demo, bukan dari
                pelanggan sungguhan.
              </p>
            </div>
          </section>
        )}

        {media.length > 0 && (
          <section
            id="media"
            className="scroll-mt-24 border-y border-skin-line bg-skin-shell px-4 py-16 sm:px-6 lg:py-20"
          >
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className={eyebrow}>Media</p>
                  <h2 className="mt-3 font-display text-3xl text-skin-olive sm:text-4xl">
                    Diliput &amp; dihargai
                  </h2>
                </div>
                <span className={demoTag}>Media contoh</span>
              </div>

              <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
                {media.map((item) => (
                  <li key={item.id} className="border-t border-skin-olive/25 pt-4">
                    <p className="font-display text-lg leading-tight tracking-[0.12em] text-skin-olive uppercase">
                      {item.outlet}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-skin-body">{item.title}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                      {item.kind === "AWARD" ? "Penghargaan" : "Liputan"}
                      {item.year ? ` · ${item.year}` : ""}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-xs leading-relaxed text-skin-muted">
                Nama media dan penghargaan di atas fiktif. Bagian ini menunjukkan tata letak baris
                media, bukan klaim liputan nyata.
              </p>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
