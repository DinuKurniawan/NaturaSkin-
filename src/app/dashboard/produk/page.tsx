import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StockBadge from "@/components/stock-badge";
import { requireRole } from "@/lib/auth-guard";
import { formatRupiah } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { STOCK_PHOTO_SIZE } from "@/lib/stock-photo-size";

export const metadata: Metadata = {
  title: "Produk · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

function ProductPhoto({
  imageUrl,
  name,
  sizes,
  preload,
}: {
  imageUrl: string | null;
  name: string;
  sizes: string;
  preload?: boolean;
}) {
  if (!imageUrl) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center bg-dash-subpanel">
        <span
          aria-hidden="true"
          className="font-display text-6xl leading-none font-medium text-dash-teal-500/35"
        >
          {name.charAt(0)}
        </span>
      </div>
    );
  }

  const size = STOCK_PHOTO_SIZE[imageUrl];

  if (size) {
    // Rasio asli dari file stok; foto tidak dipotong sama sekali.
    return (
      <Image
        src={imageUrl}
        alt=""
        width={size.width}
        height={size.height}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full"
      />
    );
  }

  // Unggahan sendiri belum tentu rasionya diketahui: contain, jangan cover.
  return (
    <div className="relative aspect-[4/5] w-full bg-dash-subpanel">
      <Image
        src={imageUrl}
        alt=""
        fill
        sizes={sizes}
        preload={preload}
        className="object-contain p-2"
      />
    </div>
  );
}

function ProductPin({
  product,
  preload,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    stock: "READY" | "SOLD_OUT";
    imageUrl: string | null;
    category: { name: string };
    concerns: { id: string; name: string }[];
  };
  preload?: boolean;
}) {
  const sizes =
    "(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 30vw, 50vw";

  return (
    <li className="mb-3 break-inside-avoid sm:mb-5">
      <Link
        href={`/dashboard/produk/${product.id}`}
        className={`group block rounded-2xl ${focus}`}
      >
        <div className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-dash-border/80 transition duration-300 group-hover:shadow-[0_20px_45px_-30px_rgba(9,13,12,0.45)] group-hover:ring-dash-teal-500/50">
          <ProductPhoto
            imageUrl={product.imageUrl}
            name={product.name}
            sizes={sizes}
            preload={preload}
          />
        </div>

        <div className="mt-3 px-1">
          <h2 className="text-sm leading-snug font-medium text-dash-strong transition-colors group-hover:text-dash-teal-700">
            {product.name}
          </h2>
          <p className="mt-0.5 truncate text-xs text-dash-muted">
            {product.category.name}
            {product.concerns.length > 0 &&
              ` · ${product.concerns.map((concern) => concern.name).join(", ")}`}
          </p>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold tabular-nums text-dash-text">
              {formatRupiah(product.price)}
            </p>
            <StockBadge stock={product.stock} />
          </div>
        </div>
      </Link>
    </li>
  );
}

export default async function ProdukPage() {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();

  const [products, categoryCount] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
        imageUrl: true,
        category: { select: { name: true } },
        concerns: { select: { id: true, name: true } },
      },
    }),
    prisma.category.count(),
  ]);

  const soldOut = products.filter((product) => product.stock === "SOLD_OUT").length;
  const ready = products.length - soldOut;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="border-b border-dash-border pb-7 sm:pb-8">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(3.5rem,6.5vw,5.5rem)] leading-[0.8] font-medium tracking-[-0.035em] text-dash-strong">
              Produk
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
              {products.length > 0 ? (
                <>
                  {products.length} produk dalam {categoryCount} kategori.{" "}
                  {ready} tersedia
                  {soldOut > 0 ? `, ${soldOut} sedang habis.` : ", semua siap dijual."}
                </>
              ) : (
                "Belum ada produk di katalog."
              )}
            </p>
          </div>

          {categoryCount > 0 && (
            <Link
              href="/dashboard/produk/baru"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
            >
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M8 3v10M3 8h10" />
              </svg>
              Tambah produk
            </Link>
          )}
        </div>
      </header>

      {categoryCount === 0 && (
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-dash-border bg-dash-warning-bg px-4 py-3 text-sm text-dash-body">
          Belum ada kategori, jadi produk belum bisa ditambahkan.
          <Link
            href="/dashboard/kategori"
            className="font-medium text-dash-teal-700 underline underline-offset-4 hover:text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Buat kategori dulu
          </Link>
        </p>
      )}

      {products.length === 0 ? (
        <section className="mt-8 rounded-2xl border border-dashed border-dash-border bg-white px-6 py-16 text-center sm:mt-10 sm:py-20">
          <p className="font-display text-3xl font-medium tracking-tight text-dash-strong sm:text-4xl">
            Papan masih kosong
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-dash-body">
            Produk yang ditambahkan akan tampil di sini seperti papan katalog, lengkap dengan foto,
            harga, dan status stok.
          </p>
          {categoryCount > 0 && (
            <Link
              href="/dashboard/produk/baru"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
            >
              Tambah produk pertama
            </Link>
          )}
        </section>
      ) : (
        <section aria-label="Papan produk" className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-medium text-dash-strong">Semua produk</h2>
            <p className="text-xs text-dash-muted">Klik kartu untuk mengelola</p>
          </div>

          <ul className="mt-3 columns-2 gap-3 sm:mt-4 sm:gap-5 md:columns-3 xl:columns-4">
            {products.map((product, index) => (
              <ProductPin key={product.id} product={product} preload={index === 0} />
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
