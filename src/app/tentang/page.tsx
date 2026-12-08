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

const sectionLabel = "font-display text-2xl italic leading-none text-skin-body";

const contents = [
  { href: "#cerita", number: "01", label: "Cerita" },
  { href: "#prinsip", number: "02", label: "Prinsip" },
  { href: "#proses", number: "03", label: "Proses" },
  { href: "#tim", number: "04", label: "Tim" },
];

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

const mission = [
  "Menulis komposisi dan kadar bahan utama di setiap halaman produk.",
  "Menyusun urutan pemakaian yang bisa diikuti pemula tanpa istilah rumit.",
  "Membuka jalur tanya lewat formulir konsultasi umum, dengan batas yang jelas.",
  "Memakai kemasan yang bisa dipakai ulang selama biayanya masuk akal.",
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

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

export default function TentangPage() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-skin-line py-4">
            <nav aria-label="Remah roti" className="text-[11px] text-skin-muted">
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
            <p className="text-[11px] uppercase tracking-[0.16em] text-skin-muted">
              Profil perusahaan · Situs demo
            </p>
          </div>

          <div className="skin-fade grid gap-12 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16 lg:pt-14 lg:pb-24">
            <div className="flex flex-col justify-between">
              <div>
                <h1 className="font-display text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.86] tracking-[-0.02em] text-skin-olive">
                  Tentang
                  <br />
                  <span className="italic">NaturaSkin.</span>
                </h1>
                <p className="mt-9 max-w-xl border-l-2 border-skin-olive pl-5 text-lg leading-relaxed text-skin-body sm:text-xl">
                  NaturaSkin adalah perusahaan profil dan katalog demo. Kami menulis bahan,
                  ukuran, dan cara pakai secara terbuka, lalu membiarkan pembaca memutuskan
                  sendiri produk yang masuk rutinitasnya.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  href="/produk"
                  className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
                >
                  Lihat katalog
                </Link>
                <Link
                  href="/konsultasi"
                  className={`inline-flex min-h-11 items-center border-b border-skin-olive/30 text-sm text-skin-olive underline-offset-4 transition-colors hover:border-skin-olive hover:text-skin-olive-deep hover:underline ${focus}`}
                >
                  Tulis konsultasi
                </Link>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none lg:pt-8">
              <Image
                src="/images/stock/lifestyle-marble.jpg"
                alt="Foto stok contoh: botol serum di atas meja marmer dengan seseorang di latar belakang"
                width={1200}
                height={1800}
                priority
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 24rem, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-skin-line pt-2.5 text-[11px] uppercase tracking-[0.14em] text-skin-muted">
                <span>Rutinitas di meja rias</span>
                <span>Foto stok contoh</span>
              </figcaption>
            </figure>
          </div>

          <nav aria-label="Isi halaman" className="border-t border-skin-line">
            <ol className="grid grid-cols-2 lg:grid-cols-4">
              {contents.map((item) => (
                <li
                  key={item.href}
                  className="border-r border-b border-skin-line lg:border-b-0"
                >
                  <Link
                    href={item.href}
                    className={`flex min-h-16 items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-skin-shell ${focus}`}
                  >
                    <span className="font-display text-lg italic text-skin-muted">
                      {item.number}
                    </span>
                    <span className="text-sm font-medium text-skin-ink">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <section
          id="cerita"
          aria-labelledby="cerita-judul"
          className="mt-16 scroll-mt-36 border-y border-skin-line bg-skin-shell lg:mt-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-24">
            <div className="lg:col-span-5">
              <p className={sectionLabel}>Cerita</p>
              <h2
                id="cerita-judul"
                className="mt-4 max-w-md font-display text-4xl leading-[1.04] text-skin-olive sm:text-5xl"
              >
                Bermula dari daftar bahan yang sulit dibaca.
              </h2>

              <figure className="mt-10 max-w-[280px]">
                <Image
                  src="/images/stock/slide-01.jpg"
                  alt="Foto stok contoh: tiga botol kaca kecokelatan dengan pompa dan pipet"
                  width={1200}
                  height={1800}
                  sizes="280px"
                  className="h-auto w-full"
                />
                <figcaption className="mt-3 border-t border-skin-line pt-2.5 text-[11px] uppercase tracking-[0.14em] text-skin-muted">
                  Kemasan contoh · Foto stok
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="font-display text-2xl leading-snug text-skin-olive first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[5rem] first-letter:leading-[0.72] sm:text-3xl">
                Cerita demo ini dimulai dari satu keluhan sederhana: daftar bahan di kemasan
                terlalu kecil, terlalu panjang, dan terlalu banyak singkatan. Pembeli akhirnya
                menebak-nebak sendiri produk mana yang cocok.
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-skin-body sm:text-base">
                <p>
                  NaturaSkin mengambil arah sebaliknya. Komposisi ditulis utuh, kadar utama
                  dicantumkan, dan setiap produk punya halaman cara pakai sendiri. Bahasa
                  pemasaran dibuat seminimal mungkin agar informasi yang tersisa bisa diperiksa.
                </p>
                <p>
                  Sampai di sini, semuanya masih berupa situs contoh. Tidak ada pabrik, tim,
                  atau produk nyata di balik nama NaturaSkin. Ganti seluruh isi halaman ini
                  dengan profil perusahaan yang sebenarnya sebelum dipakai publik.
                </p>
              </div>

              <p className="mt-8 border-t border-skin-line pt-4 text-xs leading-relaxed text-skin-muted">
                Nama, tokoh, angka, dan foto di halaman ini adalah data contoh untuk
                memperlihatkan bentuk situs. Tidak ada sertifikasi, izin edar, atau hasil uji
                nyata di baliknya.
              </p>
            </div>
          </div>
        </section>

        <section
          id="prinsip"
          aria-labelledby="prinsip-judul"
          className="scroll-mt-36 bg-skin-olive text-skin-cream"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <h2
                id="prinsip-judul"
                className="font-display text-4xl leading-[0.98] sm:text-5xl lg:col-span-8 lg:text-6xl"
              >
                Tiga hal yang
                <br />
                <span className="italic">tidak kami tawar.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-skin-cream/70 lg:col-span-3 lg:col-start-10">
                Prinsip ini yang kami pakai untuk memutuskan produk mana yang dibuat dan
                kalimat mana yang tidak perlu dimuat.
              </p>
            </div>

            <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {values.map((value, index) => (
                <li key={value.title} className="border-t border-skin-cream/25 pt-5">
                  <span className="font-display text-3xl italic text-skin-cream/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-snug sm:text-3xl">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-skin-cream/75 sm:text-base">
                    {value.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="visi-judul" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <p className={sectionLabel}>Visi</p>
                <span aria-hidden="true" className="h-px flex-1 bg-skin-line" />
              </div>
              <h2
                id="visi-judul"
                className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02] text-skin-olive"
              >
                Perawatan kulit yang bisa dipahami sebelum dibeli.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                Kami ingin informasi produk yang lengkap menjadi standar, bukan keunggulan.
                Pembeli tidak perlu menebak isi kemasan atau cara pakai.
              </p>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <div className="flex items-center gap-4">
                <p className={sectionLabel}>Misi</p>
                <span aria-hidden="true" className="h-px flex-1 bg-skin-line" />
              </div>
              <ol className="mt-6">
                {mission.map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-skin-line py-4 text-sm leading-relaxed text-skin-body"
                  >
                    <span className="font-display text-lg italic text-skin-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <figure className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <Image
            src="/images/stock/promo-wide.jpg"
            alt="Foto stok contoh: botol kaca dan wadah perawatan kulit di atas kain linen"
            width={1600}
            height={1067}
            sizes="(min-width: 1280px) 1216px, 100vw"
            loading="eager"
            className="h-auto w-full bg-skin-sand"
          />
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-skin-line py-3 text-[11px] uppercase tracking-[0.14em] text-skin-muted">
            <span>Botol kaca dan wadah isi ulang</span>
            <span>Foto stok contoh</span>
          </figcaption>
        </figure>

        <section
          id="proses"
          aria-labelledby="proses-judul"
          className="scroll-mt-36 border-y border-skin-line bg-skin-sand"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-24">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className={sectionLabel}>Cara kerja</p>
              <h2
                id="proses-judul"
                className="mt-4 font-display text-4xl leading-[1.04] text-skin-olive sm:text-5xl"
              >
                Dari brief sampai petunjuk pakai.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-skin-body">
                Alur di bawah menggambarkan proses yang ingin kami tampilkan. Angka dan
                tahapan adalah contoh, bukan catatan produksi nyata.
              </p>
            </div>

            <ol className="lg:col-span-7 lg:col-start-6">
              {steps.map((step) => (
                <li
                  key={step.step}
                  className="group grid gap-3 border-t border-skin-line py-6 sm:grid-cols-[4rem_1fr] sm:gap-6 lg:py-8"
                >
                  <span className="font-display text-2xl italic text-skin-muted transition-colors group-hover:text-skin-olive">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl leading-snug text-skin-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-skin-body">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tim" aria-labelledby="tim-judul" className="scroll-mt-36">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={sectionLabel}>Tim</p>
                <h2
                  id="tim-judul"
                  className="mt-4 font-display text-4xl leading-[1.04] text-skin-olive sm:text-5xl"
                >
                  Orang di balik formulasi.
                </h2>
              </div>
              <p className="max-w-sm border-l border-skin-line pl-4 text-xs leading-relaxed text-skin-body lg:col-span-4 lg:col-start-9">
                Nama, peran, dan latar belakang di bawah adalah profil contoh. Ganti dengan tim
                nyata sebelum situs dipakai publik.
              </p>
            </div>

            <ol className="mt-12 border-b border-skin-line">
              {team.map((person, index) => (
                <li
                  key={person.name}
                  className="group border-t border-skin-line transition-colors hover:bg-skin-shell"
                >
                  <div className="grid gap-5 px-2 py-7 sm:px-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.2fr)_4rem] md:items-start md:gap-8">
                    <span className="font-display text-xl italic text-skin-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl leading-none text-skin-olive">
                        {person.name}
                      </h3>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-skin-muted">
                        {person.role}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-skin-body">{person.bio}</p>
                    <div className="md:justify-self-end">
                      <span
                        aria-hidden="true"
                        className="flex size-14 items-center justify-center border border-skin-line bg-skin-cream font-display text-xl text-skin-olive"
                      >
                        {initials(person.name)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 pt-4 pb-16 sm:px-6 lg:pb-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 bg-skin-sage p-7 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={sectionLabel}>Lanjut</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.04] text-skin-olive sm:text-5xl">
                Kenali produknya dulu.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body">
                Baca komposisi dan cara pakai, lalu tulis pertanyaan yang masih tersisa.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href="/produk"
                className={`inline-flex min-h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`}
              >
                Lihat produk
              </Link>
              <Link
                href="/kontak"
                className={`inline-flex min-h-11 items-center border-b border-skin-olive/30 text-sm text-skin-olive underline-offset-4 transition-colors hover:border-skin-olive hover:text-skin-olive-deep hover:underline ${focus}`}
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
