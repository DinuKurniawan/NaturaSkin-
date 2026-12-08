import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteStoreLink } from "../actions";
import { PLATFORM_LABELS } from "@/lib/store-platforms";
import StoreForm from "../store-form";

export const metadata: Metadata = {
  title: "Ubah tautan toko · Dashboard",
};

export const instant = false;

export default async function TokoEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const { id } = await params;
  const prisma = getPrisma();
  const [link, products] = await Promise.all([
    prisma.storeLink.findUnique({
      where: { id },
      select: {
        id: true,
        platform: true,
        label: true,
        url: true,
        productId: true,
      },
    }),
    prisma.product.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  if (!link) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/toko"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke kanal pembelian
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah tautan toko
      </h1>
      <p className="mt-1 text-sm text-dash-body">{PLATFORM_LABELS[link.platform]}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <StoreForm products={products} link={link} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteStoreLink.bind(null, link.id)}>
            <ConfirmSubmit
              message={`Hapus tautan ${PLATFORM_LABELS[link.platform]}? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus tautan
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
