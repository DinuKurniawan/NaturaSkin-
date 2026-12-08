import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { formatDateTime } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { deleteConsultation, setConsultationRead } from "../actions";

export const metadata: Metadata = {
  title: "Detail konsultasi · Dashboard",
};

export const instant = false;

export default async function KonsultasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await io();
  await requireRole("super_admin", "admin_katalog");

  const { id } = await params;
  const consultation = await getPrisma().consultation.findUnique({ where: { id } });
  if (!consultation) notFound();

  const telHref = consultation.phone
    ? `tel:${consultation.phone.replace(/[^\d+]/g, "")}`
    : null;
  const mailtoHref = `mailto:${consultation.email}?subject=${encodeURIComponent(
    "Balasan untuk konsultasi Anda",
  )}`;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/konsultasi"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke Inbox Konsultasi
      </Link>

      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
            {consultation.name}
          </h1>
          <p className="mt-1 text-sm text-dash-body">
            Dikirim {formatDateTime(consultation.createdAt)}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            consultation.read
              ? "bg-dash-teal-50 text-dash-body"
              : "bg-dash-chip-bg text-dash-chip-text"
          }`}
        >
          {!consultation.read && (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-sky" />
          )}
          {consultation.read ? "Sudah dibaca" : "Belum dibaca"}
        </span>
      </div>

      <section className="mt-6 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <h2 className="sr-only">Isi konsultasi</h2>
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-dash-muted">Jenis kulit</dt>
            <dd className="mt-0.5 font-medium text-dash-text">{consultation.skinType}</dd>
          </div>
          <div>
            <dt className="text-xs text-dash-muted">Keluhan utama</dt>
            <dd className="mt-0.5 font-medium text-dash-text">{consultation.concern}</dd>
          </div>
        </dl>

        <p className="mt-5 border-t border-dash-border pt-5 break-words whitespace-pre-line text-sm leading-relaxed text-dash-text">
          {consultation.message}
        </p>

        <dl className="mt-6 grid gap-4 border-t border-dash-border pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-dash-muted">Email</dt>
            <dd className="mt-0.5">
              <a
                href={`mailto:${consultation.email}`}
                className="break-all font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              >
                {consultation.email}
              </a>
            </dd>
          </div>
          {consultation.phone && (
            <div>
              <dt className="text-xs text-dash-muted">Telepon</dt>
              <dd className="mt-0.5">
                {telHref ? (
                  <a
                    href={telHref}
                    className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    {consultation.phone}
                  </a>
                ) : (
                  consultation.phone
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
          <form action={setConsultationRead.bind(null, consultation.id, !consultation.read)}>
            <button
              type="submit"
              className="flex h-11 items-center rounded-lg border border-dash-border px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              {consultation.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
            </button>
          </form>
          <form action={deleteConsultation.bind(null, consultation.id)}>
            <ConfirmSubmit
              message={`Hapus konsultasi dari "${consultation.name}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus konsultasi
            </ConfirmSubmit>
          </form>
        </div>
      </section>

      <p className="mt-6 rounded-lg bg-dash-teal-50 px-4 py-3 text-xs leading-relaxed text-dash-body">
        Pengingat: balasan hanya bersifat edukasi umum. Jangan memberi diagnosis, resep, atau
        jaminan hasil. Arahkan pengirim ke dokter kulit untuk keluhan yang berat.
      </p>
    </main>
  );
}
