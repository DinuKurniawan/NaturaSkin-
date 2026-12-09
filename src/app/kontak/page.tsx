import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getSiteSettings } from "@/lib/settings";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Kontak · NaturaSkin",
  description: "Kirim pertanyaan tentang produk, stok, atau pesanan.",
  alternates: { canonical: "/kontak" },
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const metaRow = "flex items-baseline justify-between gap-4 border-b border-skin-line py-3";
const metaLabel = "text-[10px] font-medium uppercase tracking-[0.16em] text-skin-muted";
const metaValue = "text-xs text-skin-body";

export default async function KontakPage() {
  const settings = await getSiteSettings();
  const whatsapp = settings.whatsapp.replace(/\D/g, "");

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="flex-1">
        <section aria-labelledby="kontak-judul" className="border-b border-skin-line">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Remah roti"
              className="text-[10px] uppercase tracking-[0.16em] text-skin-muted"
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
                  Kontak
                </li>
              </ol>
            </nav>

            <div className="skin-fade grid gap-12 pt-8 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16 lg:pt-12 lg:pb-20">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-skin-muted">
                  Kontak · situs demo
                </p>
                <h1
                  id="kontak-judul"
                  className="mt-4 font-display text-[clamp(3.2rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.02em] text-skin-olive"
                >
                  Tulis
                  <br />
                  <span className="italic">surat.</span>
                </h1>
                <p className="mt-8 max-w-md border-l-2 border-skin-olive pl-5 text-base leading-relaxed text-skin-body">
                  Pertanyaan soal produk, stok, atau pesanan? Kirim lewat formulir di bawah. Pesan
                  tersimpan di dashboard situs demo ini; belum ada balasan otomatis.
                </p>
              </div>

              <aside className="relative -rotate-1 bg-skin-shell p-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] lg:mb-2">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-10 h-6 w-24 -rotate-2 bg-skin-cream/45"
                />
                <p className="font-display text-2xl leading-tight text-skin-olive">
                  Bukan surat elektronik.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-skin-body">
                  Pesan masuk ke dashboard, tidak ke kotak email. Balasan dikirim manual dari sana.
                </p>

                <dl className="mt-5 border-t border-skin-line">
                  <div className={metaRow}>
                    <dt className={metaLabel}>Formulir</dt>
                    <dd className={metaValue}>Di halaman ini</dd>
                  </div>
                  {settings.email && (
                    <div className={metaRow}>
                      <dt className={metaLabel}>Email</dt>
                      <dd className={metaValue}>
                        <a
                          href={`mailto:${settings.email}`}
                          className={`underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                        >
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {whatsapp && (
                    <div className={metaRow}>
                      <dt className={metaLabel}>WhatsApp</dt>
                      <dd className={metaValue}>
                        <a
                          href={`https://wa.me/${whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                        >
                          Chat langsung
                        </a>
                      </dd>
                    </div>
                  )}
                  {settings.address && (
                    <div className={metaRow}>
                      <dt className={metaLabel}>Alamat</dt>
                      <dd className={`${metaValue} max-w-[14rem] text-right`}>
                        {settings.address}
                      </dd>
                    </div>
                  )}
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section aria-labelledby="formulir-kontak">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
              <div>
                <h2
                  id="formulir-kontak"
                  className="font-display text-4xl leading-[0.98] text-skin-olive sm:text-5xl"
                >
                  Sebelum menulis.
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-skin-body">
                  Sebutkan yang perlu kami tahu supaya balasan tidak bolak-balik.
                </p>

                <ul className="mt-7 divide-y divide-skin-line border-y border-skin-line">
                  {[
                    {
                      label: "Nama produk",
                      detail: "Sebutkan varian atau ukuran yang dimaksud.",
                    },
                    {
                      label: "Nomor pesanan",
                      detail: "Kalau ada, sertakan tanggal pemesanan.",
                    },
                    {
                      label: "Pertanyaan spesifik",
                      detail: "Stok, bahan, pengiriman, atau kerja sama.",
                    },
                  ].map((item) => (
                    <li key={item.label} className="py-4">
                      <p className="text-sm font-medium text-skin-olive">{item.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-skin-body">{item.detail}</p>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 max-w-sm text-xs leading-relaxed text-skin-muted">
                  Halaman ini bagian dari situs demo. Pesan disimpan di database demo dan tidak
                  dipakai sebagai janji layanan.
                </p>
              </div>

              <section className="border border-skin-line bg-skin-shell p-6 shadow-[0_30px_80px_-50px_rgba(32,42,24,0.55)] sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2 className="font-display text-4xl leading-none text-skin-olive sm:text-5xl">
                    Formulir kontak
                  </h2>
                  <p className="text-xs text-skin-muted">* wajib diisi</p>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-skin-body">
                  Ceritakan kebutuhanmu. Kami membaca satu per satu dari dashboard.
                </p>

                <ContactForm />
              </section>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
