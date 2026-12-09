"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function TestimoniError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Papan cerita gagal dimuat"
      message="Data testimoni tidak bisa diambil. Coba muat ulang; kalau tetap gagal, periksa koneksi database."
      reset={reset}
    />
  );
}
