"use client";

import Link from "next/link";

export default function TokoError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">
        Kanal pembelian gagal dimuat
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-dash-body">
        Terjadi kesalahan saat mengambil tautan toko. Coba muat ulang; kalau tetap gagal, periksa
        koneksi database.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-4 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Coba lagi
        </button>
        <Link
          href="/dashboard"
          className="flex h-11 items-center rounded-lg border border-dash-border px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Kembali ke ringkasan
        </Link>
      </div>
    </main>
  );
}
