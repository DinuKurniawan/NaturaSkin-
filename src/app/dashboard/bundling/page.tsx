import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { formatRupiah } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Paket bundling · Dashboard",
};

export const instant = false;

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
        products: { select: { id: true, name: true, price: true } },
      },
    }),
    prisma.product.count(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
            Paket bundling
          </h1>
          <p className="mt-1 text-sm text-dash-body">
            Gabungkan produk jadi paket hemat atau starter kit. {bundles.length} paket
            terdaftar.
          </p>
        </div>
        {productCount >= 2 && (
          <Link
            href="/dashboard/bundling/baru"
            className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Tambah paket
          </Link>
        )}
      </div>

      {productCount < 2 && (
        <p className="mt-6 rounded-lg border border-dash-border bg-white p-4 text-sm text-dash-body">
          Paket bundling butuh minimal 2 produk.{" "}
          <Link
            href="/dashboard/produk"
            className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Tambah produk
          </Link>{" "}
          dulu.
        </p>
      )}

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {bundles.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">
            Belum ada paket bundling.
          </p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {bundles.map((bundle) => {
              const sum = bundle.products.reduce((total, product) => total + product.price, 0);
              const savings = sum - bundle.price;
              return (
                <li key={bundle.id}>
                  <Link
                    href={`/dashboard/bundling/${bundle.id}`}
                    className="flex flex-wrap items-center gap-4 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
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
                        <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z" />
                        <path d="M4 7.5 12 11l8-3.5M12 11v9" />
                      </svg>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-dash-text">
                        {bundle.name}
                      </span>
                      <span className="block truncate text-xs text-dash-muted">
                        {bundle.kind === "STARTER_KIT" ? "Starter kit" : "Paket hemat"} ·{" "}
                        {bundle.products.length} produk ·{" "}
                        {bundle.products.map((product) => product.name).join(", ")}
                      </span>
                    </span>

                    <span className="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:w-auto sm:flex-col sm:items-end">
                      <span className="text-sm font-medium tabular-nums text-dash-text">
                        {formatRupiah(bundle.price)}
                      </span>
                      {savings > 0 && (
                        <span className="text-xs font-medium tabular-nums text-dash-teal-700">
                          Hemat {formatRupiah(savings)}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
