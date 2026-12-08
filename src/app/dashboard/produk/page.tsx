import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StockBadge from "@/components/stock-badge";
import { requireRole } from "@/lib/auth-guard";
import { formatRupiah } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Produk · Dashboard",
};

export const instant = false;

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

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Produk</h1>
          <p className="mt-1 text-sm text-dash-body">
            {products.length} produk terdaftar.
          </p>
        </div>
        {categoryCount > 0 && (
          <Link
            href="/dashboard/produk/baru"
            className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Tambah produk
          </Link>
        )}
      </div>

      {categoryCount === 0 && (
        <p className="mt-6 rounded-lg border border-dash-border bg-white p-4 text-sm text-dash-body">
          Belum ada kategori.{" "}
          <Link
            href="/dashboard/kategori"
            className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Buat kategori dulu
          </Link>{" "}
          sebelum menambah produk.
        </p>
      )}

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {products.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">
            Belum ada produk.
          </p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {products.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/dashboard/produk/${product.id}`}
                  className="flex flex-wrap items-center gap-4 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-md border border-dash-border object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex size-14 shrink-0 items-center justify-center rounded-md bg-dash-teal-50 text-dash-teal-600"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="size-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 3h4v4h-4zM9 7h6l1 6H8l1-6ZM8 13v7h8v-7" />
                      </svg>
                    </span>
                  )}

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-dash-text">
                      {product.name}
                    </span>
                    <span className="block text-xs text-dash-muted">
                      {product.category.name}
                      {product.concerns.length > 0 &&
                        ` · ${product.concerns.map((concern) => concern.name).join(", ")}`}
                    </span>
                  </span>

                  <span className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                    <span className="text-sm font-medium tabular-nums text-dash-text">
                      {formatRupiah(product.price)}
                    </span>

                    <StockBadge stock={product.stock} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
