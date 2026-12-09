import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { PLATFORM_LABELS } from "@/lib/store-platforms";
import { deleteStoreLink } from "../actions";
import StoreForm from "../store-form";

export const metadata: Metadata = {
  title: "Ubah tautan toko · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

export default async function TokoEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await io();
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
        imageUrl: true,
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
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/toko"
        className={`inline-flex h-11 items-center gap-1.5 text-sm font-medium text-dash-body transition-colors hover:text-dash-teal-700 ${focus}`}
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 3 5 8l5 5" />
        </svg>
        Kembali ke kanal toko
      </Link>

      <header className="mt-4">
        <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-medium tracking-[-0.02em] text-dash-strong">
          Ubah tautan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-dash-body">
          {PLATFORM_LABELS[link.platform]} · {link.label ?? "Tanpa label"}
        </p>
      </header>

      <div className="mt-8 rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
        <StoreForm products={products} link={link} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteStoreLink.bind(null, link.id)}>
            <ConfirmSubmit
              message={`Hapus tautan ${PLATFORM_LABELS[link.platform]}? Tindakan ini permanen.`}
              className={`flex h-10 items-center rounded-full border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg ${focus}`}
            >
              Hapus tautan
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
