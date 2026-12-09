"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function PanduanError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Skin guide gagal dimuat"
      message="Data panduan dan artikel tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
