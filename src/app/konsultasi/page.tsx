import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import ConsultationForm from "./consultation-form";

export const metadata: Metadata = {
  title: "Konsultasi kulit · NaturaSkin",
  description:
    "Ceritakan jenis kulit dan keluhanmu lewat formulir konsultasi demo NaturaSkin. Masukan bersifat edukasi umum, bukan diagnosis dokter.",
  alternates: { canonical: "/konsultasi" },
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

export default function KonsultasiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Remah roti"
            className="text-[11px] uppercase tracking-[0.14em] text-skin-muted"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-skin-body">
                Konsultasi
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className={eyebrow}>Konsultasi</p>
              <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
                Mulai dari kulitmu, bukan dari tren.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                Ceritakan jenis kulit, keluhan utama, dan rutinitas yang sedang kamu jalankan.
                Tim demo akan membaca ceritamu sebagai bahan edukasi umum, bukan diagnosis.
              </p>
            </div>

            <div className="rounded-xl border border-skin-line bg-skin-sand p-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-olive">
                Bukan layanan medis
              </p>
              <p className="mt-2 text-sm leading-relaxed text-skin-body">
                Formulir ini tidak menggantikan pemeriksaan dokter. Untuk nyeri, infeksi, atau
                reaksi alergi, temui dokter kulit atau layanan kesehatan terdekat.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <section
              aria-labelledby="formulir-konsultasi"
              className="rounded-xl border border-skin-line bg-skin-shell p-5 sm:p-8"
            >
              <h2
                id="formulir-konsultasi"
                className="font-display text-2xl leading-tight text-skin-olive"
              >
                Formulir konsultasi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-skin-body">
                Isi data yang kamu nyaman membagikannya. Jawaban masuk ke dashboard situs demo.
              </p>
              <div className="mt-6">
                <ConsultationForm />
              </div>
            </section>

            <aside className="space-y-4">
              <section className="rounded-xl border border-skin-line bg-skin-shell p-5 sm:p-6">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
                  Yang membantu kami membaca
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-skin-body">
                  {[
                    "Jenis kulit saat ini dan bagaimana perubahannya akhir-akhir ini.",
                    "Keluhan utama: jerawat, kusam, kekeringan, atau kemerahan.",
                    "Produk yang sudah dipakai, termasuk pembersih dan tabir surya.",
                    "Reaksi yang pernah muncul setelah memakai produk tertentu.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-skin-olive"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-skin-line bg-skin-sand p-5 sm:p-6">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
                  Batasan formulir
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-skin-body">
                  <li>Tidak ada diagnosis, resep, atau janji hasil perawatan.</li>
                  <li>Tidak ada janji waktu balasan; situs ini hanya demo.</li>
                  <li>Jangan mengirim foto wajah, data medis, atau data sensitif lain.</li>
                </ul>
              </section>

              <section className="rounded-xl bg-skin-olive p-5 text-skin-cream sm:p-6">
                <h2 className="font-display text-2xl leading-tight">
                  Sudah tahu yang dicari?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-skin-cream/85">
                  Baca komposisi dan cara pakai di halaman produk sebelum menulis konsultasi.
                </p>
                <Link
                  href="/produk"
                  className={`mt-5 inline-flex min-h-11 items-center rounded-full bg-skin-cream px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
                >
                  Lihat produk
                </Link>
              </section>
            </aside>
          </div>

          <p className="mt-10 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Cerita yang dikirim disimpan di database demo,
            tidak dikirim ke tenaga medis, dan tidak dipakai sebagai nasihat medis.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
