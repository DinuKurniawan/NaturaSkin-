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
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="skin-fade">
        <p className="text-xs text-dash-muted">Meja kerja · pengaturan</p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,5vw,3.9rem)] leading-[0.92] tracking-tight text-dash-strong">
          Pengaturan.
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-dash-body">
          Data kontak publik, akses tim, dan integrasi mesin pencari.
        </p>
      </header>

      <SettingsNav />

      <div className="mt-6">{children}</div>
    </main>
  );
}
