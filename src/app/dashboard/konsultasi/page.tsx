import type { Metadata } from "next";
import { io } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { formatDateTime } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Konsultasi · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

const filterBase =
  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

export default async function KonsultasiDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await io();
  await requireRole("super_admin", "admin_katalog");

  const { status: requested } = await searchParams;
  const status = requested === "unread" ? "unread" : "all";

  const prisma = getPrisma();
  const [consultations, total, unread] = await Promise.all([
    prisma.consultation.findMany({
      where: status === "unread" ? { read: false } : undefined,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        skinType: true,
        concern: true,
        message: true,
        read: true,
        createdAt: true,
      },
    }),
    prisma.consultation.count(),
    prisma.consultation.count({ where: { read: false } }),
  ]);

  const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="skin-fade border-b border-dash-border pb-7 sm:pb-8">
        <p className="text-xs text-dash-muted">{todayLabel}</p>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <h1 className="font-display text-[clamp(3.6rem,7.5vw,6rem)] font-medium leading-[0.78] tracking-[-0.035em] text-dash-strong">
            Konsultasi
          </h1>
          <p className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-none text-dash-clay">
            meja surat
          </p>
        </div>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-dash-body">
          {total > 0 ? (
            <>
              {total} surat di meja, {unread} belum dibaca. Cerita datang dari formulir
              konsultasi publik dan dibaca sebagai bahan edukasi umum.
            </>
          ) : (
            "Belum ada surat di meja. Cerita yang dikirim lewat formulir konsultasi publik akan mendarat di sini."
          )}
        </p>
      </header>

      <nav aria-label="Filter konsultasi" className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          href="/dashboard/konsultasi"
          aria-current={status === "all" ? "page" : undefined}
          className={`${filterBase} ${
            status === "all"
              ? "border-dash-teal-500 bg-dash-teal-500 text-white"
              : "border-dash-border bg-white/60 text-dash-body hover:border-dash-teal-600/40 hover:text-dash-text"
          }`}
        >
          Semua
          <span className="text-xs tabular-nums opacity-70">{total}</span>
        </Link>
        <Link
          href="/dashboard/konsultasi?status=unread"
          aria-current={status === "unread" ? "page" : undefined}
          className={`${filterBase} ${
            status === "unread"
              ? "border-dash-teal-500 bg-dash-teal-500 text-white"
              : "border-dash-border bg-white/60 text-dash-body hover:border-dash-teal-600/40 hover:text-dash-text"
          }`}
        >
          Belum dibaca
          <span className="text-xs tabular-nums opacity-70">{unread}</span>
        </Link>
        <Link
          href="/konsultasi"
          className={`${focus} inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4 transition-colors hover:decoration-dash-teal-700 sm:ml-auto`}
        >
          Formulir publik
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
          </svg>
        </Link>
      </nav>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="daftar-surat">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dash-border pb-3">
            <div>
              <h2
                id="daftar-surat"
                className="font-display text-3xl leading-none tracking-tight text-dash-strong"
              >
                {status === "unread" ? "Belum dibaca" : "Semua surat"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-dash-muted">
                Urut dari yang terbaru. Klik satu kartu untuk membaca suratnya utuh.
              </p>
            </div>
            <p className="text-xs font-medium tabular-nums text-dash-muted">
              {consultations.length} surat
            </p>
          </div>

          {consultations.length === 0 ? (
            <div className="mt-5 rounded-[26px] border border-dashed border-dash-border bg-dash-paper/55 px-6 py-14 text-center sm:px-10 sm:py-20">
              <span
                aria-hidden="true"
                className="mx-auto flex size-14 items-center justify-center rounded-full bg-dash-sage text-dash-teal-700"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18v12H3z" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <h3 className="mt-6 font-display text-4xl leading-none font-medium tracking-tight text-dash-strong sm:text-5xl">
                {status === "unread" ? "Tidak ada surat baru." : "Meja masih tenang."}
              </h3>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-dash-body">
                {status === "unread"
                  ? "Semua surat sudah dibaca. Kembali ke daftar untuk membaca ulang."
                  : "Cerita pertama akan mendarat di sini, utuh dan siap dibaca. Formulirnya ada di halaman konsultasi publik."}
              </p>
              {status === "unread" ? (
                <Link
                  href="/dashboard/konsultasi"
                  className={`${focus} mt-7 inline-flex min-h-11 items-center rounded-full border border-dash-border bg-white px-5 text-sm font-medium text-dash-body transition-colors hover:border-dash-teal-600/40 hover:text-dash-text`}
                >
                  Lihat semua surat
                </Link>
              ) : (
                <Link
                  href="/konsultasi"
                  className={`${focus} mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600`}
                >
                  Buka formulir konsultasi
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
                  </svg>
                </Link>
              )}
            </div>
          ) : (
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {consultations.map((consultation, index) => (
                <li
                  key={consultation.id}
                  className="skin-pin-drop h-full"
                  style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
                >
                  <Link
                    href={`/dashboard/konsultasi/${consultation.id}`}
                    className={`group flex h-full flex-col rounded-[22px] p-5 ring-1 transition duration-300 motion-safe:hover:-translate-y-1 ${focus} ${
                      consultation.read
                        ? "bg-dash-paper/65 ring-dash-border/70 hover:bg-dash-paper hover:ring-dash-teal-600/30"
                        : "bg-white ring-dash-clay/45 shadow-[0_18px_45px_-38px_rgba(32,42,24,0.6)] hover:shadow-[0_24px_50px_-34px_rgba(32,42,24,0.4)]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[11px] font-medium text-dash-muted">
                        <span
                          aria-hidden="true"
                          className={`size-1.5 shrink-0 rounded-full ${
                            consultation.read ? "bg-dash-neutral/70" : "bg-dash-clay"
                          }`}
                        />
                        {consultation.read ? "Sudah dibaca" : "Belum dibaca"}
                      </span>
                      <time
                        dateTime={consultation.createdAt.toISOString()}
                        className="shrink-0 text-[11px] tabular-nums text-dash-muted"
                      >
                        {formatDateTime(consultation.createdAt)}
                      </time>
                    </span>

                    <span className="mt-5 block font-display text-[2rem] leading-[0.95] tracking-tight break-words text-dash-strong transition-colors group-hover:text-dash-teal-700">
                      {consultation.name}
                    </span>

                    <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
                      <div>
                        <dt className="text-dash-muted">Jenis kulit</dt>
                        <dd className="mt-0.5 font-medium text-dash-body">
                          {consultation.skinType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-dash-muted">Keluhan</dt>
                        <dd className="mt-0.5 font-medium text-dash-body">
                          {consultation.concern}
                        </dd>
                      </div>
                    </dl>

                    <span className="mt-4 line-clamp-3 text-sm leading-relaxed break-words text-dash-body">
                      {consultation.message}
                    </span>

                    <span className="mt-auto block pt-5">
                      <span className="flex items-center justify-between gap-3 border-t border-dashed border-dash-teal-600/20 pt-3.5 text-xs">
                        <span className="font-medium text-dash-teal-700">Baca surat</span>
                        <svg
                          viewBox="0 0 16 16"
                          aria-hidden="true"
                          className="size-4 text-dash-teal-700 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="order-last lg:sticky lg:top-8 lg:self-start">
          <figure className="rotate-[-1.2deg] bg-dash-paper p-2 pb-1 ring-1 ring-dash-border/70 shadow-[0_24px_50px_-34px_rgba(32,42,24,0.5)] transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none">
            {/* Rasio natural: foto tampil utuh, tidak dipotong. */}
            <Image
              src="/images/stock/slide-03.webp"
              alt="Botol serum dan jar pelembap di atas kain linen, ditemani ranting kering"
              width={1200}
              height={1598}
              loading="eager"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, 90vw"
              className="h-auto w-full"
            />
            <figcaption className="px-1.5 pt-3 pb-1.5 font-display text-[15px] italic leading-snug text-dash-body">
              Meja surat, dirapikan sebelum dibalas.
            </figcaption>
          </figure>

          <div className="mt-6 border-l-2 border-dash-clay/60 pl-4">
            <p className="text-xs leading-relaxed text-dash-muted">
              Balasan hanya berupa edukasi umum. Jangan memberi diagnosis, resep, atau janji
              hasil. Arahkan keluhan berat ke dokter kulit.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
