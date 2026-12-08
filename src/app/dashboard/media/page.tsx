import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PublishBadge from "@/components/publish-badge";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Media & awards · Dashboard",
};

export const instant = false;

const KIND_LABELS: Record<string, string> = {
  MEDIA: "Liputan media",
  AWARD: "Penghargaan",
  INFLUENCER: "Kolaborasi influencer",
};

export default async function MediaPage() {
  await requireRole("super_admin", "content_writer");

  const media = await getPrisma().mediaMention.findMany({
    orderBy: [{ year: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      outlet: true,
      kind: true,
      year: true,
      logoUrl: true,
      published: true,
    },
  });

  const published = media.filter((item) => item.published).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
            Media &amp; awards
          </h1>
          <p className="mt-1 text-sm text-dash-body">
            {media.length} entri, {published} tayang.
          </p>
        </div>
        <Link
          href="/dashboard/media/baru"
          className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Tambah media
        </Link>
      </div>

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {media.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">
            Belum ada liputan atau penghargaan. Masukkan yang benar-benar terbit.
          </p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {media.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/dashboard/media/${item.id}`}
                  className="flex flex-wrap items-center gap-4 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  {item.logoUrl ? (
                    <Image
                      src={item.logoUrl}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-md border border-dash-border bg-white object-contain p-1.5"
                    />
                  ) : (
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
                        <path d="M4 5h13v14H4zM17 9h3v7a3 3 0 0 1-3 3M7 9h7M7 13h7M7 16h4" />
                      </svg>
                    </span>
                  )}

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-dash-text">
                      {item.title}
                    </span>
                    <span className="block truncate text-xs text-dash-muted">
                      {item.outlet}
                      {item.year ? ` · ${item.year}` : ""}
                    </span>
                  </span>

                  <span className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                    <span className="text-xs text-dash-body">
                      {KIND_LABELS[item.kind] ?? item.kind}
                    </span>
                    <PublishBadge published={item.published} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
