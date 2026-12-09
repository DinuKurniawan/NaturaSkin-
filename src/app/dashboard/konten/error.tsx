"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function KontenError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Konten gagal dimuat"
      message="Data konten tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
