import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { copyOf, getContent, rowsOf } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tentang kami · NaturaSkin",
  description:
    "Profil perusahaan demo NaturaSkin: cerita merek, visi dan misi, cara kerja formulasi, serta profil tim contoh. Seluruh isi adalah data demo.",
  alternates: { canonical: "/tentang" },
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const sectionLabel = "font-display text-2xl italic leading-none text-skin-body";

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

export default async function TentangPage() {
  const content = await getContent();
  const aboutCopy = rowsOf(content, "aboutCopy");
  const t = (key: string) => copyOf(aboutCopy, key);
  const contents = rowsOf(content, "aboutIndex").filter((row) => row.label && row.href);
  const values = rowsOf(content, "aboutValues").filter((row) => row.title);
  const steps = rowsOf(content, "aboutSteps").filter((row) => row.title);
  const mission = rowsOf(content, "aboutMission").filter((row) => row.body);
  const team = rowsOf(content, "aboutTeam").filter((row) => row.title);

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
                  {t("intro")}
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
                src="/images/stock/lifestyle-marble.webp"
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
              {contents.map((item, index) => (
                <li
                  key={item.href}
                  className="border-r border-b border-skin-line lg:border-b-0"
                >
                  <Link
                    href={item.href}
                    className={`flex min-h-16 items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-skin-shell ${focus}`}
                  >
                    <span className="font-display text-lg italic text-skin-muted">
                      {String(index + 1).padStart(2, "0")}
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
                {t("storyTitle")}
              </h2>

              <figure className="mt-10 max-w-[280px]">
                <Image
                  src="/images/stock/slide-01.webp"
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
                {t("storyLead")}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-skin-body sm:text-base">
                <p>{t("storyBody1")}</p>
                <p>{t("storyBody2")}</p>
              </div>

              <p className="mt-8 border-t border-skin-line pt-4 text-xs leading-relaxed text-skin-muted">
                {t("storyNote")}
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
                {t("valuesTitle")}
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-skin-cream/70 lg:col-span-3 lg:col-start-10">
                {t("valuesLead")}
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
                {t("visionTitle")}
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-skin-body sm:text-base">
                {t("visionBody")}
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
                    key={item.body}
                    className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-skin-line py-4 text-sm leading-relaxed text-skin-body"
                  >
                    <span className="font-display text-lg italic text-skin-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <figure className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <Image
            src="/images/stock/promo-wide.webp"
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
                {t("processTitle")}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-skin-body">
                {t("processIntro")}
              </p>
            </div>

            <ol className="lg:col-span-7 lg:col-start-6">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group grid gap-3 border-t border-skin-line py-6 sm:grid-cols-[4rem_1fr] sm:gap-6 lg:py-8"
                >
                  <span className="font-display text-2xl italic text-skin-muted transition-colors group-hover:text-skin-olive">
                    {String(index + 1).padStart(2, "0")}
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
                {t("teamNote")}
              </p>
            </div>

            <ol className="mt-12 border-b border-skin-line">
              {team.map((person, index) => (
                <li
                  key={person.title}
                  className="group border-t border-skin-line transition-colors hover:bg-skin-shell"
                >
                  <div className="grid gap-5 px-2 py-7 sm:px-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.2fr)_4rem] md:items-start md:gap-8">
                    <span className="font-display text-xl italic text-skin-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl leading-none text-skin-olive">
                        {person.title}
                      </h3>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-skin-muted">
                        {person.label}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-skin-body">{person.body}</p>
                    <div className="md:justify-self-end">
                      <span
                        aria-hidden="true"
                        className="flex size-14 items-center justify-center border border-skin-line bg-skin-cream font-display text-xl text-skin-olive"
                      >
                        {initials(person.title)}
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
                {t("ctaTitle")}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body">
                {t("ctaBody")}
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
          {t("footnote")}
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
