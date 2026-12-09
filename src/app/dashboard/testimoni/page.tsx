import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Testimoni · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

// Kertas dan sage bergantian supaya papan terasa seperti dinding pin, bukan tabel.
const tints = [
  "bg-dash-paper ring-dash-border/80",
  "bg-dash-sage ring-dash-teal-600/15",
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function Stars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`Nilai ${rating} dari 5`}
      className="flex gap-0.5 text-dash-teal-600"
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <svg
          key={value}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-3.5 ${value <= rating ? "fill-current" : "fill-dash-border"}`}
        >
          <path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7L12 3Z" />
        </svg>
      ))}
    </span>
  );
}

function Status({ published }: { published: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-dash-muted">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          published ? "bg-dash-success" : "bg-dash-neutral"
        }`}
      />
      {published ? "Tayang" : "Draft"}
    </span>
  );
}

type TestimonialCard = {
  id: string;
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
  beforeUrl: string | null;
  afterUrl: string | null;
  published: boolean;
};

function TestimonialPin({
  testimonial,
  index,
}: {
  testimonial: TestimonialCard;
  index: number;
}) {
  const photos = [
    { url: testimonial.beforeUrl, label: "Sebelum" },
    { url: testimonial.afterUrl, label: "Sesudah" },
  ].filter((photo): photo is { url: string; label: string } => Boolean(photo.url));
  const frame = photos.length > 1 ? "aspect-[4/5]" : "aspect-[4/3]";

  return (
    <li className="mb-4 break-inside-avoid sm:mb-5">
      <Link
        href={`/dashboard/testimoni/${testimonial.id}`}
        className={`group block rounded-[26px] ${focus}`}
      >
        <article
          className={`overflow-hidden rounded-[26px] shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] ring-1 transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_20px_45px_-30px_rgba(32,42,24,0.45)] group-hover:ring-dash-teal-600/40 ${
            tints[index % tints.length]
          }`}
        >
          {photos.length > 0 && (
            <div
              className={`grid gap-2 p-2.5 pb-0 ${
                photos.length > 1 ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {photos.map((photo) => (
                <figure
                  key={photo.label}
                  className={`relative overflow-hidden rounded-[18px] bg-dash-subpanel ring-1 ring-dash-border/60 ${frame}`}
                >
                  {/* Foto unggahan tampil utuh di dalam bingkai, tidak dipotong. */}
                  <Image
                    src={photo.url}
                    alt={`Foto ${photo.label.toLowerCase()} ${testimonial.name}`}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 640px) 45vw, 92vw"
                    className="object-contain p-2"
                  />
                  <figcaption className="absolute top-2 left-2 rounded-full bg-dash-paper/95 px-2 py-0.5 text-[10px] font-medium text-dash-body">
                    {photo.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              {testimonial.rating !== null ? (
                <Stars rating={testimonial.rating} />
              ) : (
                <span
                  aria-hidden="true"
                  className="font-display text-3xl leading-none text-dash-teal-600/25"
                >
                  &ldquo;
                </span>
              )}
              <Status published={testimonial.published} />
            </div>

            <blockquote className="mt-4 font-display text-[1.35rem] leading-[1.3] text-dash-strong sm:text-[1.5rem]">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-5 flex items-center gap-3 border-t border-dashed border-dash-teal-600/20 pt-4">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-dash-teal-600/10 font-display text-sm text-dash-teal-700"
              >
                {initials(testimonial.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-dash-text">
                  {testimonial.name}
                </span>
                <span className="block truncate text-xs text-dash-muted">
                  {testimonial.detail ?? "Pelanggan"}
                </span>
              </span>
            </div>
          </div>
        </article>
      </Link>
    </li>
  );
}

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
  const rated = testimonials.filter((testimonial) => testimonial.rating !== null);
  const average =
    rated.length > 0
      ? rated.reduce((sum, testimonial) => sum + (testimonial.rating ?? 0), 0) / rated.length
      : null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="border-b border-dash-border pb-7 sm:pb-8">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(3.5rem,6.5vw,5.5rem)] leading-[0.8] font-medium tracking-[-0.035em] text-dash-strong">
              Testimoni
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
              {testimonials.length > 0 ? (
                <>
                  {testimonials.length} catatan pelanggan, {published} tayang
                  {average !== null
                    ? `, rata-rata ${average.toFixed(1).replace(".", ",")} dari 5.`
                    : "."}
                </>
              ) : (
                "Belum ada catatan pelanggan."
              )}
            </p>
          </div>

          <Link
            href="/dashboard/testimoni/baru"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M8 3v10M3 8h10" />
            </svg>
            Tambah testimoni
          </Link>
        </div>
      </header>

      {testimonials.length === 0 ? (
        <section className="mt-8 rounded-[26px] border border-dashed border-dash-border bg-dash-paper/60 px-6 py-16 text-center sm:mt-10 sm:py-20">
          <p className="font-display text-3xl font-medium tracking-tight text-dash-strong sm:text-4xl">
            Papan masih kosong
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-dash-body">
            Catatan pertama akan tampil di sini seperti papan cerita: kutipan, rating, dan foto
            sebelum-sesudah yang utuh.
          </p>
        </section>
      ) : (
        <section aria-label="Papan testimoni" className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-medium text-dash-strong">Papan catatan</h2>
            <p className="text-xs text-dash-muted">Klik kartu untuk mengubah</p>
          </div>

          <ul className="mt-3 columns-1 gap-4 sm:mt-4 sm:columns-2 sm:gap-5 xl:columns-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialPin
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}

            <li className="mb-4 break-inside-avoid sm:mb-5">
              <aside className="rounded-[26px] bg-dash-teal-500 p-6 shadow-[0_1px_2px_rgb(32_42_24_/_0.06)] ring-1 ring-dash-teal-600 sm:p-7">
                <p className="font-display text-2xl leading-[1.25] text-dash-paper">
                  Tulis apa adanya, tayangkan setelah diperiksa.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-dash-paper/75">
                  Simpan sebagai draft sampai izin pengulas dan isinya selesai dicek. Foto
                  sebelum-sesudah hanya dipakai bila pengulas setuju.
                </p>
                <p className="mt-5 text-[11px] text-dash-paper/55">Panduan singkat</p>
              </aside>
            </li>
          </ul>
        </section>
      )}
    </main>
  );
}
