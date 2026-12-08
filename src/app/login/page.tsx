import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Masuk · Company Profile",
  description: "Masuk ke akun Company Profile.",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-white font-sans text-pub-text [color-scheme:light] lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-pub-indigo-500 via-pub-indigo-700 to-pub-indigo-900 p-12 text-white lg:flex">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-pub-indigo-200">
          Company Profile
        </p>

        <div>
          <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight">
            Satu tempat untuk tim, klien, dan pekerjaan Anda.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-pub-indigo-100">
            Masuk untuk mengelola penawaran, proyek, dan laporan perusahaan.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-pub-indigo-100">
            <li>Kelola proyek dan tenggat dalam satu dasbor.</li>
            <li>Pantau laporan tim tanpa spreadsheet terpisah.</li>
            <li>Akses dokumen klien dengan aman.</li>
          </ul>
        </div>

        <p className="text-xs text-pub-indigo-200">© 2026 Company Profile</p>
      </aside>

      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-pub-indigo-500 lg:hidden">
            Company Profile
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-pub-text">
            Masuk ke akun Anda
          </h1>
          <p className="mt-2 text-sm text-pub-body">
            Gunakan email kantor yang terdaftar.
          </p>

          <LoginForm />

          <p className="mt-8 text-sm text-pub-body">
            Belum punya akses?{" "}
            <a
              href="mailto:admin@perusahaan.com"
              className="font-medium text-pub-indigo-500 underline underline-offset-4 hover:text-pub-indigo-600"
            >
              Hubungi admin
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
