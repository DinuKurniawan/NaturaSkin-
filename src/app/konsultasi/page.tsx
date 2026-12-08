import type { Metadata } from "next";
import Image from "next/image";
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

const focusLight =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-cream";

const note =
  "border border-skin-line bg-skin-shell shadow-[0_30px_80px_-50px_rgba(32,42,24,0.55)]";

const helps = [
  "Jenis kulit saat ini dan perubahannya akhir-akhir ini.",
  "Keluhan utama: jerawat, kusam, kekeringan, atau kemerahan.",
  "Produk yang sudah dipakai, dari pembersih sampai tabir surya.",
  "Reaksi yang pernah muncul setelah memakai produk tertentu.",
];

export default function KonsultasiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-skin-olive-deep text-skin-cream">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:pb-24 lg:pt-8">
            <nav aria-label="Remah roti">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-skin-cream/60">
                <li>
                  <Link
                    href="/"
                    className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-cream hover:underline ${focusLight}`}
                  >
                    Beranda
                  </Link>
                </li>
                <li aria-hidden="true" className="text-skin-cream/35">
                  /
                </li>
                <li aria-current="page" className="text-skin-cream/85">
                  Konsultasi
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid gap-12 lg:mt-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
              <div className="skin-fade">
                <p className="text-sm text-skin-cream/65">Konsultasi kulit</p>
                <h1 className="mt-4 font-display text-[clamp(3.2rem,8vw,7rem)] font-medium leading-[0.92] tracking-[-0.02em]">
                  Mulai dari
                  <br />
                  kulitmu.
                </h1>
                <p className="mt-7 max-w-md text-base leading-relaxed text-skin-cream/75">
                  Ceritakan jenis kulit, keluhan utama, dan rutinitas yang sedang kamu jalankan.
                  Kami membaca ceritamu sebagai bahan edukasi umum, bukan diagnosis.
                </p>

                <aside className="relative mt-9 max-w-sm -rotate-1 bg-skin-cream p-5 text-skin-ink shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]">
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-10 h-6 w-24 -rotate-2 bg-skin-cream/45"
                  />
                  <p className="font-display text-2xl leading-tight text-skin-olive">
                    Bukan layanan medis.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-skin-body">
                    Formulir ini tidak menggantikan pemeriksaan dokter. Untuk nyeri, infeksi, atau
                    reaksi alergi, temui dokter kulit atau layanan kesehatan terdekat.
                  </p>
                </aside>

                <a
                  href="#formulir"
                  className={`mt-8 inline-flex min-h-12 items-center rounded-full bg-skin-cream px-7 text-sm font-medium text-skin-olive-deep transition-colors hover:bg-skin-sage ${focusLight}`}
                >
                  Isi formulir konsultasi
                </a>
              </div>

              <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:gap-7">
                <figure className="skin-pin-drop mt-8 -rotate-2 bg-skin-cream p-2 pb-1 text-skin-ink shadow-[0_24px_50px_-30px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none lg:mt-14">
                  <Image
                    src="/images/stock/slide-02.jpg"
                    alt="Botol serum pipet di atas meja dengan bayangan dedaunan"
                    width={1200}
                    height={1598}
                    priority
                    className="h-auto w-full"
                    sizes="(max-width: 1024px) 42vw, 300px"
                  />
                  <figcaption className="px-1 pb-2 pt-3 font-display text-[15px] italic leading-snug text-skin-body">
                    Serum, dua tetes sebelum tidur.
                  </figcaption>
                </figure>

                <figure
                  className="skin-pin-drop rotate-[1.5deg] bg-skin-cream p-2 pb-1 text-skin-ink shadow-[0_24px_50px_-30px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none"
                  style={{ animationDelay: "140ms" }}
                >
                  <Image
                    src="/images/stock/slide-01.jpg"
                    alt="Tiga botol kaca amber dengan latar kipas kertas"
                    width={1200}
                    height={1800}
                    className="h-auto w-full"
                    sizes="(max-width: 1024px) 42vw, 300px"
                  />
                  <figcaption className="px-1 pb-2 pt-3 font-display text-[15px] italic leading-snug text-skin-body">
                    Tiga botol, satu meja.
                  </figcaption>
                </figure>
              </div>
            </div>

            <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-2 border-t border-skin-cream/15 pt-5 text-sm text-skin-cream/60 lg:mt-20">
              <li>Bukan diagnosis</li>
              <li>Bukan resep</li>
              <li>Tanpa janji hasil</li>
            </ul>
          </div>
        </section>

        <section id="formulir" className="scroll-mt-28 px-4 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <aside className="self-start">
              <h2 className="font-display text-4xl leading-[1.05] text-skin-olive sm:text-5xl">
                Sebelum menulis.
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-skin-body">
                Tidak ada jawaban benar. Tulis apa adanya, sesuai yang kamu ingat dan rasakan.
              </p>

              <figure className="mt-8 max-w-sm bg-skin-shell p-2 pb-1 shadow-[0_24px_60px_-45px_rgba(32,42,24,0.7)]">
                <Image
                  src="/images/stock/lifestyle-marble.jpg"
                  alt="Meja marmer dengan serum dan alat pijat wajah, seseorang duduk di belakangnya"
                  width={1200}
                  height={1800}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 90vw, 380px"
                />
                <figcaption className="px-1 pb-2 pt-3 font-display text-[15px] italic leading-snug text-skin-body">
                  Meja konsultasi, bukan ruang periksa.
                </figcaption>
              </figure>

              <div className="mt-9 max-w-sm border-l-2 border-skin-olive pl-5">
                <h3 className="font-display text-2xl leading-tight text-skin-olive">
                  Yang membantu kami membaca
                </h3>
                <ul className="mt-3 divide-y divide-skin-line">
                  {helps.map((item) => (
                    <li key={item} className="py-3 text-sm leading-relaxed text-skin-body">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 max-w-sm text-sm leading-relaxed text-skin-muted">
                Untuk nyeri, infeksi, atau reaksi alergi berat, hentikan produk dan temui dokter
                kulit atau layanan kesehatan terdekat.
              </p>
            </aside>

            <div>
              <section
                aria-labelledby="formulir-konsultasi"
                className={`${note} p-6 sm:p-9 lg:p-10`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2
                    id="formulir-konsultasi"
                    className="font-display text-4xl leading-none text-skin-olive sm:text-5xl"
                  >
                    Formulir konsultasi
                  </h2>
                  <p className="text-xs text-skin-muted">* wajib diisi</p>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body">
                  Isi data yang kamu nyaman membagikannya. Jawaban masuk ke dashboard situs demo.
                </p>

                <ConsultationForm />
              </section>

              <p className="mt-5 max-w-2xl px-1 text-xs leading-relaxed text-skin-muted">
                Halaman ini bagian dari situs demo. Cerita yang dikirim disimpan di database demo,
                tidak dikirim ke tenaga medis, dan tidak dipakai sebagai nasihat medis.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-skin-sage">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
              <div>
                <h2 className="max-w-md font-display text-4xl leading-[0.98] text-skin-olive sm:text-5xl">
                  Sudah tahu yang dicari?
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-skin-body">
                  Baca komposisi dan cara pakai sebelum menulis konsultasi.
                </p>
              </div>

              <nav aria-label="Bacaan sebelum konsultasi">
                <ul className="divide-y divide-skin-olive/20 border-y border-skin-olive/20">
                  {[
                    { href: "/produk", label: "Lihat semua produk", detail: "Bahan, nomor izin, cara pakai" },
                    { href: "/panduan", label: "Baca panduan pagi dan malam", detail: "Urutan produk dari tekstur paling ringan" },
                    { href: "/kontak", label: "Kirim pertanyaan lain", detail: "Stok, pesanan, atau kerja sama" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`group flex min-h-20 items-center justify-between gap-6 py-4 ${focus}`}
                      >
                        <span>
                          <span className="block text-base font-medium text-skin-olive transition-colors group-hover:text-skin-olive-deep">
                            {link.label}
                          </span>
                          <span className="mt-1 block text-sm text-skin-body">{link.detail}</span>
                        </span>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="size-5 shrink-0 text-skin-olive transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
