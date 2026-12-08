import type { Metadata } from "next";
import { requireSuperAdmin } from "@/lib/auth-guard";
import SettingsNav from "./settings-nav";

export const metadata: Metadata = {
  title: "Pengaturan · Dashboard",
};

export const instant = false;

export default async function PengaturanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireSuperAdmin();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Pengaturan</h1>
      <p className="mt-1 text-sm text-dash-body">
        Data kontak publik, akses tim, dan integrasi mesin pencari.
      </p>

      <SettingsNav />

      <div className="mt-6">{children}</div>
    </main>
  );
}
