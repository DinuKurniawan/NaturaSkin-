import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Kontak · NaturaSkin",
  description: "Kirim pertanyaan tentang produk, stok, atau pesanan.",
};

export default function KontakPage() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body">Kontak</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
          Ada yang ingin ditanyakan?
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-skin-body">
          Tulis pertanyaan tentang produk, stok, atau pesanan. Pesan tersimpan di dashboard situs
          demo ini; belum ada email balasan otomatis.
        </p>

        <section className="mt-8 rounded-xl border border-skin-line bg-skin-shell p-5 sm:p-8">
          <ContactForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
