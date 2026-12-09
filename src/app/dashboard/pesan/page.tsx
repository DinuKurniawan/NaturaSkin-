import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Pesan masuk · Dashboard",
};

export const instant = false;

const tabBase =
  "relative -mb-px flex h-12 items-center gap-2 border-b-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const monogramTones = [
  "border-dash-teal-600/25 bg-dash-mint text-dash-teal-700",
  "border-dash-clay/30 bg-dash-warning-bg text-dash-chip-text",
  "border-dash-teal-600/20 bg-dash-sage text-dash-teal-700",
  "border-dash-border bg-dash-subpanel text-dash-body",
];

const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
const shortYear = new Intl.DateTimeFormat("id-ID", { year: "numeric" });

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function EmptyTray() {
  return (
    <svg
      viewBox="0 0 340 240"
      role="img"
      aria-label="Ilustrasi amplop terbuka dengan tangkai daun"
      className="h-auto w-full max-w-[300px]"
    >
      <rect
        x="74"
        y="46"
        width="196"
        height="130"
        rx="3"
        fill="var(--color-dash-paper)"
        stroke="var(--color-dash-border)"
        strokeWidth="1.4"
        transform="rotate(-4 172 111)"
      />
      <path
        d="M100 82h92M100 102h68"
        stroke="var(--color-dash-border)"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform="rotate(-4 172 111)"
      />
      <path
        d="M48 110h244v90H48z"
        fill="var(--color-dash-mint)"
        stroke="var(--color-dash-teal-700)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m48 110 122 69 122-69M48 200l88-67M292 200l-88-67"
        fill="none"
        stroke="var(--color-dash-teal-700)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M198 110c9-33 32-56 60-68"
        fill="none"
        stroke="var(--color-dash-clay)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M226 84c-14-2-24-10-28-23 14 1 25 9 28 23ZM243 62c2-13 10-23 23-28 1 14-8 25-23 28Z"
        fill="var(--color-dash-sage)"
        stroke="var(--color-dash-teal-700)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect
        x="214"
        y="124"
        width="48"
        height="44"
        rx="2"
        fill="none"
        stroke="var(--color-dash-clay)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        transform="rotate(4 238 146)"
      />
      <path
        d="M228 142h20M234 152h14"
        stroke="var(--color-dash-clay)"
        strokeWidth="1.2"
        strokeLinecap="round"
        transform="rotate(4 238 146)"
      />
    </svg>
  );
}

