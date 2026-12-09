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

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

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
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/produk"
        className={`${focus} inline-flex min-h-11 items-center gap-2 text-sm font-medium text-dash-body transition-colors hover:text-dash-teal-700`}
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 8H4M7.5 3.5 3 8l4.5 4.5" />
        </svg>
        Kembali ke produk
      </Link>

      <header className="skin-fade mt-4">
        <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-medium tracking-[-0.02em] text-dash-strong">
          Ubah produk
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-dash-body">{product.name}</p>
      </header>

      <div className="mt-8 rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
        <ProductForm categories={categories} concerns={concerns} product={defaults} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteProduct.bind(null, product.id)}>
            <ConfirmSubmit
              message={`Hapus "${product.name}"? Tindakan ini permanen.`}
              className={`${focus} flex h-11 items-center rounded-full border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg`}
            >
              Hapus produk
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
