import type { Metadata } from "next";
import { io } from "next/cache";
import Form from "next/form";
import Link from "next/link";
import ArticleImage from "@/components/article-image";
import PublishBadge from "@/components/publish-badge";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { pageWindow } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Skin guide · Dashboard",
};

export const instant = false;

const KIND_LABELS: Record<string, string> = {
  PANDUAN: "Panduan",
  ARTIKEL: "Artikel",
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

const link = `text-xs font-medium text-dash-teal-700 underline decoration-dash-teal-700/35 underline-offset-4 transition-colors hover:decoration-dash-teal-700 ${focus}`;

const PAGE_SIZE = 6;

type Query = { jenis?: string; status?: string; q?: string; hal?: number };

function pageHref({ jenis, status, q, hal }: Query) {
  const params = new URLSearchParams();
  if (jenis) params.set("jenis", jenis);
  if (status) params.set("status", status);
  if (q) params.set("q", q);
  if (hal && hal > 1) params.set("hal", String(hal));
  const search = params.toString();
  return search ? `/dashboard/panduan?${search}` : "/dashboard/panduan";
}

function PagerLink({
  href,
  disabled,
  children,
}: {
  href: string;
  disabled: boolean;
  children: React.ReactNode;
}) {
  const base = `flex h-9 items-center rounded-full border px-4 text-xs font-medium ${focus}`;

  if (disabled) {
    return (
      <span aria-disabled="true" className={`${base} border-dash-border text-dash-muted opacity-50`}>
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={`${base} border-dash-border text-dash-body transition-colors hover:border-dash-teal-600/30 hover:bg-dash-teal-50 hover:text-dash-text`}
    >
      {children}
    </Link>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`flex h-9 items-center rounded-full border px-4 text-xs font-medium transition-colors ${focus} ${
        active
          ? "border-dash-teal-600/25 bg-dash-sage text-dash-teal-700"
          : "border-dash-border text-dash-body hover:border-dash-teal-600/30 hover:bg-dash-teal-50 hover:text-dash-text"
      }`}
    >
      {children}
    </Link>
  );
}

function BookMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 4h13v16H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  );
}

