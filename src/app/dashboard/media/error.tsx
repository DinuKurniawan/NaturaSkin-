"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function MediaError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Papan media gagal dimuat"
      message="Data liputan media tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
