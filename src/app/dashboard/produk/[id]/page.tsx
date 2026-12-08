import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteProduct } from "../actions";
import ProductForm from "../product-form";

export const metadata: Metadata = {
  title: "Ubah produk · Dashboard",
};

export const instant = false;

export default async function ProdukEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const { id } = await params;
  const prisma = getPrisma();

  const [product, categories, concerns] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        categoryId: true,
        imageUrl: true,
        bpomNumber: true,
        halalNumber: true,
        ingredients: true,
        howToUse: true,
        textureUrls: true,
        concerns: { select: { id: true } },
      },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.skinConcern.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  if (!product) notFound();

  const defaults = {
    ...product,
    concernIds: product.concerns.map((concern) => concern.id),
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/produk"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke produk
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah produk
      </h1>
      <p className="mt-1 text-sm text-dash-body">{product.name}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <ProductForm categories={categories} concerns={concerns} product={defaults} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteProduct.bind(null, product.id)}>
            <ConfirmSubmit
              message={`Hapus "${product.name}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus produk
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
