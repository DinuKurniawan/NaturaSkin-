// BACKUP: NaturaSkin /produk — "Indeks apoteker" version.
// Overwritten in the repo by a concurrent session on 2026-12-08 ~22:14.
// To restore: copy over src/app/produk/page.tsx (requires skin-* tokens in globals.css).
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { CATALOG_PAGE_SIZE, getCatalogPage, type CatalogProduct } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Semua produk · NaturaSkin",
  description:
    "Katalog contoh NaturaSkin: saring pembersih, serum, pelembap, dan tabir surya berdasarkan kategori, skin concern, dan rentang harga.",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive";

const PRICE_BUCKETS = [
  { value: "under-100", label: "Di bawah Rp100.000", min: undefined, max: 100_000 },
  { value: "100-150", label: "Rp100.000 – Rp150.000", min: 100_000, max: 150_000 },
  { value: "over-150", label: "Di atas Rp150.000", min: 150_000, max: undefined },
] as const;

type Query = {
  kategori?: string;
  concern?: string;
  harga?: string;
};

function catalogHref(query: Query, page?: number) {
  const params = new URLSearchParams();
  if (query.kategori) params.set("kategori", query.kategori);
  if (query.concern) params.set("concern", query.concern);
  if (query.harga) params.set("harga", query.harga);
  if (page && page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `/produk?${search}` : "/produk";
}

const filterRow = `${focusRing} group flex min-h-10 items-center gap-2.5 border-b border-skin-line/70 py-2 text-[13px] transition-colors`;

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`${filterRow} ${active ? "font-medium text-skin-olive" : "text-skin-body hover:text-skin-ink"}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full transition-colors ${
          active ? "bg-skin-olive" : "bg-skin-line group-hover:bg-skin-olive/50"
        }`}
      />
      {children}
    </Link>
  );
}

