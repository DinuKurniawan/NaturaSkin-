import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import TestimonialForm from "../testimonial-form";

export const metadata: Metadata = {
  title: "Tambah testimoni · Dashboard",
};

export const instant = false;

export default async function TestimoniBaruPage() {
  await requireRole("super_admin", "content_writer");

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/testimoni"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke testimoni
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Tambah testimoni
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Simpan sebagai draft dulu, tayangkan setelah izin dan isinya diperiksa.
      </p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <TestimonialForm />
      </div>
    </main>
  );
}
