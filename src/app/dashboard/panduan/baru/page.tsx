import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { requireRole } from "@/lib/auth-guard";
import ArticleForm from "../article-form";

export const metadata: Metadata = {
  title: "Tambah panduan · Dashboard",
};

export const instant = false;

export default async function PanduanBaruPage() {
  await io();
  await requireRole("super_admin", "content_writer");

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/panduan"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke skin guide
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Tambah panduan atau artikel
      </h1>
      <p className="mt-1 text-sm text-dash-body">
        Tulis materi edukasi umum. Hindari klaim medis, angka hasil uji, atau testimoni yang belum
        terverifikasi.
      </p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <ArticleForm />
      </div>
    </main>
  );
}
