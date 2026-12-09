"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function PengaturanError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Pengaturan gagal dimuat"
      message="Data pengaturan tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
