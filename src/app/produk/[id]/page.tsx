import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product-card";
import ProductViewTracker from "@/components/product-view-tracker";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getCatalog, getProductIds, getPublicProduct } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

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

export default async function ProdukPage({ params }: Params) {
  const { id } = await params;
  const product = await getPublicProduct(id);
  if (!product) notFound();

  const { products } = await getCatalog();
  const others = products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <ProductViewTracker productId={product.id} />

      <main className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Remah roti" className="text-[11px] uppercase tracking-[0.14em] text-skin-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-skin-olive hover:underline">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/produk"
                  className="underline-offset-4 hover:text-skin-olive hover:underline"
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-skin-sand">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={`${product.name}, foto contoh`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="size-full bg-skin-mist" />
              )}
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">
                {product.category}
              </p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-xl font-medium text-skin-ink">{formatRupiah(product.price)}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-skin-muted">
                {product.stock === "SOLD_OUT" ? "Sold Out" : "Ready"}
              </p>
              {product.concerns.length > 0 && (
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-skin-muted">
                  {product.concerns.join(" · ")}
                </p>
              )}

              {product.description && (
                <p className="mt-6 max-w-prose text-sm leading-relaxed text-skin-body">
                  {product.description}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/kontak"
                  className="inline-flex h-12 items-center rounded-full bg-skin-olive px-7 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  Tanya stok &amp; pemesanan
                </Link>
                <Link
                  href="/produk"
                  className="inline-flex h-12 items-center rounded-full border border-skin-olive/30 px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  Lihat produk lain
                </Link>
              </div>

              <dl className="mt-10 grid gap-8 border-t border-skin-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
                    Komposisi
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-skin-body">
                    {product.ingredients.length > 0 ? (
                      product.ingredients.join(", ")
                    ) : (
                      <span className="text-skin-muted">Belum dicatat untuk produk contoh ini.</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
                    Cara pakai
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-skin-body">
                    {product.howToUse ?? (
                      <span className="text-skin-muted">Belum dicatat untuk produk contoh ini.</span>
                    )}
                  </dd>
                </div>
              </dl>

              {(product.bpomNumber || product.halalNumber) && (
                <dl className="mt-8 grid gap-4 border-t border-skin-line pt-6 text-sm text-skin-body sm:grid-cols-2">
                  {product.bpomNumber && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-skin-muted">
                        Nomor BPOM
                      </dt>
                      <dd className="mt-1 font-mono">{product.bpomNumber}</dd>
                    </div>
                  )}
                  {product.halalNumber && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-skin-muted">
                        Nomor halal
                      </dt>
                      <dd className="mt-1 font-mono">{product.halalNumber}</dd>
                    </div>
                  )}
                </dl>
              )}

              <p className="mt-8 rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
                Halaman ini bagian dari situs demo. Nama, harga, komposisi, dan nomor izin di atas
                adalah data contoh, bukan produk yang dijual.
              </p>
            </div>
          </div>

          {others.length > 0 && (
            <section aria-labelledby="lainnya" className="mt-20 border-t border-skin-line pt-12">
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
