import type { Metadata } from "next";
import Link from "next/link";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteStoreLink } from "./actions";
import { PLATFORM_LABELS } from "@/lib/store-platforms";
import StoreForm from "./store-form";

export const metadata: Metadata = {
  title: "Kanal pembelian · Dashboard",
};

export const instant = false;

export default async function TokoPage() {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const [products, links] = await Promise.all([
    prisma.product.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.storeLink.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        platform: true,
        label: true,
        url: true,
        product: { select: { name: true } },
      },
    }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Kanal pembelian</h1>
      <p className="mt-1 text-sm text-dash-body">
        {links.length} tautan toko. Tautan global tampil untuk semua produk; tautan per produk hanya
        untuk produk itu.
      </p>

      <div className="mt-6 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-dash-strong">Tambah tautan</h2>
        <p className="mt-1 mb-5 text-sm text-dash-body">
          Tempel tautan official store. Periksa dulu alamatnya benar sebelum disimpan.
        </p>
        <StoreForm products={products} />
      </div>

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {links.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-dash-text">Belum ada tautan toko</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-dash-body">
              Tambahkan official store Shopee, Tokopedia, TikTok Shop, atau WhatsApp lewat formulir
              di atas.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-dash-border">
            {links.map((link) => (
              <li
                key={link.id}
                className="flex flex-wrap items-start justify-between gap-3 px-4 py-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-dash-chip-bg px-2.5 py-1 text-xs font-medium text-dash-chip-text">
                      {PLATFORM_LABELS[link.platform]}
                    </span>
                    <span className="truncate text-sm font-medium text-dash-text">
                      {link.label ?? PLATFORM_LABELS[link.platform]}
                    </span>
                    <span className="text-xs text-dash-muted">
                      {link.product ? link.product.name : "Global"}
                    </span>
                  </div>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex min-h-11 items-center break-all text-xs text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    {link.url}
                  </a>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/dashboard/toko/${link.id}`}
                    className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    Ubah
                  </Link>
                  <form action={deleteStoreLink.bind(null, link.id)}>
                    <ConfirmSubmit
                      message={`Hapus tautan ${PLATFORM_LABELS[link.platform]}?`}
                      className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                    >
                      Hapus
                    </ConfirmSubmit>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
