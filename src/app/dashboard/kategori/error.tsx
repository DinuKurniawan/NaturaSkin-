"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function KategoriError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Kategori gagal dimuat"
      message="Data kategori tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
