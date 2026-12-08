import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Tentang kami · NaturaSkin",
  description:
    "Profil perusahaan demo NaturaSkin: cerita merek, visi dan misi, cara kerja formulasi, serta profil tim contoh. Seluruh isi adalah data demo.",
  alternates: { canonical: "/tentang" },
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

const values = [
  {
    title: "Komposisi ditulis apa adanya",
    body: "Setiap halaman produk memuat bahan utama, komposisi, dan cara pakai. Tidak ada bahan yang disembunyikan di balik istilah pemasaran.",
  },
  {
    title: "Rutinitas sesederhana mungkin",
    body: "Kami mulai dari pembersih, pelembap, dan tabir surya. Produk tambahan hanya masuk bila ada alasan yang bisa dijelaskan.",
  },
  {
    title: "Kemasan yang tidak dibuang percuma",
    body: "Botol kaca dan wadah isi ulang dipilih agar bisa dipakai lagi. Klaim lingkungan di situs ini masih contoh dan belum diaudit pihak ketiga.",
  },
];

const steps = [
  {
    step: "01",
    title: "Mulai dari kebutuhan harian",
    body: "Brief formulasi dibuat dari pertanyaan yang paling sering muncul di formulir kontak: kulit kering, kulit berminyak, dan rutinitas pemula.",
  },
  {
    step: "02",
    title: "Pilih bahan yang bisa dijelaskan",
    body: "Setiap bahan punya alasan pemakaian dan kadar yang dicantumkan. Bila alasannya lemah, bahan itu tidak dipakai.",
  },
  {
    step: "03",
    title: "Uji tekstur dan cara pakai",
    body: "Uji pemakaian di tim demo menilai tekstur, aroma, dan kemudahan mengikuti urutan pemakaian, bukan janji hasil medis.",
  },
  {
    step: "04",
    title: "Tulis petunjuk yang bisa diikuti",
    body: "Label dan halaman produk memakai kalimat sederhana: berapa banyak, kapan, dan setelah produk apa.",
  },
];

const team = [
  {
    name: "Alya Prameswari",
    role: "Pendiri dan penulis formulasi",
    bio: "Latar contoh: kimia kosmetik dan penulisan komposisi. Menulis setiap daftar bahan yang tayang di katalog demo.",
  },
  {
    name: "Bimo Hartono",
    role: "Kepala produksi",
    bio: "Latar contoh: produksi kosmetik skala kecil. Mengurus batch, kemasan isi ulang, dan catatan produksi.",
  },
  {
    name: "Citra Larasati",
    role: "Edukasi pelanggan",
    bio: "Latar contoh: apoteker dan edukasi perawatan kulit. Menyusun panduan pemakaian dan jawaban konsultasi umum.",
  },
];

