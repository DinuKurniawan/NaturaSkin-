"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function TokoError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Kanal toko gagal dimuat"
      message="Tautan toko tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
