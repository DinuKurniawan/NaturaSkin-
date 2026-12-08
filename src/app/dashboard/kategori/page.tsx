import type { Metadata } from "next";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { createCategory, createConcern, deleteCategory, deleteConcern } from "./actions";
import NameForm from "./name-form";

export const metadata: Metadata = {
  title: "Kategori · Dashboard",
};

export const instant = false;

const deleteButton =
  "flex h-11 items-center rounded-lg px-3 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const errorText: Record<string, string> = {
  "kategori-dipakai":
    "Kategori masih dipakai produk. Pindahkan produknya dulu sebelum menghapus.",
  "concern-dipakai":
    "Skin concern masih dipakai produk. Lepaskan concern itu dari produk dulu sebelum menghapus.",
};

export default async function KategoriPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const [{ error }, categories, concerns] = await Promise.all([
    searchParams,
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        _count: { select: { products: true } },
      },
    }),
    prisma.skinConcern.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        _count: { select: { products: true } },
      },
    }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
        Kategori &amp; skin concern
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Kategori mengelompokkan jenis produk. Skin concern mengelompokkan kebutuhan kulit.
      </p>

      {error && errorText[error] && (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {errorText[error]}
        </p>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-dash-border bg-white p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-dash-strong">Kategori produk</h2>
          <p className="mt-1 text-xs text-dash-muted">
            Jenis produk, misalnya Serum, Cleanser, atau Moisturizer.
          </p>

          <div className="mt-4">
            <NameForm
              action={createCategory}
              fieldId="category-name"
              label="Nama kategori"
              placeholder="Contoh: Serum"
              submitLabel="Tambah kategori"
            />
          </div>

          <ul className="mt-6 divide-y divide-dash-border border-t border-dash-border">
            {categories.length === 0 ? (
              <li className="py-6 text-center text-sm text-dash-body">
                Belum ada kategori.
              </li>
            ) : (
              categories.map((category) => (
                <li
                  key={category.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-dash-text">
                      {category.name}
                    </p>
                    <p className="text-xs text-dash-muted">
                      {category._count.products} produk
                    </p>
                  </div>

                  {category._count.products === 0 ? (
                    <form action={deleteCategory.bind(null, category.id)}>
                      <ConfirmSubmit
                        message={`Hapus kategori "${category.name}"?`}
                        className={deleteButton}
                      >
                        Hapus
                      </ConfirmSubmit>
                    </form>
                  ) : (
                    <span className="text-xs text-dash-muted">Tidak bisa dihapus</span>
                  )}
                </li>
              ))
            )}
          </ul>
        </section>

        <section className="rounded-lg border border-dash-border bg-white p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-dash-strong">Skin concern</h2>
          <p className="mt-1 text-xs text-dash-muted">
            Kebutuhan kulit, misalnya Acne, Brightening, Anti-Aging, atau Basic Care.
          </p>

          <div className="mt-4">
            <NameForm
              action={createConcern}
              fieldId="concern-name"
              label="Nama skin concern"
              placeholder="Contoh: Acne"
              submitLabel="Tambah concern"
            />
          </div>

          <ul className="mt-6 divide-y divide-dash-border border-t border-dash-border">
            {concerns.length === 0 ? (
              <li className="py-6 text-center text-sm text-dash-body">
                Belum ada skin concern.
              </li>
            ) : (
              concerns.map((concern) => (
                <li
                  key={concern.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-dash-text">
                      {concern.name}
                    </p>
                    <p className="text-xs text-dash-muted">
                      {concern._count.products} produk
                    </p>
                  </div>

                  {concern._count.products === 0 ? (
                    <form action={deleteConcern.bind(null, concern.id)}>
                      <ConfirmSubmit
                        message={`Hapus skin concern "${concern.name}"?`}
                        className={deleteButton}
                      >
                        Hapus
                      </ConfirmSubmit>
                    </form>
                  ) : (
                    <span className="text-xs text-dash-muted">Tidak bisa dihapus</span>
                  )}
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}