export default function TentangPage() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="px-4 py-10 sm:px-6 lg:py-16">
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
                  Tentang
                </li>
              </ol>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className={eyebrow}>Tentang kami</p>
                <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-skin-olive sm:text-5xl lg:text-6xl">
                  Perawatan harian, ditulis dengan jelas.
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                  NaturaSkin adalah perusahaan profil dan katalog demo. Kami menulis bahan,
                  ukuran, dan cara pakai secara terbuka, lalu membiarkan pembaca memutuskan
                  sendiri produk yang masuk rutinitasnya.
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                  Nama, tokoh, angka, dan foto di halaman ini adalah data contoh untuk
                  memperlihatkan bentuk situs. Tidak ada sertifikasi, izin edar, atau hasil uji
                  nyata di baliknya.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  <Link
                    href="/produk"
                    className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
                  >
                    Lihat katalog
                  </Link>
                  <Link
                    href="/konsultasi"
                    className={`inline-flex min-h-11 items-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
                  >
                    Tulis konsultasi
                  </Link>
                </div>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-skin-sand lg:aspect-auto lg:h-[560px]">
                <Image
                  src="/images/stock/lifestyle-marble.jpg"
                  alt="Ilustrasi meja marmer dengan botol serum, foto stok contoh"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-skin-shell/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-body">
                  Foto contoh
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="cerita" className="border-y border-skin-line bg-skin-shell">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
            <div>
              <p className={eyebrow}>Cerita</p>
              <h2
                id="cerita"
                className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
              >
                Bermula dari daftar bahan yang sulit dibaca.
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-skin-body sm:text-base">
              <p>
                Cerita demo ini dimulai dari satu keluhan sederhana: daftar bahan di kemasan
                terlalu kecil, terlalu panjang, dan terlalu banyak singkatan. Pembeli akhirnya
                menebak-nebak sendiri produk mana yang cocok.
              </p>
              <p>
                NaturaSkin mengambil arah sebaliknya. Komposisi ditulis utuh, kadar utama
                dicantumkan, dan setiap produk punya halaman cara pakai sendiri. Bahasa pemasaran
                dibuat seminimal mungkin agar informasi yang tersisa bisa diperiksa.
              </p>
              <p>
                Sampai di sini, semuanya masih berupa situs contoh. Tidak ada pabrik, tim, atau
                produk nyata di balik nama NaturaSkin. Ganti seluruh isi halaman ini dengan
                profil perusahaan yang sebenarnya sebelum dipakai publik.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="nilai" className="px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <p className={eyebrow}>Yang kami jaga</p>
            <h2
              id="nilai"
              className="mt-3 max-w-2xl font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
            >
              Tiga hal yang tidak kami tawar.
            </h2>

            <ul className="mt-9 grid gap-5 md:grid-cols-3">
              {values.map((value, index) => (
                <li
                  key={value.title}
                  className="rounded-xl border border-skin-line bg-skin-shell p-6"
                >
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-2xl leading-snug text-skin-olive">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-skin-body">{value.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="visi-misi" className="bg-skin-sand px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <div className="rounded-xl bg-skin-olive p-7 text-skin-cream sm:p-9">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-skin-cream/70">
                Visi
              </p>
              <h2 id="visi-misi" className="mt-4 font-display text-3xl leading-tight">
                Perawatan kulit yang bisa dipahami sebelum dibeli.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-skin-cream/85">
                Kami ingin informasi produk yang lengkap menjadi standar, bukan keunggulan.
                Pembeli tidak perlu menebak isi kemasan atau cara pakai.
              </p>
            </div>

            <div className="rounded-xl border border-skin-line bg-skin-shell p-7 sm:p-9">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-skin-body">
                Misi
              </p>
              <ul className="mt-4 space-y-4 text-sm leading-relaxed text-skin-body">
                {[
                  "Menulis komposisi dan kadar bahan utama di setiap halaman produk.",
                  "Menyusun urutan pemakaian yang bisa diikuti pemula tanpa istilah rumit.",
                  "Membuka jalur tanya lewat formulir konsultasi umum, dengan batas yang jelas.",
                  "Memakai kemasan yang bisa dipakai ulang selama biayanya masuk akal.",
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
            </div>
          </div>
        </section>

        <section aria-labelledby="cara-kerja" className="px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className={eyebrow}>Cara kerja</p>
                <h2
                  id="cara-kerja"
                  className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                >
                  Dari brief sampai petunjuk pakai.
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-skin-body">
                  Alur di bawah menggambarkan proses yang ingin kami tampilkan. Angka dan tahapan
                  adalah contoh, bukan catatan produksi nyata.
                </p>
              </div>

              <ol className="divide-y divide-skin-line border-y border-skin-line">
                {steps.map((step) => (
                  <li key={step.step} className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]">
                    <span className="font-display text-2xl text-skin-olive/50">{step.step}</span>
                    <div>
                      <h3 className="text-base font-medium text-skin-ink">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-skin-body">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="tim" className="border-t border-skin-line bg-skin-shell">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={eyebrow}>Tim</p>
                <h2
                  id="tim"
                  className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                >
                  Orang di balik formulasi.
                </h2>
              </div>
              <p className="max-w-sm rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
                Nama, peran, dan latar belakang di bawah adalah profil contoh. Ganti dengan tim
                nyata sebelum situs dipakai publik.
              </p>
            </div>

            <ul className="mt-9 grid gap-5 md:grid-cols-3">
              {team.map((person) => (
                <li
                  key={person.name}
                  className="rounded-xl border border-skin-line bg-skin-cream p-6"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-full bg-skin-sage font-display text-xl text-skin-olive"
                  >
                    {person.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <h3 className="mt-5 text-base font-medium text-skin-ink">{person.name}</h3>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-skin-muted">
                    {person.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-skin-body">{person.bio}</p>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-skin-muted">
                    Profil contoh
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-xl bg-skin-sage p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-display text-3xl leading-tight text-skin-olive">
                Kenali produknya dulu.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-skin-body">
                Baca komposisi dan cara pakai, lalu tulis pertanyaan yang masih tersisa.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/produk"
                className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
              >
                Lihat produk
              </Link>
              <Link
                href="/kontak"
                className={`inline-flex min-h-11 items-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-shell ${focus}`}
              >
                Hubungi kami
              </Link>
            </div>
          </div>
        </section>

        <p className="mx-auto max-w-7xl px-4 pb-12 text-xs leading-relaxed text-skin-muted sm:px-6">
          Halaman ini bagian dari situs demo NaturaSkin. Profil, cerita, tim, dan klaim di
          dalamnya adalah data contoh, bukan pernyataan perusahaan nyata.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
