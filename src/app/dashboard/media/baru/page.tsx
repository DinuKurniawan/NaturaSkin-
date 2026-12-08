import type { Metadata } from "next";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import MediaForm from "../media-form";

export const metadata: Metadata = {
  title: "Tambah media · Dashboard",
};

export const instant = false;

export default async function MediaBaruPage() {
  await requireRole("super_admin", "content_writer");

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/media"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke media
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Tambah media atau awards
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Isi data sesuai sumbernya. Simpan sebagai draft sampai tautannya diperiksa.
      </p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <MediaForm />
      </div>
    </main>
  );
}
