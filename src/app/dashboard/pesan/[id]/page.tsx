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

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/pesan"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke pesan masuk
      </Link>

      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
            {message.name}
          </h1>
          <p className="mt-1 text-sm text-dash-body">
            Dikirim {formatDateTime(message.createdAt)}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            message.read
              ? "bg-dash-teal-50 text-dash-body"
              : "bg-dash-chip-bg text-dash-chip-text"
          }`}
        >
          {!message.read && (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-sky" />
          )}
          {message.read ? "Sudah dibaca" : "Belum dibaca"}
        </span>
      </div>

      <section className="mt-6 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <h2 className="sr-only">Isi pesan</h2>
        <p className="break-words whitespace-pre-line text-sm leading-relaxed text-dash-text">
          {message.message}
        </p>

        <dl className="mt-6 grid gap-4 border-t border-dash-border pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-dash-muted">Email</dt>
            <dd className="mt-0.5">
              <a
                href={`mailto:${message.email}`}
                className="break-all font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              >
                {message.email}
              </a>
            </dd>
          </div>
          {message.phone && (
            <div>
              <dt className="text-xs text-dash-muted">Telepon</dt>
              <dd className="mt-0.5">
                {telHref ? (
                  <a
                    href={telHref}
                    className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    {message.phone}
                  </a>
                ) : (
                  message.phone
                )}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-dash-border pt-5">
          <a
            href={mailtoHref}
            className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          >
            Balas lewat email
          </a>
          <form action={setMessageRead.bind(null, message.id, !message.read)}>
            <button
              type="submit"
              className="flex h-11 items-center rounded-lg border border-dash-border px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              {message.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
            </button>
          </form>
          <form action={deleteMessage.bind(null, message.id)}>
            <ConfirmSubmit
              message={`Hapus pesan dari "${message.name}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus pesan
            </ConfirmSubmit>
          </form>
        </div>
      </section>
    </main>
  );
}
