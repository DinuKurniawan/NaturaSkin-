import type { Metadata } from "next";
import Image from "next/image";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import {
  createCategory,
  createConcern,
  deleteCategory,
  deleteConcern,
  updateCategoryImage,
} from "./actions";
import NameForm from "./name-form";

export const metadata: Metadata = {
  title: "Kategori · Dashboard",
};

export const instant = false;

const deletePill =
  "flex h-11 items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-medium text-dash-danger-text shadow-sm ring-1 ring-dash-danger-text/20 backdrop-blur transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-danger-text";

const pinCard =
  "group rounded-[26px] bg-white p-2 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 transition-transform duration-300 motion-safe:hover:-translate-y-1";

const pinSizes = "(min-width: 1280px) 380px, (min-width: 640px) 45vw, 100vw";

const errorText: Record<string, string> = {
  "kategori-dipakai":
    "Kategori masih dipakai produk. Pindahkan produknya dulu sebelum menghapus.",
  "concern-dipakai":
    "Skin concern masih dipakai produk. Lepaskan concern itu dari produk dulu sebelum menghapus.",
  foto: "URL foto harus diawali garis miring, misalnya /images/stock/cat-serum.webp.",
};

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
    </svg>
  );
}

function BoardHeading({
  id,
  title,
  detail,
  count,
}: {
  id: string;
  title: string;
  detail: string;
  count: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-3">
      <div>
        <h2 id={id} className="font-display text-3xl leading-none text-dash-strong">
          {title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-dash-muted">{detail}</p>
      </div>
      <p className="text-xs font-medium text-dash-muted">{count}</p>
    </div>
  );
}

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
        imageUrl: true,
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

  const totalProducts = categories.reduce(
    (sum, category) => sum + category._count.products,
    0,
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl leading-[1.02] text-dash-strong sm:text-5xl">
          Kategori &amp; skin concern
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-dash-body">
          Papan pengelompokan katalog. Setiap pin mewakili satu jenis produk atau
          kebutuhan kulit, lengkap dengan jumlah produk di dalamnya.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {categories.length} kategori
        </span>
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {concerns.length} skin concern
        </span>
        <span className="rounded-full bg-dash-teal-500 px-3 py-1.5 font-medium text-white">
          {totalProducts} produk terkategori
        </span>
      </div>

      {error && errorText[error] && (
        <p
          role="alert"
          className="mt-6 rounded-2xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {errorText[error]}
        </p>
      )}

      <section aria-labelledby="kategori-heading" className="mt-10">
        <BoardHeading
          id="kategori-heading"
          title="Kategori produk"
          detail="Jenis produk, misalnya Serum, Pelembap, atau Tabir Surya."
          count={`${categories.length} pin`}
        />

        <ul className="mt-5 columns-1 gap-5 sm:columns-2 xl:columns-3">
          <li className="mb-5 break-inside-avoid">
            <div className="skin-pin-drop rounded-[26px] bg-dash-mint p-5 ring-1 ring-dash-teal-500/15 sm:p-6">
              <h3 className="font-display text-3xl leading-none text-dash-strong">Pin baru</h3>
              <p className="mt-2 text-xs leading-relaxed text-dash-body">
                Simpan jenis produk baru ke papan kategori.
              </p>
              <div className="mt-4">
                <NameForm
                  action={createCategory}
                  fieldId="category-name"
                  label="Nama kategori"
                  placeholder="Contoh: Toner"
                  submitLabel="Tambahkan"
                />
              </div>
            </div>
          </li>

          {categories.length === 0 && (
            <li className="mb-5 break-inside-avoid rounded-[26px] bg-white/60 p-6 text-center text-sm text-dash-body ring-1 ring-dash-border/70">
              Belum ada pin kategori.
            </li>
          )}

          {categories.map((category, index) => {
            const photo = category.imageUrl;
            const canDelete = category._count.products === 0;

            return (
              <li
                key={category.id}
                className="skin-pin-drop mb-5 break-inside-avoid"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <figure className={pinCard}>
                  {photo ? (
                    <>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-dash-canvas">
                        <Image
                          src={photo}
                          alt={`Foto kategori ${category.name}`}
                          fill
                          sizes={pinSizes}
                          className="object-cover"
                        />
                        {canDelete && (
                          <div className="absolute right-3 top-3 opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                            <form action={deleteCategory.bind(null, category.id)}>
                              <ConfirmSubmit
                                message={`Hapus kategori "${category.name}"?`}
                                className={deletePill}
                              >
                                <TrashIcon />
                                Hapus
                              </ConfirmSubmit>
                            </form>
                          </div>
                        )}
                      </div>

                      <figcaption className="flex items-end justify-between gap-3 px-2 pb-1.5 pt-3">
                        <div className="min-w-0">
                          <p className="truncate font-display text-[22px] leading-tight text-dash-strong">
                            {category.name}
                          </p>
                          <p className="mt-0.5 text-xs text-dash-muted">
                            {category._count.products} produk
                          </p>
                        </div>
                        {!canDelete && (
                          <p className="shrink-0 pb-0.5 text-[11px] text-dash-muted">
                            Tidak bisa dihapus
                          </p>
                        )}
                      </figcaption>
                    </>
                  ) : (
                    <div className="relative p-3">
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1.5 size-1.5 -translate-x-1/2 rounded-full bg-dash-teal-600/25"
                      />
                      <div className="rounded-[18px] bg-dash-canvas px-5 py-8">
                        <p className="font-display text-3xl leading-tight text-dash-strong">
                          {category.name}
                        </p>
                        <p className="mt-1 text-xs text-dash-muted">
                          {category._count.products} produk
                        </p>
                      </div>
                      <div className="flex min-h-11 items-center justify-end px-2 pt-2">
                        {canDelete ? (
                          <form action={deleteCategory.bind(null, category.id)}>
                            <ConfirmSubmit
                              message={`Hapus kategori "${category.name}"?`}
                              className={deletePill}
                            >
                              <TrashIcon />
                              Hapus
                            </ConfirmSubmit>
                          </form>
                        ) : (
                          <p className="text-[11px] text-dash-muted">Tidak bisa dihapus</p>
                        )}
                      </div>
                    </div>
                  )}
                </figure>

                <form
                  action={updateCategoryImage}
                  className="mt-2 flex gap-2 px-2"
                >
                  <input type="hidden" name="id" value={category.id} />
                  <input
                    name="imageUrl"
                    defaultValue={category.imageUrl ?? ""}
                    placeholder="/images/stock/cat-serum.webp"
                    aria-label={`URL foto kategori ${category.name}`}
                    className="h-9 min-w-0 flex-1 rounded-full border border-dash-border bg-white px-3 text-xs text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20"
                  />
                  <button
                    type="submit"
                    className="flex h-9 shrink-0 items-center rounded-full border border-dash-teal-600/30 px-3 text-xs font-medium text-dash-teal-700 transition-colors hover:bg-dash-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    Foto
                  </button>
                </form>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="concern-heading" className="mt-10">
        <BoardHeading
          id="concern-heading"
          title="Skin concern"
          detail="Kebutuhan kulit, misalnya Acne, Brightening, Anti-Aging, atau Basic Care."
          count={`${concerns.length} pin`}
        />

        <ul className="mt-5 columns-1 gap-5 sm:columns-2 xl:columns-3">
          <li className="mb-5 break-inside-avoid">
            <div className="skin-pin-drop rounded-[26px] bg-dash-mint p-5 ring-1 ring-dash-teal-500/15">
              <h3 className="font-display text-2xl leading-none text-dash-strong">Pin baru</h3>
              <p className="mt-2 text-xs leading-relaxed text-dash-body">
                Simpan kebutuhan kulit baru ke papan concern.
              </p>
              <div className="mt-4">
                <NameForm
                  action={createConcern}
                  fieldId="concern-name"
                  label="Nama skin concern"
                  placeholder="Contoh: Barrier"
                  submitLabel="Tambahkan"
                />
              </div>
            </div>
          </li>

          {concerns.length === 0 && (
            <li className="mb-5 break-inside-avoid rounded-[26px] bg-white/60 p-6 text-center text-sm text-dash-body ring-1 ring-dash-border/70">
              Belum ada pin skin concern.
            </li>
          )}

          {concerns.map((concern, index) => {
            const canDelete = concern._count.products === 0;

            return (
              <li
                key={concern.id}
                className="skin-pin-drop mb-5 break-inside-avoid"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 transition-transform duration-300 motion-safe:hover:-translate-y-1">
                  <p className="font-display text-[26px] leading-tight text-dash-strong">
                    {concern.name}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-dash-teal-50 px-2.5 py-1 text-[11px] font-medium text-dash-teal-700">
                      {concern._count.products} produk
                    </span>
                    {canDelete ? (
                      <form action={deleteConcern.bind(null, concern.id)}>
                        <ConfirmSubmit
                          message={`Hapus skin concern "${concern.name}"?`}
                          className={deletePill}
                        >
                          <TrashIcon />
                          Hapus
                        </ConfirmSubmit>
                      </form>
                    ) : (
                      <span className="text-[11px] text-dash-muted">Tidak bisa dihapus</span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
