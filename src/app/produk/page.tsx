import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getCatalogPage } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Semua produk · NaturaSkin",
  description:
    "Katalog contoh NaturaSkin: filter pembersih, serum, pelembap, dan tabir surya berdasarkan kategori, skin concern, dan rentang harga.",
};

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

const chip =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const chipActive = "border-skin-olive bg-skin-olive text-skin-cream";
const chipIdle =
  "border-skin-line text-skin-body hover:border-skin-olive/40 hover:bg-skin-sand hover:text-skin-ink";

const cta =
  "inline-flex h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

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

function FilterChip({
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
      className={`${chip} ${active ? chipActive : chipIdle}`}
    >
      {children}
    </Link>
  );
}

function FilterGroup({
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
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <p className="w-24 shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-skin-muted">
        {label}
      </p>
      <ul aria-label={`Filter ${label.toLowerCase()}`} className="flex flex-wrap gap-2">
        <li>
          <FilterChip href={allHref} active={!selected}>
            Semua
          </FilterChip>
        </li>
        {options.map((option) => (
          <li key={option.value}>
            <FilterChip href={hrefFor(option.value)} active={selected === option.value}>
              {option.label}
            </FilterChip>
          </li>
        ))}
      </ul>
    </div>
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

  return (
    <nav
      aria-label="Halaman katalog"
      className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-skin-line pt-6"
    >
      <p className="text-xs text-skin-muted">
        Halaman {page} dari {pageCount}
      </p>
      <ul className="flex items-center gap-2">
        <li>
          {page > 1 ? (
            <Link href={hrefFor(page - 1)} className={`${chip} ${chipIdle}`}>
              Sebelumnya
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${chip} border-skin-line text-skin-muted/60`}
            >
              Sebelumnya
            </span>
          )}
        </li>
        <li>
          {page < pageCount ? (
            <Link href={hrefFor(page + 1)} className={`${chip} ${chipIdle}`}>
              Berikutnya
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${chip} border-skin-line text-skin-muted/60`}
            >
              Berikutnya
            </span>
          )}
        </li>
      </ul>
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

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <div className="border-b border-skin-line bg-skin-shell">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:pt-10 lg:pb-14">
          <nav aria-label="Remah roti" className="text-[11px] uppercase tracking-[0.14em] text-skin-muted">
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
              <li aria-current="page" className="text-skin-body">
                Produk
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrow}>Katalog</p>
              <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                Semua produk
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body">
                Saring katalog contoh berdasarkan kategori, skin concern, dan rentang harga.
                Status stok ditampilkan di setiap kartu produk.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-skin-olive/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-olive">
              Data contoh
            </span>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-8 sm:px-6 lg:py-12">
        <div className="mx-auto max-w-7xl">
          {catalog.failed ? (
            <div className="rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center">
              <p className="font-display text-2xl text-skin-olive">Katalog belum bisa dimuat.</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                Database demo tidak merespons. Coba muat ulang halaman ini.
              </p>
              <Link href="/produk" className={`${cta} mt-6`}>
                Coba lagi
              </Link>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-skin-line bg-skin-shell px-4 py-5 sm:px-6">
                <div className="space-y-4">
                  <FilterGroup
                    label="Kategori"
                    allHref={catalogHref({ ...query, kategori: undefined })}
                    options={catalog.categories.map((name) => ({ value: name, label: name }))}
                    selected={category}
                    hrefFor={(value) => catalogHref({ ...query, kategori: value })}
                  />
                  <FilterGroup
                    label="Skin concern"
                    allHref={catalogHref({ ...query, concern: undefined })}
                    options={catalog.concerns.map((name) => ({ value: name, label: name }))}
                    selected={concern}
                    hrefFor={(value) => catalogHref({ ...query, concern: value })}
                  />
                  <FilterGroup
                    label="Harga"
                    allHref={catalogHref({ ...query, harga: undefined })}
                    options={PRICE_BUCKETS.map((item) => ({
                      value: item.value,
                      label: item.label,
                    }))}
                    selected={bucket?.value}
                    hrefFor={(value) => catalogHref({ ...query, harga: value })}
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-skin-muted">
                  {catalog.total} produk
                  {hasFilter ? " untuk filter ini" : " contoh"}
                </p>
                {hasFilter && (
                  <Link
                    href="/produk"
                    className="text-[11px] font-medium uppercase tracking-[0.12em] text-skin-olive underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                  >
                    Hapus filter
                  </Link>
                )}
              </div>

              {catalog.products.length > 0 ? (
                <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                  {catalog.products.map((product, index) => (
                    <li key={product.id}>
                      <ProductCard product={product} priority={index === 0} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 rounded-xl border border-skin-line bg-skin-shell px-6 py-12 text-center">
                  <p className="font-display text-2xl text-skin-olive">
                    {hasFilter ? "Belum ada produk yang cocok." : "Katalog demo masih kosong."}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-skin-body">
                    {hasFilter
                      ? "Coba lepas salah satu filter atau tampilkan semua produk."
                      : "Jalankan npm run db:seed untuk mengisi data contoh, lalu muat ulang halaman ini."}
                  </p>
                  {hasFilter && (
                    <Link href="/produk" className={`${cta} mt-6`}>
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

              <p className="mt-10 max-w-2xl text-xs leading-relaxed text-skin-muted">
                Nama produk, harga, dan status stok di halaman ini adalah data contoh untuk situs
                demo, bukan penawaran aktif.
              </p>
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