export default async function PesanPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireRole("super_admin", "admin_katalog");

  const { status: requested } = await searchParams;
  const status = requested === "unread" ? "unread" : "all";

  const prisma = getPrisma();
  const [messages, total, unread] = await Promise.all([
    prisma.contactMessage.findMany({
      where: status === "unread" ? { read: false } : undefined,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        message: true,
        read: true,
        createdAt: true,
      },
    }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
  ]);

  const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <header className="skin-fade flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs text-dash-muted">{todayLabel}</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,5vw,3.9rem)] leading-[0.92] tracking-tight text-dash-strong">
            Pesan masuk.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
            Surat dari formulir kontak situs. Balas lewat email, lalu tandai sudah dibaca setelah
            ditangani.
          </p>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <p className="hidden max-w-[9.5rem] text-right text-xs leading-relaxed text-dash-muted sm:block">
            {unread > 0
              ? `${unread} surat menunggu balasan.`
              : "Semua surat sudah dibuka."}
          </p>
          <div
            role="img"
            aria-label={`${unread} dari ${total} pesan belum dibaca`}
            className="flex size-24 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border border-dashed border-dash-clay/55 bg-dash-warning-bg/60 text-center sm:size-28"
          >
            <span
              aria-hidden="true"
              className="font-display text-4xl leading-none tabular-nums text-dash-chip-text sm:text-5xl"
            >
              {unread}
            </span>
            <span
              aria-hidden="true"
              className="mt-1.5 text-[10px] leading-none text-dash-chip-text/90"
            >
              belum dibaca
            </span>
          </div>
        </div>
      </header>

      <nav
        aria-label="Filter pesan"
        className="mt-7 flex flex-wrap items-end justify-between gap-3 border-b border-dash-border"
      >
        <div className="flex gap-7">
          <Link
            href="/dashboard/pesan"
            aria-current={status === "all" ? "page" : undefined}
            className={`${tabBase} ${
              status === "all"
                ? "border-dash-teal-600 font-medium text-dash-strong"
                : "border-transparent text-dash-body hover:text-dash-strong"
            }`}
          >
            Semua
            <span className="text-xs tabular-nums text-dash-muted">{total}</span>
          </Link>
          <Link
            href="/dashboard/pesan?status=unread"
            aria-current={status === "unread" ? "page" : undefined}
            className={`${tabBase} ${
              status === "unread"
                ? "border-dash-teal-600 font-medium text-dash-strong"
                : "border-transparent text-dash-body hover:text-dash-strong"
            }`}
          >
            Belum dibaca
            <span className="text-xs tabular-nums text-dash-muted">{unread}</span>
          </Link>
        </div>
        {messages.length > 0 && (
          <p className="hidden pb-3 text-xs text-dash-muted sm:block">Terbaru di atas.</p>
        )}
      </nav>

      {messages.length === 0 ? (
        <section className="mt-8 border border-dashed border-dash-border bg-dash-paper/70">
          <div className="grid items-center gap-8 p-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:p-10">
            <div className="flex justify-center">
              <EmptyTray />
            </div>
            <div>
              <h2 className="font-display text-[clamp(2rem,3.5vw,2.8rem)] leading-[1] tracking-tight text-dash-strong">
                {status === "unread" ? "Tidak ada yang belum dibaca." : "Kotak masuk masih tenang."}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-dash-body">
                {status === "unread"
                  ? "Semua surat sudah dibuka. Pilih Semua untuk melihat riwayat lengkap."
                  : "Belum ada pesan dari formulir kontak. Begitu ada yang mengirim, suratnya akan tampil di sini."}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  href={status === "unread" ? "/dashboard/pesan" : "/kontak"}
                  className="flex h-11 items-center bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  {status === "unread" ? "Lihat semua pesan" : "Buka formulir kontak"}
                </Link>
                <Link
                  href="/dashboard"
                  className="flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  Kembali ke ringkasan
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {messages.map((message, index) => (
            <article key={message.id}>
              <Link
                href={`/dashboard/pesan/${message.id}`}
                className={`group flex h-full flex-col border bg-dash-paper p-5 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 ${
                  message.read
                    ? "border-dash-border hover:border-dash-teal-600/40"
                    : "border-dash-clay/45 hover:border-dash-clay"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full border font-display text-lg leading-none ${
                      monogramTones[index % monogramTones.length]
                    }`}
                  >
                    {initialsOf(message.name)}
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p
                      className={`truncate font-display text-xl leading-tight text-dash-strong ${
                        message.read ? "" : "font-semibold"
                      }`}
                    >
                      {message.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-dash-muted">{message.email}</p>
                  </div>
                  <time
                    dateTime={message.createdAt.toISOString()}
                    className="shrink-0 text-right text-[11px] leading-tight text-dash-muted"
                  >
                    <span className="block text-sm font-medium tabular-nums text-dash-body">
                      {shortDate.format(message.createdAt)}
                    </span>
                    <span className="mt-0.5 block">{shortYear.format(message.createdAt)}</span>
                    {!message.read && (
                      <span className="mt-1.5 block font-medium text-dash-chip-text">
                        Belum dibaca
                      </span>
                    )}
                  </time>
                </div>

                <p className="mt-4 line-clamp-4 flex-1 break-words whitespace-pre-line text-sm leading-relaxed text-dash-body">
                  {message.message}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-dash-border pt-3 text-xs">
                  <span className="min-w-0 truncate text-dash-muted">
                    {message.phone ?? "Hanya lewat email"}
                  </span>
                  <span className="shrink-0 font-medium text-dash-teal-700">Buka</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {messages.length > 0 && (
        <p className="mt-6 border-t border-dash-border pt-4 text-xs text-dash-muted">
          {status === "unread"
            ? `${messages.length} surat belum dibaca.`
            : `${total} surat tersimpan, ${unread} belum dibaca.`}
        </p>
      )}
    </main>
  );
}
