"use client";

import DashboardRouteError from "@/app/dashboard/route-error";

export default function PesanError({ reset }: { error: Error; reset: () => void }) {
  return (
    <DashboardRouteError
      title="Pesan gagal dimuat."
      message="Dashboard tidak bisa mengambil surat dari database. Coba lagi; pesan yang sudah tersimpan tidak hilang."
      reset={reset}
    />
  );
}
