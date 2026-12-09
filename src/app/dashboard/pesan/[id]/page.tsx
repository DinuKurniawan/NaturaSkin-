import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { formatDateTime } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { deleteMessage, setMessageRead } from "../actions";

export const metadata: Metadata = {
  title: "Detail pesan · Dashboard",
};

export const instant = false;

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default async function PesanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const { id } = await params;
  const message = await getPrisma().contactMessage.findUnique({ where: { id } });
  if (!message) notFound();

  const telHref = message.phone
    ? `tel:${message.phone.replace(/[^\d+]/g, "")}`
    : null;
  const mailtoHref = `mailto:${message.email}?subject=${encodeURIComponent(
    "Balasan untuk pertanyaan Anda",
  )}`;

  const link =
    "font-medium text-dash-teal-700 underline decoration-dash-teal-700/35 underline-offset-4 transition-colors hover:decoration-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      <Link
        href="/dashboard/pesan"
        className="inline-flex h-11 items-center gap-2 text-sm font-medium text-dash-body transition-colors hover:text-dash-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Kembali ke pesan masuk
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <article className="skin-fade border border-dash-border bg-dash-paper">
          <header className="px-6 pb-7 pt-7 sm:px-9 sm:pt-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="text-xs text-dash-muted">
                Diterima <time dateTime={message.createdAt.toISOString()}>{formatDateTime(message.createdAt)}</time>
              </p>
              <span
                className={`inline-flex -rotate-2 items-center gap-2 border border-dashed px-3 py-1.5 text-xs font-medium ${
                  message.read
                    ? "border-dash-border bg-dash-subpanel/70 text-dash-muted"
                    : "border-dash-clay/50 bg-dash-warning-bg/60 text-dash-chip-text"
                }`}
              >
                {!message.read && (
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-clay" />
                )}
                {message.read ? "Sudah dibaca" : "Belum dibaca"}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-dash-strong">
              {message.name}
            </h1>
            <p className="mt-3 text-sm text-dash-muted">Lewat formulir kontak NaturaSkin</p>
          </header>

          <div className="border-t border-dash-border px-6 py-8 sm:px-9 sm:py-10">
            <h2 className="sr-only">Isi pesan</h2>
            <p className="max-w-[62ch] break-words whitespace-pre-line text-base leading-[1.9] text-dash-text">
              {message.message}
            </p>
          </div>

          <footer className="flex flex-wrap items-center gap-3 border-t border-dash-border bg-dash-subpanel/60 px-6 py-5 sm:px-9">
            <a
              href={mailtoHref}
              className="flex h-11 items-center gap-2 bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18v12H3z" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Balas lewat email
            </a>
            <form action={setMessageRead.bind(null, message.id, !message.read)}>
              <button
                type="submit"
                className="flex h-11 items-center border border-dash-border px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              >
                {message.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
              </button>
            </form>
            <form action={deleteMessage.bind(null, message.id)} className="sm:ml-auto">
              <ConfirmSubmit
                message={`Hapus pesan dari "${message.name}"? Tindakan ini permanen.`}
                className="flex h-11 items-center border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              >
                Hapus pesan
              </ConfirmSubmit>
            </form>
          </footer>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-6">
          <section
            aria-labelledby="pengirim"
            className="border border-dash-border bg-dash-paper p-5"
          >
            <h2
              id="pengirim"
              className="font-display text-2xl leading-none tracking-tight text-dash-strong"
            >
              Pengirim
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-14 shrink-0 items-center justify-center rounded-full border border-dash-teal-600/25 bg-dash-mint font-display text-xl leading-none text-dash-teal-700"
              >
                {initialsOf(message.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-xl leading-tight text-dash-strong">
                  {message.name}
                </p>
              </div>
            </div>

            <dl className="mt-5 border-t border-dashed border-dash-border pt-1 text-sm">
              <div className="py-3">
                <dt className="text-[11px] text-dash-muted">Email</dt>
                <dd className="mt-1 break-all">
                  <a href={`mailto:${message.email}`} className={link}>
                    {message.email}
                  </a>
                </dd>
              </div>
              {message.phone && (
                <div className="border-t border-dashed border-dash-border py-3">
                  <dt className="text-[11px] text-dash-muted">Telepon</dt>
                  <dd className="mt-1">
                    {telHref ? (
                      <a href={telHref} className={link}>
                        {message.phone}
                      </a>
                    ) : (
                      <span className="text-dash-text">{message.phone}</span>
                    )}
                  </dd>
                </div>
              )}
              <div className="border-t border-dashed border-dash-border py-3">
                <dt className="text-[11px] text-dash-muted">Diterima</dt>
                <dd className="mt-1 leading-relaxed text-dash-text">
                  {formatDateTime(message.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          <p className="text-xs leading-relaxed text-dash-muted">
            Balasan dibuka di aplikasi email Anda. Status baca hanya mengubah tampilan di dashboard
            ini.
          </p>
        </aside>
      </div>
    </main>
  );
}
