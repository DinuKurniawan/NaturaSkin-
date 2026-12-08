import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteBundle } from "../actions";
import BundleForm from "../bundle-form";

export const metadata: Metadata = {
  title: "Ubah paket · Dashboard",
};

export const instant = false;

export default async function BundlingEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const { id } = await params;
  const prisma = getPrisma();

  const [bundle, products] = await Promise.all([
    prisma.bundle.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        kind: true,
        price: true,
        products: { select: { id: true } },
      },
    }),
    prisma.product.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, price: true },
    }),
  ]);

  if (!bundle) notFound();

  const defaults = {
    id: bundle.id,
    name: bundle.name,
    description: bundle.description,
    kind: bundle.kind,
    price: bundle.price,
    productIds: bundle.products.map((product) => product.id),
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/bundling"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke paket bundling
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah paket
      </h1>
      <p className="mt-1 text-sm text-dash-body">{bundle.name}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <BundleForm products={products} bundle={defaults} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteBundle.bind(null, bundle.id)}>
            <ConfirmSubmit
              message={`Hapus paket "${bundle.name}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus paket
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
