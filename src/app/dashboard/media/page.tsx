import type { Metadata } from "next";
import Link from "next/link";
import PublishBadge from "@/components/publish-badge";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { KIND, PinCover } from "./pin-parts";

export const metadata: Metadata = {
  title: "Media & awards · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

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
      url: true,
      logoUrl: true,
      published: true,
    },
  });

  const published = media.filter((item) => item.published).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="max-w-2xl skin-fade">
        <h1 className="font-display text-[clamp(3.2rem,6.5vw,5.5rem)] leading-[0.8] font-medium tracking-[-0.035em] text-dash-strong">
          Media &amp; awards
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
          Papan kliping liputan, penghargaan, dan kolaborasi. Setiap pin menyimpan satu sumber yang
          benar-benar terbit; logo tampil utuh tanpa dipotong.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {media.length} entri
        </span>
        <span className="rounded-full bg-dash-teal-500 px-3 py-1.5 font-medium text-white">
          {published} tayang
        </span>
        {media.length > published && (
          <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
            {media.length - published} draft
          </span>
        )}
        <Link
          href="/dashboard/media/baru"
          className={`ml-auto flex h-11 items-center rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 ${focus}`}
        >
          Tambah media
        </Link>
      </div>

      <section aria-labelledby="papan-media" className="mt-8 sm:mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-3">
          <div>
            <h2 id="papan-media" className="font-display text-3xl leading-none text-dash-strong">
              Papan kliping
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-dash-muted">
              Urut dari tahun terbaru. Klik satu pin untuk mengubah isinya.
            </p>
          </div>
          <p className="text-xs font-medium text-dash-muted">{media.length} pin</p>
        </div>

        <ul className="mt-5 columns-1 gap-5 sm:columns-2 xl:columns-3">
          {media.length === 0 && (
            <li className="mb-5 break-inside-avoid rounded-[26px] border border-dashed border-dash-border p-8 text-center text-sm text-dash-body">
              Papan masih kosong. Tambahkan liputan atau penghargaan pertama lewat tombol di atas.
            </li>
          )}

          {media.map((item, index) => {
            const kind = KIND[item.kind];

            return (
              <li
                key={item.id}
                className="skin-pin-drop mb-5 break-inside-avoid"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <article className="group relative rounded-[26px] bg-white p-2 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 transition-transform duration-300 focus-within:ring-2 focus-within:ring-dash-teal-600/40 motion-safe:hover:-translate-y-1">
                  <PinCover item={item} index={index} />

                  <div className="px-2 pt-3 pb-1">
                    <p className="text-[11px] font-medium text-dash-muted">
                      {kind.label}
                      {item.year !== null ? ` · ${item.year}` : ""}
                    </p>
                    <h3 className="mt-1 font-display text-[22px] leading-tight text-dash-strong">
                      {item.title}
                    </h3>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`relative z-20 mt-2 inline-flex min-h-6 items-center text-[11px] font-medium text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4 transition-colors hover:decoration-dash-teal-700 ${focus}`}
                      >
                        Baca sumber
                      </a>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-dash-border pt-2.5">
                      <PublishBadge published={item.published} />
                      <span className="text-xs font-medium text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4">
                        Ubah pin
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/media/${item.id}`}
                    aria-label={`Ubah ${item.title}`}
                    className={`absolute inset-0 rounded-[26px] ${focus}`}
                  />
                </article>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
