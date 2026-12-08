import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PublishBadge from "@/components/publish-badge";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Testimoni · Dashboard",
};

export const instant = false;

export default async function TestimoniPage() {
  await requireRole("super_admin", "content_writer");

  const testimonials = await getPrisma().testimonial.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      detail: true,
      quote: true,
      rating: true,
      beforeUrl: true,
      afterUrl: true,
      published: true,
    },
  });

  const published = testimonials.filter((testimonial) => testimonial.published).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Testimoni</h1>
          <p className="mt-1 text-sm text-dash-body">
            {testimonials.length} testimoni, {published} tayang.
          </p>
        </div>
        <Link
          href="/dashboard/testimoni/baru"
          className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Tambah testimoni
        </Link>
      </div>

      <section className="mt-6 overflow-hidden rounded-lg border border-dash-border bg-white">
        {testimonials.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">
            Belum ada testimoni. Tambahkan cerita asli pengulas, bukan contoh.
          </p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {testimonials.map((testimonial) => (
              <li key={testimonial.id}>
                <Link
                  href={`/dashboard/testimoni/${testimonial.id}`}
                  className="flex flex-wrap items-center gap-4 px-4 py-4 transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-teal-600"
                >
                  {testimonial.beforeUrl || testimonial.afterUrl ? (
                    <span className="flex shrink-0 gap-1">
                      {[testimonial.beforeUrl, testimonial.afterUrl].map((url, index) =>
                        url ? (
                          <Image
                            key={index}
                            src={url}
                            alt=""
                            width={56}
                            height={56}
                            className="size-14 rounded-md border border-dash-border object-cover"
                          />
                        ) : null,
                      )}
                    </span>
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
                        <path d="M8 7H5a2 2 0 0 0-2 2v4h5V7Zm0 6v5H3M19 7h-3a2 2 0 0 0-2 2v4h5V7Zm0 6v5h-5" />
                      </svg>
                    </span>
                  )}

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-dash-text">
                      {testimonial.name}
                    </span>
                    {testimonial.detail && (
                      <span className="block truncate text-xs text-dash-muted">
                        {testimonial.detail}
                      </span>
                    )}
                    <span className="mt-1 line-clamp-2 block text-sm text-dash-body">
                      {testimonial.quote}
                    </span>
                  </span>

                  <span className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                    {testimonial.rating !== null && (
                      <span className="text-xs text-dash-muted">
                        Rating {testimonial.rating}/5
                      </span>
                    )}
                    <PublishBadge published={testimonial.published} />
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
