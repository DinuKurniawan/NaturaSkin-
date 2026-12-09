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

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const action =
  "flex h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors";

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
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/konsultasi"
        className={`${focus} inline-flex min-h-11 items-center gap-2 text-sm font-medium text-dash-body transition-colors hover:text-dash-teal-700`}
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 8H4M7.5 3.5 3 8l4.5 4.5" />
        </svg>
        Kembali ke meja surat
      </Link>

      <header className="skin-fade mt-6 border-b border-dash-border pb-7 sm:pb-8">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
          <div className="min-w-0">
            <p className="text-xs text-dash-muted">Surat masuk</p>
            <h1 className="mt-3 font-display text-[clamp(2.8rem,6.5vw,5rem)] font-medium leading-[0.82] tracking-[-0.035em] break-words text-dash-strong">
              {consultation.name}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-dash-body">
              Dikirim {formatDateTime(consultation.createdAt)}
            </p>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
              consultation.read
                ? "bg-dash-mint text-dash-teal-700"
                : "bg-dash-chip-bg text-dash-chip-text"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                consultation.read ? "bg-dash-success" : "bg-dash-clay"
              }`}
            />
            {consultation.read ? "Sudah dibaca" : "Belum dibaca"}
          </span>
        </div>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-8 z-10 h-5 w-24 -rotate-2 bg-dash-sage/80"
          />
          <article className="relative rounded-[26px] bg-white p-6 ring-1 ring-dash-border/80 shadow-[0_28px_70px_-55px_rgba(32,42,24,0.65)] sm:p-9">
            <h2 className="sr-only">Isi konsultasi</h2>

            <dl className="grid gap-6 border-b border-dash-border pb-6 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] text-dash-muted">Jenis kulit</dt>
                <dd className="mt-1 font-display text-2xl leading-none text-dash-strong">
                  {consultation.skinType}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-dash-muted">Keluhan utama</dt>
                <dd className="mt-1 font-display text-2xl leading-none text-dash-strong">
                  {consultation.concern}
                </dd>
              </div>
            </dl>

            <p className="mt-7 text-[15px] leading-[1.85] break-words whitespace-pre-line text-dash-body">
              {consultation.message}
            </p>

            <dl className="mt-8 grid gap-6 border-t border-dashed border-dash-teal-600/20 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] text-dash-muted">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${consultation.email}`}
                    className={`${focus} text-sm font-medium break-all text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4 transition-colors hover:decoration-dash-teal-700`}
                  >
                    {consultation.email}
                  </a>
                </dd>
              </div>
              {consultation.phone && (
                <div>
                  <dt className="text-[11px] text-dash-muted">Telepon</dt>
                  <dd className="mt-1">
                    {telHref ? (
                      <a
                        href={telHref}
                        className={`${focus} text-sm font-medium break-all text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4 transition-colors hover:decoration-dash-teal-700`}
                      >
                        {consultation.phone}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-dash-body">
                        {consultation.phone}
                      </span>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </article>
        </div>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-[22px] bg-dash-paper p-5 ring-1 ring-dash-border/80 shadow-[0_18px_45px_-40px_rgba(32,42,24,0.55)]">
            <p className="text-[11px] font-medium text-dash-muted">Tindakan</p>

            <a
              href={mailtoHref}
              className={`${focus} ${action} mt-4 bg-dash-teal-500 text-white hover:bg-dash-teal-600`}
            >
              Balas lewat email
            </a>

            <form action={setConsultationRead.bind(null, consultation.id, !consultation.read)}>
              <button
                type="submit"
                className={`${focus} ${action} mt-2 border border-dash-border bg-white text-dash-body hover:border-dash-teal-600/40 hover:text-dash-text`}
              >
                {consultation.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
              </button>
            </form>

            <form action={deleteConsultation.bind(null, consultation.id)}>
              <ConfirmSubmit
                message={`Hapus konsultasi dari "${consultation.name}"? Tindakan ini permanen.`}
                className={`${focus} ${action} mt-2 border border-dash-danger-text/30 text-dash-danger-text hover:bg-dash-danger-bg`}
              >
                Hapus konsultasi
              </ConfirmSubmit>
            </form>
          </div>

          <p className="mt-6 border-l-2 border-dash-clay/60 pl-4 text-xs leading-relaxed text-dash-muted">
            Pengingat: balasan hanya bersifat edukasi umum. Jangan memberi diagnosis, resep, atau
            jaminan hasil. Arahkan pengirim ke dokter kulit untuk keluhan yang berat.
          </p>
        </aside>
      </div>
    </main>
  );
}
