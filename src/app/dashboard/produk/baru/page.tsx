import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import ProductForm from "../product-form";

export const metadata: Metadata = {
  title: "Tambah produk · Dashboard",
};

export const instant = false;

export default async function ProdukBaruPage() {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const [categories, concerns] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.skinConcern.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/produk"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke produk
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Tambah produk
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Isi informasi produk, kebutuhan kulit, formula, dan legalitasnya.
      </p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        {categories.length === 0 ? (
          <p className="text-sm text-dash-body">
            Belum ada kategori.{" "}
            <Link
              href="/dashboard/kategori"
              className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Buat kategori dulu
            </Link>
            .
          </p>
        ) : (
          <ProductForm categories={categories} concerns={concerns} />
        )}
      </div>
    </main>
  );
}
