import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import BundleForm from "../bundle-form";

export const metadata: Metadata = {
  title: "Tambah paket · Dashboard",
};

export const instant = false;

export default async function BundlingBaruPage() {
  await requireRole("super_admin", "admin_katalog");

  const products = await getPrisma().product.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, price: true },
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/bundling"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke paket bundling
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Tambah paket
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Pilih produk, tentukan harga paket, dan tulis urutan pemakaiannya.
      </p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        {products.length < 2 ? (
          <p className="text-sm text-dash-body">
            Paket bundling butuh minimal 2 produk.{" "}
            <Link
              href="/dashboard/produk"
              className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Tambah produk
            </Link>{" "}
            dulu.
          </p>
        ) : (
          <BundleForm products={products} />
        )}
      </div>
    </main>
  );
}
