import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import PublishBadge from "@/components/publish-badge";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Skin guide · Dashboard",
};

export const instant = false;

const KIND_LABELS: Record<string, string> = {
  PANDUAN: "Panduan",
  ARTIKEL: "Artikel",
};

export default async function PanduanDashboardPage() {
  await io();
  await requireRole("super_admin", "content_writer");

  const articles = await getPrisma().article.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      kind: true,
      published: true,
      updatedAt: true,
    },
  });

  const published = articles.filter((article) => article.published).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Skin guide</h1>
          <p className="mt-1 text-sm text-dash-body">
            {articles.length} tulisan, {published} tayang.
          </p>
        </div>
        <Link
          href="/dashboard/panduan/baru"
          className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Tambah tulisan
        </Link>
      </div>

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {articles.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">
            Belum ada panduan atau artikel. Tambahkan tulisan pertama, simpan sebagai draft, lalu
            terbitkan setelah diperiksa.
          </p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {articles.map((article) => (
              <li key={article.id}>
                <Link
                  href={`/dashboard/panduan/${article.id}`}
                  className="flex flex-wrap items-center gap-4 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-md bg-dash-teal-50 text-dash-teal-600"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 4h13v16H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z" />
                      <path d="M9 8h6M9 12h6" />
                    </svg>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-dash-text">
                      {article.title}
                    </span>
                    <span className="block truncate text-xs text-dash-muted">
                      /panduan/{article.slug} · diperbarui {formatDateTime(article.updatedAt)}
                    </span>
                  </span>

                  <span className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                    <span className="text-xs text-dash-body">
                      {KIND_LABELS[article.kind] ?? article.kind}
                    </span>
                    <PublishBadge published={article.published} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-4 text-xs text-dash-muted">
        Tulisan yang tayang muncul di <code className="font-mono">/panduan</code> dan ikut di
        sitemap. Simpan sebagai draft sampai isi dan sumbernya diperiksa.
      </p>
    </main>
  );
}
