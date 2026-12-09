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
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/media"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke papan
      </Link>

      <header className="mt-2 max-w-2xl skin-fade">
        <h1 className="font-display text-[clamp(2.8rem,5vw,4rem)] leading-[0.85] font-medium tracking-[-0.03em] text-dash-strong">
          Pin baru
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-dash-body">
          Satu pin untuk satu liputan, penghargaan, atau kolaborasi. Isi sesuai sumbernya; pratinjau
          di samping mengikuti setiap perubahan.
        </p>
      </header>

      <div className="mt-8">
        <MediaForm />
      </div>
    </main>
  );
}
