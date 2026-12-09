"use client";

import Link from "next/link";

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-medium tracking-[-0.02em] text-dash-strong">
        Ringkasan gagal dimuat
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-dash-body">
        Terjadi kesalahan saat mengambil data dashboard. Coba muat ulang; kalau tetap gagal,
        periksa koneksi database.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="flex h-11 items-center rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
        >
          Coba lagi
        </button>
        <Link
          href="/"
          className="flex h-11 items-center rounded-full border border-dash-border px-5 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
        >
          Buka situs publik
        </Link>
      </div>
    </main>
  );
}
