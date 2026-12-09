"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function KonsultasiError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Kotak konsultasi gagal dimuat"
      message="Data konsultasi tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
