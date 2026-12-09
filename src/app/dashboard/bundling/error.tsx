"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function BundlingError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Paket gagal dimuat"
      message="Data paket bundling dan produk tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
