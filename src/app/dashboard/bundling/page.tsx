import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { formatRupiah } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { STOCK_PHOTO_SIZE } from "@/lib/stock-photo-size";

export const metadata: Metadata = {
  title: "Paket bundling · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

type CoverProduct = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
};

const kindLabel = (kind: "HEMAT" | "STARTER_KIT") =>
  kind === "STARTER_KIT" ? "Starter kit" : "Paket hemat";

function ProductPhoto({
  product,
  sizes,
}: {
  product: CoverProduct;
  sizes: string;
}) {
  if (!product.imageUrl) return null;

  const size = STOCK_PHOTO_SIZE[product.imageUrl];

  if (size) {
    return (
      <Image
        src={product.imageUrl}
        alt={`Foto ${product.name}`}
        width={size.width}
        height={size.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    );
  }

  // Unggahan sendiri belum tentu rasionya diketahui: contain, bukan cover.
  return (
    <div className="relative aspect-[4/3] w-full bg-dash-subpanel">
      <Image
        src={product.imageUrl}
        alt={`Foto ${product.name}`}
        fill
        sizes={sizes}
        className="object-contain p-3"
      />
    </div>
  );
}

function aspectOf(product: CoverProduct) {
  const size = product.imageUrl ? STOCK_PHOTO_SIZE[product.imageUrl] : undefined;
  return size ? size.width / size.height : 4 / 3;
}

function BundleCover({ products }: { products: CoverProduct[] }) {
  const photos = products
    .filter((product) => product.imageUrl)
    .slice(0, 3);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-[1.25rem] border border-dashed border-dash-border bg-dash-subpanel text-dash-muted">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z" />
          <path d="M4 7.5 12 11l8-3.5M12 11v9" />
        </svg>
        <span className="text-xs">Belum ada foto produk</span>
      </div>
    );
  }

  const [lead, ...rest] = photos;

  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-dash-border bg-dash-border transition-colors group-hover:border-dash-teal-600/30">
      <div className="bg-dash-subpanel">
        <ProductPhoto
          product={lead}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw"
        />
      </div>

      {rest.length > 0 && (
        // Lebar mengikuti rasio foto: semua sejajar, utuh, tanpa potong.
        <div className="flex gap-[3px] pt-[3px]">
          {rest.map((product) => (
            <div
              key={product.id}
              className="min-w-0 bg-dash-subpanel"
              style={{ flexBasis: 0, flexGrow: aspectOf(product) }}
            >
              <ProductPhoto
                product={product}
                sizes="(min-width: 1280px) 270px, (min-width: 768px) 30vw, 60vw"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function BundlingPage() {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const [bundles, productCount] = await Promise.all([
    prisma.bundle.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        kind: true,
        price: true,
        products: {
          select: { id: true, name: true, price: true, imageUrl: true },
        },
      },
    }),
    prisma.product.count(),
  ]);

  const uniqueProducts = new Set(
    bundles.flatMap((bundle) => bundle.products.map((product) => product.id)),
  );
  const biggestSaving = bundles.reduce((largest, bundle) => {
    const total = bundle.products.reduce((sum, product) => sum + product.price, 0);
    return Math.max(largest, total - bundle.price);
  }, 0);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <header>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] font-medium leading-[0.95] tracking-[-0.02em] text-dash-strong">
              Paket bundling
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-dash-body">
              Gabungkan produk jadi paket hemat atau starter kit. Setiap paket
              tampil sebagai satu kartu di halaman publik{" "}
              <Link
                href="/paket"
                className={`font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 ${focus}`}
              >
                /paket
              </Link>
              .
            </p>
          </div>

          {productCount >= 2 && (
            <Link
              href="/dashboard/bundling/baru"
              className={`flex h-11 items-center gap-2 rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 ${focus}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Tambah paket
            </Link>
          )}
        </div>

        {bundles.length > 0 && (
          <dl className="mt-7 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-y border-dash-border py-3 text-xs text-dash-muted">
            <div>
              <dt className="sr-only">Jumlah paket</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="font-display text-lg leading-none tabular-nums text-dash-strong">
                  {bundles.length}
                </span>
                paket
              </dd>
            </div>
            <div>
              <dt className="sr-only">Jumlah produk unik</dt>
              <dd className="flex items-baseline gap-1.5">
                <span className="font-display text-lg leading-none tabular-nums text-dash-strong">
                  {uniqueProducts.size}
                </span>
                produk unik
              </dd>
            </div>
            {biggestSaving > 0 && (
              <div>
                <dt className="sr-only">Hemat terbesar</dt>
                <dd className="font-medium text-dash-teal-700">
                  Hemat hingga {formatRupiah(biggestSaving)}
                </dd>
              </div>
            )}
          </dl>
        )}
      </header>

      {productCount < 2 && (
        <p className="mt-6 rounded-xl border border-dash-warning-bg bg-dash-warning-bg/60 px-4 py-3 text-sm text-dash-body">
          Paket bundling butuh minimal 2 produk.{" "}
          <Link
            href="/dashboard/produk"
            className={`font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 ${focus}`}
          >
            Tambah produk
          </Link>{" "}
          dulu.
        </p>
      )}

      {bundles.length === 0 ? (
        <section className="mt-8 rounded-[1.5rem] border border-dashed border-dash-border bg-white/60 px-6 py-16 text-center">
          <span
            aria-hidden="true"
            className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-dash-teal-50 text-dash-teal-600"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z" />
              <path d="M4 7.5 12 11l8-3.5M12 11v9" />
            </svg>
          </span>
          <h2 className="mt-5 font-display text-2xl text-dash-strong">
            Belum ada paket
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-dash-body">
            Paket pertama akan tampil di sini sebagai kartu, lengkap dengan foto
            produk dan hitungan hematnya.
          </p>
        </section>
      ) : (
        <ul
          role="list"
          className="mt-8 grid list-none gap-x-5 gap-y-9 md:grid-cols-2 xl:grid-cols-3"
        >
          {bundles.map((bundle) => {
            const total = bundle.products.reduce(
              (sum, product) => sum + product.price,
              0,
            );
            const savings = total - bundle.price;
            const percent =
              savings > 0 && total > 0
                ? Math.round((savings / total) * 100)
                : 0;

            return (
              <li key={bundle.id}>
                <Link
                  href={`/dashboard/bundling/${bundle.id}`}
                  className={`group block rounded-[1.25rem] ${focus}`}
                >
                  <BundleCover products={bundle.products} />

                  <div className="mt-3 px-1">
                    <p className="text-xs text-dash-muted">
                      {kindLabel(bundle.kind)} · {bundle.products.length} produk
                    </p>
                    <h2 className="mt-1 font-display text-[1.6rem] font-medium leading-tight text-dash-strong decoration-1 underline-offset-4 transition-colors group-hover:text-dash-teal-700 group-hover:underline">
                      {bundle.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-dash-body">
                      {bundle.products
                        .map((product) => product.name)
                        .join(", ")}
                    </p>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-dash-border pt-3">
                      <p className="font-display text-2xl leading-none tabular-nums text-dash-strong">
                        {formatRupiah(bundle.price)}
                      </p>
                      {savings > 0 ? (
                        <p className="flex items-baseline gap-2 text-xs">
                          <span className="text-dash-muted">
                            Total satuan{" "}
                            <span className="tabular-nums line-through">
                              {formatRupiah(total)}
                            </span>
                          </span>
                          <span className="rounded-full bg-dash-mint px-2 py-0.5 font-medium text-dash-teal-700">
                            Hemat {percent > 0 ? `${percent}%` : formatRupiah(savings)}
                          </span>
                        </p>
                      ) : (
                        <p className="text-xs text-dash-muted">
                          Total satuan{" "}
                          <span className="tabular-nums">
                            {formatRupiah(total)}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
