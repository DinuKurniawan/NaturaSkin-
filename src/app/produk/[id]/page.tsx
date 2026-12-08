import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product-card";
import ProductGallery from "@/components/product-gallery";
import ProductViewTracker from "@/components/product-view-tracker";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import StoreButtons from "@/components/store-buttons";
import { getCatalog, getProductIds, getPublicProduct } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";
import { getSiteSettings } from "@/lib/settings";

type Params = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const ids = await getProductIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = await getPublicProduct(id);
  if (!product) return { title: "Produk tidak ditemukan · NaturaSkin" };

  return {
    title: `${product.name} · NaturaSkin`,
    description: product.description ?? `Halaman produk contoh ${product.name} di NaturaSkin.`,
  };
}

// ponytail: detail produk dibaca dari database; route diblokir sebentar alih-alih streaming.
export const instant = false;

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";
const sectionTitle = "mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";
const note = "text-xs leading-relaxed text-skin-muted";

export default async function ProdukPage({ params }: Params) {
  const { id } = await params;
  const [product, settings] = await Promise.all([getPublicProduct(id), getSiteSettings()]);
  if (!product) notFound();

  const { products } = await getCatalog();
  const others = products.filter((item) => item.id !== product.id).slice(0, 4);
  const ready = product.stock === "READY";

  const sources = [product.imageUrl, ...product.textureUrls].filter(
    (src, index, all): src is string => Boolean(src) && all.indexOf(src) === index,
  );
  const gallery = sources.map((src, index) => ({
    src,
    alt:
      index === 0
        ? `${product.name}, foto produk contoh`
        : `${product.name}, foto tekstur contoh ${index}`,
  }));

  const keyIngredients = product.ingredients
    .filter((item) => item.toLowerCase() !== "aqua")
    .slice(0, 3);
  const hasLegal = Boolean(product.bpomNumber || product.halalNumber);

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <ProductViewTracker productId={product.id} />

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
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline"
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/produk"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline"
                >
                  Produk
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-skin-body normal-case tracking-normal">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            {gallery.length > 0 ? (
              <ProductGallery images={gallery} />
            ) : (
              <div className="aspect-[4/5] rounded-xl bg-skin-mist" />
            )}

            <div>
              <p className={eyebrow}>{product.category}</p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-xl font-medium text-skin-ink">{formatRupiah(product.price)}</p>
                <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em]">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${ready ? "bg-skin-olive" : "bg-skin-danger"}`}
                  />
                  <span className={ready ? "text-skin-body" : "text-skin-danger"}>
                    {ready ? "Ready" : "Sold Out"}
                  </span>
                </p>
              </div>

              {product.concerns.length > 0 && (
                <ul aria-label="Skin concern" className="mt-4 flex flex-wrap gap-2">
                  {product.concerns.map((concern) => (
                    <li key={concern}>
                      <Link
                        href={`/produk?concern=${encodeURIComponent(concern)}`}
                        className={`inline-flex min-h-11 items-center rounded-full border border-skin-line px-4 text-[10px] font-medium uppercase tracking-[0.12em] text-skin-body transition-colors hover:border-skin-olive/40 hover:text-skin-ink ${focus}`}
                      >
                        {concern}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {product.description && (
                <p className="mt-6 max-w-prose text-sm leading-relaxed text-skin-body">
                  {product.description}
                </p>
              )}

              <div className="mt-8">
                <StoreButtons
                  productId={product.id}
                  productName={product.name}
                  whatsapp={settings.whatsapp}
                  storeLinks={product.storeLinks}
                />
              </div>

              {!ready && (
                <p className="mt-3 text-xs leading-relaxed text-skin-danger">
                  Stok habis di katalog contoh ini. Tanyakan ketersediaan lewat kontak.
                </p>
              )}

              <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-skin-line pt-6 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted">
                    Nomor BPOM
                  </dt>
                  <dd className="mt-1 font-mono text-skin-body">
                    {product.bpomNumber ?? "Belum dicatat"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted">
                    Nomor halal
                  </dt>
                  <dd className="mt-1 font-mono text-skin-body">
                    {product.halalNumber ?? "Belum dicatat"}
                  </dd>
                </div>
              </dl>
              <p className={`mt-2 ${note}`}>
                {hasLegal ? "Nomor contoh untuk situs demo, bukan izin terdaftar." : "Data contoh belum diisi di dashboard."}
              </p>
            </div>
          </div>

          <section aria-labelledby="bahan" className="mt-16 border-t border-skin-line pt-12 lg:mt-20">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <p className={eyebrow}>Bahan utama</p>
                <h2 id="bahan" className={sectionTitle}>
                  Tiga bahan pertama pada label.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-skin-body">
                  Urutan mengikuti label kemasan contoh. Bahan dengan porsi terbesar ditulis lebih
                  dulu.
                </p>
              </div>

              <div>
                {keyIngredients.length > 0 ? (
                  <ol className="border-y border-skin-line">
                    {keyIngredients.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-4 border-b border-skin-line py-4 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[11px] tabular-nums tracking-[0.14em] text-skin-muted"
                        >
                          0{index + 1}
                        </span>
                        <span className="font-display text-2xl leading-snug text-skin-ink sm:text-3xl">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm leading-relaxed text-skin-muted">
                    Komposisi belum dicatat untuk produk contoh ini.
                  </p>
                )}

                <div className="mt-8">
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
                    Komposisi lengkap
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-skin-body">
                    {product.ingredients.length > 0
                      ? product.ingredients.join(", ")
                      : "Belum dicatat untuk produk contoh ini."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="pakai" className="mt-16 lg:mt-20">
            <div className="rounded-xl bg-skin-sand px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
              <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
                <div>
                  <p className={eyebrow}>Cara pakai</p>
                  <h2 id="pakai" className={sectionTitle}>
                    Urutan pemakaian.
                  </h2>
                </div>
                <div>
                  <p className="text-base leading-relaxed text-skin-body">
                    {product.howToUse ?? "Belum dicatat untuk produk contoh ini."}
                  </p>
                  <p className={`mt-4 ${note}`}>
                    Panduan contoh untuk situs demo, bukan saran medis.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="ulasan"
            className="mt-16 border-t border-skin-line pt-12 lg:mt-20"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={eyebrow}>Ulasan</p>
                <h2 id="ulasan" className={sectionTitle}>
                  Ulasan produk.
                </h2>
              </div>
              <span className="inline-flex items-center rounded-full border border-skin-olive/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive">
                Data contoh
              </span>
            </div>

            {product.reviews.length > 0 ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {product.reviews.map((review) => (
                  <li
                    key={review.id}
                    className="rounded-xl border border-skin-line bg-skin-shell p-6 sm:p-8"
                  >
                    {review.rating !== null && (
                      <p
                        aria-label={`${review.rating} dari 5`}
                        className="text-sm tracking-[0.2em] text-skin-olive"
                      >
                        <span aria-hidden="true">
                          {"★".repeat(review.rating)}
                          {"☆".repeat(Math.max(0, 5 - review.rating))}
                        </span>
                      </p>
                    )}
                    <blockquote className="mt-3 text-sm leading-relaxed text-skin-body">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                    <p className="mt-4 text-sm font-medium text-skin-ink">{review.name}</p>
                    {review.detail && <p className={note}>{review.detail}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 rounded-xl border border-skin-line bg-skin-shell px-6 py-10 text-center">
                <p className="font-display text-2xl text-skin-olive">
                  Belum ada ulasan untuk produk ini.
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                  Ulasan baru akan tampil di sini setelah ditambahkan lewat dashboard.
                </p>
              </div>
            )}

            <p className={`mt-6 max-w-2xl ${note}`}>
              Nama dan isi ulasan adalah data contoh untuk situs demo, bukan ulasan pembeli nyata.
            </p>
          </section>

          <p className="mt-10 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Nama, harga, komposisi, nomor izin, ulasan, dan
            tautan toko di atas adalah data contoh, bukan produk yang dijual.
          </p>

          {others.length > 0 && (
            <section aria-labelledby="lainnya" className="mt-16 border-t border-skin-line pt-12">
              <h2 id="lainnya" className="font-display text-3xl text-skin-olive">
                Produk lain
              </h2>
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                {others.map((item) => (
                  <li key={item.id}>
                    <ProductCard product={item} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
