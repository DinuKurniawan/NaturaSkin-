"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function ProdukError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Katalog gagal dimuat"
      message="Data produk dan kategori tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