export default async function PanduanDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ jenis?: string; status?: string; q?: string; hal?: string }>;
}) {
  await io();
  await requireRole("super_admin", "content_writer");

  const articles = await getPrisma().article.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      excerpt: true,
      kind: true,
      imageUrl: true,
      published: true,
      updatedAt: true,
    },
  });

  const published = articles.filter((article) => article.published).length;
  const draft = articles.length - published;
  const panduan = articles.filter((article) => article.kind === "PANDUAN").length;
  const artikel = articles.length - panduan;

  const raw = await searchParams;
  const jenis = raw.jenis === "panduan" || raw.jenis === "artikel" ? raw.jenis : undefined;
  const status = raw.status === "tayang" || raw.status === "draft" ? raw.status : undefined;
  const q = typeof raw.q === "string" ? raw.q.trim() : "";
  const needle = q.toLowerCase();
  const hasFilters = Boolean(jenis || status);
  const hasQuery = Boolean(needle);

  const filtered = articles.filter((article) => {
    if (jenis && article.kind !== (jenis === "panduan" ? "PANDUAN" : "ARTIKEL")) return false;
    if (status && article.published !== (status === "tayang")) return false;
    if (needle && !`${article.title} ${article.excerpt}`.toLowerCase().includes(needle)) {
      return false;
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageParam = Number.parseInt(String(raw.hal ?? ""), 10);
  const currentPage = Number.isFinite(pageParam)
    ? Math.min(Math.max(1, pageParam), totalPages)
    : 1;
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="skin-fade">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs text-dash-muted">Meja kerja · bahan edukasi</p>
            <h1 className="mt-3 font-display text-[clamp(2.6rem,5vw,3.9rem)] leading-[0.92] tracking-tight text-dash-strong">
              Skin guide.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
              Papan tulisan tim: panduan langkah demi langkah dan artikel bacaan. Yang tayang
              muncul di{" "}
              <Link
                href="/panduan"
                className="font-medium text-dash-teal-700 underline decoration-dash-teal-700/35 underline-offset-4 transition-colors hover:decoration-dash-teal-700"
              >
                /panduan
              </Link>{" "}
              dan ikut sitemap.
            </p>
          </div>

          <Link
            href="/dashboard/panduan/baru"
            className={`flex h-11 items-center gap-2 rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 ${focus}`}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Tulis baru
          </Link>
        </header>

        <dl
          aria-label="Ringkasan tulisan"
          className="mt-9 grid grid-cols-2 gap-y-6 border-y border-dash-border py-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-dash-border"
        >
          <div className="sm:pr-6 sm:first:pl-0">
            <dt className="text-xs text-dash-muted">Tulisan</dt>
            <dd className="mt-1.5 font-display text-[2.5rem] leading-none tabular-nums tracking-tight text-dash-strong">
              {articles.length}
            </dd>
          </div>
          <div className="sm:px-6">
            <dt className="text-xs text-dash-muted">Tayang</dt>
            <dd className="mt-1.5 font-display text-[2.5rem] leading-none tabular-nums tracking-tight text-dash-strong">
              {published}
            </dd>
          </div>
          <div className="sm:px-6">
            <dt className="text-xs text-dash-muted">Panduan</dt>
            <dd className="mt-1.5 font-display text-[2.5rem] leading-none tabular-nums tracking-tight text-dash-strong">
              {panduan}
            </dd>
          </div>
          <div className="sm:pl-6">
            <dt className="text-xs text-dash-muted">Artikel</dt>
            <dd className="mt-1.5 font-display text-[2.5rem] leading-none tabular-nums tracking-tight text-dash-strong">
              {artikel}
            </dd>
          </div>
        </dl>
      </div>

      <section aria-labelledby="papan-tulisan" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-4">
          <div>
            <h2
              id="papan-tulisan"
              className="font-display text-3xl leading-none tracking-tight text-dash-strong"
            >
              Papan tulisan
            </h2>
            <p className="mt-2 text-xs text-dash-muted">
              {hasFilters || hasQuery
                ? `${filtered.length} dari ${articles.length} tulisan`
                : `${articles.length} tulisan di papan · ${panduan} panduan · ${artikel} artikel`}
            </p>
          </div>

          <Form action="/dashboard/panduan" className="flex w-full items-center gap-2 sm:w-auto">
            {jenis && <input type="hidden" name="jenis" value={jenis} />}
            {status && <input type="hidden" name="status" value={status} />}
            <div className="relative flex-1 sm:flex-none">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-dash-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                type="search"
                name="q"
                defaultValue={q}
                aria-label="Cari tulisan"
                placeholder="Cari judul atau ringkasan"
                className="h-9 w-full rounded-full border border-dash-border bg-dash-paper pr-3 pl-9 text-xs text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 sm:w-64"
              />
            </div>
            <button
              type="submit"
              className={`flex h-9 shrink-0 items-center rounded-full border border-dash-border px-4 text-xs font-medium text-dash-body transition-colors hover:border-dash-teal-600/30 hover:bg-dash-teal-50 hover:text-dash-text ${focus}`}
            >
              Cari
            </button>
          </Form>
        </div>

        {articles.length > 0 && (
          <nav aria-label="Saring tulisan" className="mt-4 flex flex-wrap items-center gap-2">
            <FilterChip href={pageHref({ q })} active={!hasFilters}>
              Semua
            </FilterChip>
            <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-dash-border sm:block" />
            <FilterChip
              href={pageHref({
                jenis: jenis === "panduan" ? undefined : "panduan",
                status,
                q,
              })}
              active={jenis === "panduan"}
            >
              Panduan
            </FilterChip>
            <FilterChip
              href={pageHref({
                jenis: jenis === "artikel" ? undefined : "artikel",
                status,
                q,
              })}
              active={jenis === "artikel"}
            >
              Artikel
            </FilterChip>
            <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-dash-border sm:block" />
            <FilterChip
              href={pageHref({
                jenis,
                status: status === "tayang" ? undefined : "tayang",
                q,
              })}
              active={status === "tayang"}
            >
              Tayang
            </FilterChip>
            <FilterChip
              href={pageHref({
                jenis,
                status: status === "draft" ? undefined : "draft",
                q,
              })}
              active={status === "draft"}
            >
              Draft
            </FilterChip>
            {(hasFilters || hasQuery) && (
              <Link href="/dashboard/panduan" className={`${link} ml-1`}>
                Reset
              </Link>
            )}
          </nav>
        )}

        {articles.length === 0 ? (
          <div className="mt-6 border border-dashed border-dash-border bg-dash-paper px-6 py-16 text-center">
            <span
              aria-hidden="true"
              className="mx-auto flex size-12 items-center justify-center rounded-full bg-dash-teal-50 text-dash-teal-600"
            >
              <BookMark />
            </span>
            <p className="mt-4 font-display text-2xl leading-tight text-dash-strong">
              Papan masih kosong.
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-dash-body">
              Tambahkan tulisan pertama, simpan sebagai draft, lalu terbitkan setelah isi dan
              sumbernya diperiksa.
            </p>
            <Link
              href="/dashboard/panduan/baru"
              className={`mt-6 inline-flex h-11 items-center rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 ${focus}`}
            >
              Tulis tulisan pertama
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-6 border border-dashed border-dash-border bg-dash-paper px-6 py-14 text-center">
            <p className="font-display text-2xl leading-tight text-dash-strong">
              Tidak ada tulisan yang cocok.
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-dash-body">
              Coba kata kunci lain, ubah saringan, atau tambahkan tulisan baru ke papan.
            </p>
            <Link
              href="/dashboard/panduan"
              className={`mt-6 inline-flex h-11 items-center rounded-full border border-dash-teal-600/30 px-5 text-sm font-medium text-dash-teal-700 transition-colors hover:bg-dash-teal-50 ${focus}`}
            >
              Tampilkan semua
            </Link>
          </div>
        ) : (
          <ul className="mt-5 columns-2 gap-3 xl:columns-3 xl:gap-5">
            {visible.map((article, index) => (
              <li
                key={article.id}
                className="skin-pin-drop mb-3 break-inside-avoid xl:mb-5"
                style={{ animationDelay: `${Math.min(index, 5) * 60}ms` }}
              >
                <Link
                  href={`/dashboard/panduan/${article.id}`}
                  className={`group block border border-dash-border bg-dash-paper transition-colors hover:border-dash-teal-600/45 ${focus}`}
                >
                  {article.imageUrl ? (
                    <div className="bg-dash-mint/40 p-1.5 sm:p-2">
                      <ArticleImage
                        src={article.imageUrl}
                        alt=""
                        sizes="(min-width: 1280px) 22rem, (min-width: 640px) 44vw, 92vw"
                        preload={index === 0}
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-dash-sage text-dash-teal-700">
                      <BookMark />
                      <span className="text-[11px] text-dash-body">Belum ada gambar sampul</span>
                    </div>
                  )}

                  <div className="p-3 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-dash-chip-text">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-clay" />
                        {KIND_LABELS[article.kind] ?? article.kind}
                      </span>
                      <PublishBadge published={article.published} />
                    </div>

                    <h2 className="mt-2 font-display text-xl leading-[1.08] tracking-tight text-dash-strong sm:text-2xl xl:text-[1.6rem]">
                      {article.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-dash-body sm:text-xs">
                      {article.excerpt}
                    </p>

                    <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-dash-border pt-2.5 text-[11px] text-dash-muted">
                      <span className="truncate">{formatDate(article.updatedAt)}</span>
                      <span className="shrink-0 font-medium text-dash-body transition-colors group-hover:text-dash-teal-700">
                        Ubah
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Halaman tulisan"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dash-border pt-4"
          >
            <p className="text-xs text-dash-muted">
              Halaman {currentPage} dari {totalPages}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <PagerLink
                href={pageHref({ jenis, status, q, hal: currentPage - 1 })}
                disabled={currentPage === 1}
              >
                Sebelumnya
              </PagerLink>
              <div className="flex items-center gap-1">
                {pageWindow(currentPage, totalPages).map((item, index) =>
                  item === "gap" ? (
                    <span
                      key={`gap-${index}`}
                      aria-hidden="true"
                      className="flex size-9 items-center justify-center text-xs text-dash-muted"
                    >
                      …
                    </span>
                  ) : item === currentPage ? (
                    <span
                      key={item}
                      aria-current="page"
                      className="flex size-9 items-center justify-center rounded-full bg-dash-sage text-xs font-medium tabular-nums text-dash-teal-700"
                    >
                      {item}
                    </span>
                  ) : (
                    <Link
                      key={item}
                      href={pageHref({ jenis, status, q, hal: item })}
                      className={`flex size-9 items-center justify-center rounded-full text-xs font-medium tabular-nums text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text ${focus}`}
                    >
                      {item}
                    </Link>
                  ),
                )}
              </div>
              <PagerLink
                href={pageHref({ jenis, status, q, hal: currentPage + 1 })}
                disabled={currentPage === totalPages}
              >
                Berikutnya
              </PagerLink>
            </div>
          </nav>
        )}
      </section>

      <p className="mt-10 max-w-2xl border-t border-dash-border pt-5 text-xs leading-relaxed text-dash-muted">
        Simpan sebagai draft sampai isi dan sumbernya diperiksa. Tulisan tayang muncul di halaman
        publik dan ikut sitemap. {draft > 0 ? `${draft} tulisan masih draft.` : "Semua tulisan sudah tayang."}
      </p>
    </main>
  );
}
