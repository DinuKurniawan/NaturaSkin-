import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import TestimonialForm from "../testimonial-form";

export const metadata: Metadata = {
  title: "Tambah testimoni · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

export default async function TestimoniBaruPage() {
  await requireRole("super_admin", "content_writer");

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/testimoni"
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
        Kembali ke testimoni
      </Link>

      <header className="skin-fade mt-4">
        <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-medium tracking-[-0.02em] text-dash-strong">
          Testimoni baru
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-dash-body">
          Satu catatan, satu pin di papan cerita. Tulis apa adanya dari pengulas; simpan sebagai
          draft dulu, tayangkan setelah izin dan isinya diperiksa.
        </p>
      </header>

      <div className="mt-8 rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
        <TestimonialForm />
      </div>
    </main>
  );
}