function FilterSection({
  label,
  allHref,
  options,
  selected,
  hrefFor,
}: {
  label: string;
  allHref: string;
  options: { value: string; label: string }[];
  selected?: string;
  hrefFor: (value: string) => string;
}) {
  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-skin-muted">{label}</p>
      <ul aria-label={`Filter ${label.toLowerCase()}`} className="mt-2">
        <li>
          <FilterLink href={allHref} active={!selected}>
            Semua
          </FilterLink>
        </li>
        {options.map((option) => (
          <li key={option.value}>
            <FilterLink href={hrefFor(option.value)} active={selected === option.value}>
              {option.label}
            </FilterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CatalogTile({ product }: { product: CatalogProduct }) {
  const ready = product.stock === "READY";

  return (
    <Link href={`/produk/${product.id}`} className={`group block ${focusRing}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-skin-sand">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 30vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]"
          />
        ) : (
          <div className="size-full bg-skin-mist" />
        )}
        <span className="absolute top-3 left-3 rounded-full bg-skin-cream/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="mt-3.5">
        <h2 className="font-display text-[22px] leading-[1.1] text-skin-ink transition-colors group-hover:text-skin-olive">
          {product.name}
        </h2>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-[13px] font-medium text-skin-body">{formatRupiah(product.price)}</p>
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em]">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${ready ? "bg-skin-olive" : "bg-skin-danger"}`}
            />
            <span className={ready ? "text-skin-muted" : "text-skin-danger"}>
              {ready ? "Ready" : "Habis"}
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}

function Pagination({
  page,
  pageCount,
  hrefFor,
}: {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
}) {
  if (pageCount <= 1) return null;

  const link = `inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.14em] ${focusRing}`;
  const idle = "text-skin-muted/60";

  return (
    <nav
      aria-label="Halaman katalog"
      className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-skin-line pt-6"
    >
      <p className="text-[10px] uppercase tracking-[0.16em] text-skin-muted">
        Halaman {page} dari {pageCount}
      </p>
      <div className="flex items-center gap-7">
        {page > 1 ? (
          <Link
            href={hrefFor(page - 1)}
            className={`${link} text-skin-olive underline-offset-4 hover:underline`}
          >
            Sebelumnya
          </Link>
        ) : (
          <span aria-disabled="true" className={`${link} ${idle}`}>
            Sebelumnya
          </span>
        )}
        {page < pageCount ? (
          <Link
            href={hrefFor(page + 1)}
            className={`${link} text-skin-olive underline-offset-4 hover:underline`}
          >
            Berikutnya
          </Link>
        ) : (
          <span aria-disabled="true" className={`${link} ${idle}`}>
            Berikutnya
          </span>
        )}
      </div>
    </nav>
  );
}

type SearchParams = Promise<{
  kategori?: string | string[];
  concern?: string | string[];
  harga?: string | string[];
  page?: string | string[];
}>;

function first(value: string | string[] | undefined) {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function pageNumber(value: string | undefined) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export default async function ProductCatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const category = first(params.kategori);
  const concern = first(params.concern);
  const price = first(params.harga);
  const requestedPage = pageNumber(first(params.page));

  const bucket = PRICE_BUCKETS.find((item) => item.value === price);
  const catalog = await getCatalogPage({
    category,
    concern,
    minPrice: bucket?.min,
    maxPrice: bucket?.max,
    page: requestedPage,
  });

  const query: Query = { kategori: category, concern, harga: price };
  const hasFilter = Boolean(category || concern || price);
  const firstItem = (catalog.page - 1) * CATALOG_PAGE_SIZE + 1;
  const lastItem = Math.min(catalog.page * CATALOG_PAGE_SIZE, catalog.total);
  const rangeLabel =
    catalog.total === 0
      ? `0 produk${hasFilter ? " cocok" : " contoh"}`
      : `Menampilkan ${firstItem}–${lastItem} dari ${catalog.total} produk${hasFilter ? " cocok" : ""}`;

  const activeFilters: { label: string; href: string }[] = [];
  if (category) {
    activeFilters.push({
      label: category,
      href: catalogHref({ ...query, kategori: undefined }),
    });
  }
  if (concern) {
    activeFilters.push({
      label: concern,
      href: catalogHref({ ...query, concern: undefined }),
    });
  }
  if (bucket) {
    activeFilters.push({
      label: bucket.label,
      href: catalogHref({ ...query, harga: undefined }),
    });
  }

  const filters = (
    <>
      <FilterSection
        label="Kategori"
        allHref={catalogHref({ ...query, kategori: undefined })}
        options={catalog.categories.map((name) => ({ value: name, label: name }))}
        selected={category}
        hrefFor={(value) => catalogHref({ ...query, kategori: value })}
      />
      <FilterSection
        label="Skin concern"
        allHref={catalogHref({ ...query, concern: undefined })}
        options={catalog.concerns.map((name) => ({ value: name, label: name }))}
        selected={concern}
        hrefFor={(value) => catalogHref({ ...query, concern: value })}
      />
      <FilterSection
        label="Harga"
        allHref={catalogHref({ ...query, harga: undefined })}
        options={PRICE_BUCKETS.map((item) => ({ value: item.value, label: item.label }))}
        selected={bucket?.value}
        hrefFor={(value) => catalogHref({ ...query, harga: value })}
      />
    </>
  );

  const clearLink = (
    <Link
      href="/produk"
      className={`inline-flex min-h-11 items-center text-[10px] font-medium uppercase tracking-[0.16em] text-skin-danger underline underline-offset-4 ${focusRing}`}
    >
      Hapus semua filter
    </Link>
  );

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section aria-labelledby="catalog-heading" className="border-b border-skin-line">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Remah roti"
              className="text-[10px] uppercase tracking-[0.16em] text-skin-muted"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline ${focusRing}`}
                  >
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-skin-body">
                  Produk
                </li>
              </ol>
            </nav>

            <div className="grid gap-9 pb-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end lg:gap-16 lg:pb-16 xl:grid-cols-[minmax(0,1fr)_420px]">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-skin-body">
                  Katalog
                </p>
                <h1
                  id="catalog-heading"
                  className="mt-3 font-display text-[clamp(3.75rem,9vw,7.5rem)] leading-[0.82] font-medium tracking-[-0.02em] text-skin-olive"
                >
                  Semua
                  <br />
                  <span className="italic">produk</span>
                </h1>
                <p className="mt-8 max-w-md text-sm leading-relaxed text-skin-body">
                  Pembersih, serum, pelembap, dan tabir surya. Stok serta daftar bahan ditulis
                  terbuka di setiap produk.
                </p>
              </div>

              <div className="relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-skin-sand sm:aspect-[16/9] lg:aspect-[5/4]">
                  <Image
                    src="/images/stock/promo-wide.jpg"
                    alt="Botol produk contoh di atas nampan kayu"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1280px) 420px, (min-width: 1024px) 360px, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-skin-cream/90 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-skin-body backdrop-blur-sm">
                    Foto contoh
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {catalog.failed ? (
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="border-y border-skin-line py-16 text-center">
              <p className="font-display text-3xl italic text-skin-olive">
                Katalog belum bisa dimuat.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Database demo tidak merespons. Coba muat ulang halaman ini.
              </p>
              <Link
                href="/produk"
                className={`mt-6 inline-flex h-11 items-center rounded-full bg-skin-olive px-6 text-[10px] font-medium uppercase tracking-[0.16em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focusRing}`}
              >
                Coba lagi
              </Link>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
              <aside aria-label="Filter katalog" className="hidden lg:block">
                <div className="sticky top-28">
                  <p className="font-display text-3xl leading-none italic text-skin-olive">Indeks</p>
                  <p className="mt-3 text-xs leading-relaxed text-skin-muted">
                    Saring menurut langkah rutinitas, keluhan kulit, dan harga.
                  </p>
                  <div className="mt-8 space-y-7 border-t border-skin-line pt-7">{filters}</div>
                  {hasFilter && <div className="mt-7">{clearLink}</div>}
                </div>
              </aside>

              <div>
                <details className="group border-y border-skin-line lg:hidden">
                  <summary
                    className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden ${focusRing}`}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-skin-body">
                      Saring katalog
                    </span>
                    <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-skin-muted">
                      {hasFilter ? `${activeFilters.length} filter aktif` : `${catalog.total} produk`}
                      <span
                        aria-hidden="true"
                        className="text-xl leading-none font-light transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <div className="grid gap-8 pt-2 pb-8 sm:grid-cols-3">{filters}</div>
                  {hasFilter && <div className="pb-4">{clearLink}</div>}
                </details>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-skin-line pb-4 lg:mt-0">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-skin-muted">
                    {rangeLabel}
                  </p>

                  {hasFilter ? (
                    <ul className="flex flex-wrap gap-2">
                      {activeFilters.map((filter) => (
                        <li key={filter.label}>
                          <Link
                            href={filter.href}
                            aria-label={`Hapus filter ${filter.label}`}
                            className={`group inline-flex min-h-9 items-center gap-2 rounded-full border border-skin-line bg-skin-shell px-3 text-[11px] text-skin-body transition-colors hover:border-skin-olive/40 hover:text-skin-olive ${focusRing}`}
                          >
                            {filter.label}
                            <span
                              aria-hidden="true"
                              className="text-sm leading-none text-skin-muted transition-colors group-hover:text-skin-olive"
                            >
                              ×
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-skin-muted">Harga dan stok adalah data contoh.</p>
                  )}
                </div>

                {catalog.products.length > 0 ? (
                  <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 md:gap-x-5 lg:gap-x-6">
                    {catalog.products.map((product, index) => (
                      <li
                        key={product.id}
                        className={
                          index % 3 === 1 && index + 1 < catalog.products.length
                            ? "md:mt-12 lg:mt-16"
                            : undefined
                        }
                      >
                        <CatalogTile product={product} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-8 border-y border-skin-line py-16 text-center">
                    <p className="font-display text-3xl italic text-skin-olive">
                      {hasFilter ? "Belum ada yang cocok." : "Katalog masih kosong."}
                    </p>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-skin-body">
                      {hasFilter
                        ? "Coba lepas salah satu filter atau tampilkan semua produk."
                        : "Jalankan npm run db:seed untuk mengisi data contoh, lalu muat ulang halaman ini."}
                    </p>
                    {hasFilter && (
                      <Link
                        href="/produk"
                        className={`mt-5 inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive underline underline-offset-4 ${focusRing}`}
                      >
                        Tampilkan semua produk
                      </Link>
                    )}
                  </div>
                )}

                <Pagination
                  page={catalog.page}
                  pageCount={catalog.pageCount}
                  hrefFor={(page) => catalogHref(query, page)}
                />

                <p className="mt-10 max-w-2xl text-[11px] leading-relaxed text-skin-muted">
                  Nama produk, harga, dan status stok di halaman ini adalah data contoh untuk situs
                  demo, bukan penawaran aktif.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
