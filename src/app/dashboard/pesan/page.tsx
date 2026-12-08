import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { formatDateTime } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Pesan masuk · Dashboard",
};

export const instant = false;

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

  const filterBase =
    "inline-flex h-11 items-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Pesan masuk</h1>
      <p className="mt-1 text-sm text-dash-body">
        {total} pesan, {unread} belum dibaca. Pesan berasal dari formulir kontak situs.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/dashboard/pesan"
          aria-current={status === "all" ? "page" : undefined}
          className={`${filterBase} ${
            status === "all"
              ? "bg-dash-teal-500 text-white hover:bg-dash-teal-600"
              : "border border-dash-border bg-white text-dash-body hover:bg-dash-teal-50 hover:text-dash-text"
          }`}
        >
          Semua ({total})
        </Link>
        <Link
          href="/dashboard/pesan?status=unread"
          aria-current={status === "unread" ? "page" : undefined}
          className={`${filterBase} ${
            status === "unread"
              ? "bg-dash-teal-500 text-white hover:bg-dash-teal-600"
              : "border border-dash-border bg-white text-dash-body hover:bg-dash-teal-50 hover:text-dash-text"
          }`}
        >
          Belum dibaca ({unread})
        </Link>
      </div>

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {messages.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-sm font-medium text-dash-text">
              {status === "unread" ? "Tidak ada pesan belum dibaca" : "Belum ada pesan"}
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-dash-body">
              {status === "unread"
                ? "Semua pesan sudah dibaca."
                : "Pertanyaan yang dikirim lewat formulir kontak akan muncul di sini."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-dash-border">
            {messages.map((message) => (
              <li key={message.id}>
                <Link
                  href={`/dashboard/pesan/${message.id}`}
                  className="flex flex-wrap items-start gap-3 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      {!message.read && (
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full bg-dash-sky"
                        />
                      )}
                      <span
                        className={`truncate text-sm text-dash-text ${
                          message.read ? "font-medium" : "font-semibold"
                        }`}
                      >
                        {message.name}
                      </span>
                      {!message.read && <span className="sr-only">Belum dibaca</span>}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-dash-muted">
                      {message.email}
                      {message.phone ? ` · ${message.phone}` : ""}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-dash-body">
                      {message.message}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-dash-muted">
                    {formatDateTime(message.createdAt)}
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
