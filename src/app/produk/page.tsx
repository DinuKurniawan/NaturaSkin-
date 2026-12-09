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
    "Katalog contoh NaturaSkin: filter pembersih, serum, pelembap, dan tabir surya berdasarkan kategori, skin concern, dan rentang harga.",
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cat-cobalt";
const focusOnDark =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const button = `inline-flex min-h-11 items-center border border-cat-ink px-5 text-sm font-medium text-cat-ink transition-colors hover:bg-cat-ink hover:text-white ${focus}`;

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

function FilterOption({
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
      className={`group flex min-h-9 items-center gap-2.5 text-sm ${focus}`}
    >
      <span
        aria-hidden="true"
        className={`size-2.5 shrink-0 border transition-colors ${
          active
            ? "border-cat-cobalt bg-cat-cobalt"
            : "border-cat-line group-hover:border-cat-ink"
        }`}
      />
      <span
        className={
          active
            ? "font-medium text-cat-ink"
            : "text-cat-muted transition-colors group-hover:text-cat-ink"
        }
      >
        {children}
      </span>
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
    <div>
      <h2 className="text-[12px] font-medium text-cat-ink">{label}</h2>
      <ul aria-label={`Filter ${label.toLowerCase()}`} className="mt-2.5">
        <li>
          <FilterOption href={allHref} active={!selected}>
            Semua
          </FilterOption>
        </li>
        {options.map((option) => (
          <li key={option.value}>
            <FilterOption href={hrefFor(option.value)} active={selected === option.value}>
              {option.label}
            </FilterOption>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CatalogFilters({
  categories,
  concerns,
  query,
  category,
  concern,
  price,
}: {
  categories: string[];
  concerns: string[];
  query: Query;
  category?: string;
  concern?: string;
  price?: string;
}) {
  return (
    <div className="space-y-7 lg:mt-6">
      <FilterGroup
        label="Kategori"
        allHref={catalogHref({ ...query, kategori: undefined })}
        options={categories.map((name) => ({ value: name, label: name }))}
        selected={category}
        hrefFor={(value) => catalogHref({ ...query, kategori: value })}
      />
      <FilterGroup
        label="Kebutuhan kulit"
        allHref={catalogHref({ ...query, concern: undefined })}
        options={concerns.map((name) => ({ value: name, label: name }))}
        selected={concern}
        hrefFor={(value) => catalogHref({ ...query, concern: value })}
      />
      <FilterGroup
        label="Harga"
        allHref={catalogHref({ ...query, harga: undefined })}
        options={PRICE_BUCKETS.map((item) => ({ value: item.value, label: item.label }))}
        selected={price}
        hrefFor={(value) => catalogHref({ ...query, harga: value })}
      />
    </div>
  );
}

function CatalogTile({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const ready = product.stock === "READY";

  return (
    <li>
      <Link href={`/produk/${product.id}`} className={`group block ${focus}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-cat-fog">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={`${product.name}, foto produk contoh`}
              fill
              preload={priority}
              sizes="(min-width: 1024px) 300px, 50vw"
              className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <div className="size-full bg-cat-fog" />
          )}
        </div>

        <div className="mt-2.5 border-b border-cat-line pb-3 sm:mt-3">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="text-[14px] leading-snug font-medium text-cat-ink sm:text-[15px]">
              {product.name}
            </h3>
            <p className="shrink-0 text-[12px] tabular-nums text-cat-ink sm:text-[13px]">
              {formatRupiah(product.price)}
            </p>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3 text-[12px] text-cat-muted">
            <p>{product.category}</p>
            <p className="flex shrink-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${
                  ready ? "bg-cat-cobalt" : "border border-cat-muted"
                }`}
              />
              {ready ? "Tersedia" : "Habis"}
            </p>
          </div>
        </div>
      </Link>
    </li>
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

  const step = `inline-flex h-10 items-center justify-center border px-3 text-[12px] tabular-nums transition-colors ${focus}`;
  const idle = `${step} border-cat-line text-cat-ink hover:border-cat-ink`;

  return (
    <nav
      aria-label="Halaman katalog"
      className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-cat-line pt-5"
    >
      <p className="text-[12px] tabular-nums text-cat-muted">
        Halaman {page} dari {pageCount}
      </p>
      <ul className="flex items-center gap-1.5">
        <li>
          {page > 1 ? (
            <Link href={hrefFor(page - 1)} rel="prev" className={idle}>
              Sebelumnya
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${step} border-cat-line/60 text-cat-muted/50`}
            >
              Sebelumnya
            </span>
          )}
        </li>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <li key={number}>
            <Link
              href={hrefFor(number)}
              aria-current={number === page ? "page" : undefined}
              aria-label={`Halaman ${number}`}
              className={
                number === page
                  ? `${step} border-cat-ink bg-cat-ink text-white`
                  : idle
              }
            >
              {number}
            </Link>
          </li>
        ))}
        <li>
          {page < pageCount ? (
            <Link href={hrefFor(page + 1)} rel="next" className={idle}>
              Berikutnya
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${step} border-cat-line/60 text-cat-muted/50`}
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

  const query: Query = { kategori: category, concern, harga: bucket?.value };
  const activeFilters = [
    category && {
      key: "kategori",
      label: category,
      href: catalogHref({ ...query, kategori: undefined }),
    },
    concern && {
      key: "kebutuhan kulit",
      label: concern,
      href: catalogHref({ ...query, concern: undefined }),
    },
    bucket && {
      key: "harga",
      label: bucket.label,
      href: catalogHref({ ...query, harga: undefined }),
    },
  ].filter((item): item is { key: string; label: string; href: string } => Boolean(item));
  const hasFilter = activeFilters.length > 0;

  const count = String(catalog.total).padStart(2, "0");
  const start = (catalog.page - 1) * CATALOG_PAGE_SIZE + 1;
  const end = start + catalog.products.length - 1;

  return (
    <div className="flex min-h-screen flex-col bg-cat-paper font-sans text-cat-ink">
      <SiteHeader />

      <section className="bg-cat-ink text-white">
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
          <nav aria-label="Remah roti" className="text-[12px] text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className={`underline-offset-4 hover:text-white hover:underline ${focusOnDark}`}
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                Produk
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-8 pb-10 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pb-14">
            <div>
              <h1 className="text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.85] font-medium tracking-[-0.055em]">
                Semua produk
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
                Katalog contoh: pembersih, serum, pelembap, dan tabir surya. Saring berdasarkan
                kebutuhan kulit, kategori, atau rentang harga.
              </p>
            </div>

            <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-4 lg:block lg:border-0 lg:pt-0 lg:text-right">
              <p className="text-[clamp(3.5rem,7vw,5.5rem)] leading-none font-light tabular-nums tracking-[-0.06em]">
                {count}
              </p>
              <p className="pb-1 text-[12px] leading-snug text-white/55 lg:mt-2 lg:pb-0">
                produk {hasFilter ? "cocok" : "contoh"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            <aside className="lg:pt-10">
              <details className="group border-b border-cat-line lg:hidden">
                <summary
                  className={`flex min-h-14 list-none items-center gap-4 [&::-webkit-details-marker]:hidden ${focus}`}
                >
                  <span className="text-sm font-medium">Filter</span>
                  <span className="ml-auto text-[12px] text-cat-muted">
                    {hasFilter ? `${activeFilters.length} aktif` : "Semua produk"}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="size-4 text-cat-muted transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </summary>
                <div className="pb-6">
                  <CatalogFilters
                    categories={catalog.categories}
                    concerns={catalog.concerns}
                    query={query}
                    category={category}
                    concern={concern}
                    price={bucket?.value}
                  />
                </div>
              </details>

              <div className="hidden lg:block">
                <div className="flex items-baseline justify-between border-b border-cat-line pb-3">
                  <p className="text-sm font-medium">Filter</p>
                  {hasFilter && (
                    <Link
                      href="/produk"
                      className={`text-[12px] text-cat-muted underline decoration-cat-line underline-offset-4 transition-colors hover:text-cat-ink hover:decoration-cat-ink ${focus}`}
                    >
                      Hapus filter
                    </Link>
                  )}
                </div>
                <CatalogFilters
                  categories={catalog.categories}
                  concerns={catalog.concerns}
                  query={query}
                  category={category}
                  concern={concern}
                  price={bucket?.value}
                />
              </div>
            </aside>

            <div className="py-6 lg:py-10">
              {catalog.failed ? (
                <div className="border-b border-cat-line py-14 lg:py-20">
                  <p className="max-w-2xl text-[clamp(1.75rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.04em]">
                    Katalog belum bisa dimuat.
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-cat-muted">
                    Database demo tidak merespons. Coba muat ulang halaman ini.
                  </p>
                  <Link href="/produk" className={`${button} mt-6`}>
                    Coba lagi
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cat-line pb-4">
                    <div>
                      <p className="text-[12px] text-cat-muted">
                        {catalog.products.length > 0 ? (
                          <>
                            Menampilkan{" "}
                            <span className="tabular-nums text-cat-ink">
                              {start}–{end}
                            </span>{" "}
                            dari <span className="tabular-nums text-cat-ink">{catalog.total}</span>{" "}
                            produk
                          </>
                        ) : (
                          "Tidak ada produk"
                        )}
                      </p>

                      {activeFilters.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {activeFilters.map((filter) => (
                            <li key={filter.key}>
                              <Link
                                href={filter.href}
                                className={`inline-flex min-h-8 items-center gap-2 border border-cat-line px-2.5 text-[12px] text-cat-ink transition-colors hover:border-cat-ink ${focus}`}
                              >
                                {filter.label}
                                <span aria-hidden="true" className="text-cat-muted">
                                  ×
                                </span>
                                <span className="sr-only">Hapus filter {filter.key}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {hasFilter && (
                      <Link
                        href="/produk"
                        className={`text-[12px] text-cat-muted underline decoration-cat-line underline-offset-4 transition-colors hover:text-cat-ink hover:decoration-cat-ink ${focus}`}
                      >
                        Hapus semua
                      </Link>
                    )}
                  </div>

                  {catalog.products.length > 0 ? (
                    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
                      {catalog.products.map((product, index) => (
                        <CatalogTile
                          key={product.id}
                          product={product}
                          priority={index === 0}
                        />
                      ))}
                    </ul>
                  ) : (
                    <div className="border-b border-cat-line py-14 lg:py-20">
                      <p className="max-w-2xl text-[clamp(1.75rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.04em]">
                        {hasFilter
                          ? "Belum ada produk yang cocok."
                          : "Katalog demo masih kosong."}
                      </p>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-cat-muted">
                        {hasFilter
                          ? "Coba lepas salah satu filter atau tampilkan semua produk."
                          : "Jalankan npm run db:seed untuk mengisi data contoh, lalu muat ulang halaman ini."}
                      </p>
                      {hasFilter && (
                        <Link href="/produk" className={`${button} mt-6`}>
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

                  <p className="mt-8 max-w-2xl text-[12px] leading-relaxed text-cat-muted">
                    Nama produk, harga, dan status stok di halaman ini adalah data contoh untuk
                    situs demo, bukan penawaran aktif.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
