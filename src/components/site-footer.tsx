import Link from "next/link";
import BrandMark from "@/components/brand-mark";
import { getSiteSettings } from "@/lib/settings";

const links = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/produk", label: "Produk" },
  { href: "/paket", label: "Paket" },
  { href: "/panduan", label: "Panduan" },
  { href: "/testimoni", label: "Testimoni" },
  { href: "/testimoni#media", label: "Media" },
  { href: "/tentang", label: "Tentang" },
  { href: "/konsultasi", label: "Konsultasi" },
  { href: "/kontak", label: "Kontak" },
];

export default async function SiteFooter() {
  const settings = await getSiteSettings();
  const whatsapp = settings.whatsapp.replace(/\D/g, "");

  return (
    <footer className="mt-auto bg-skin-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-skin-body">
            Perawatan kulit harian dengan bahan yang ditulis terbuka. Situs ini adalah demo:
            katalog, ulasan, dan liputan media di dalamnya adalah data contoh.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
            Jelajahi
          </h2>
          <ul className="mt-4 space-y-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-skin-olive">
            Hubungi
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-skin-body">
            <li>
              <Link
                href="/kontak"
                className="underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
              >
                Formulir kontak
              </Link>
            </li>
            {settings.email && (
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  {settings.email}
                </a>
              </li>
            )}
            {whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  WhatsApp
                </a>
              </li>
            )}
            {settings.instagram && (
              <li>
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  Instagram
                </a>
              </li>
            )}
            {settings.tiktok && (
              <li>
                <a
                  href={settings.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  TikTok
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="bg-skin-olive text-skin-cream/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-[11px] uppercase tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 NaturaSkin · Situs demo</p>
          <p>Data contoh, bukan penawaran aktif.</p>
        </div>
      </div>
    </footer>
  );
}
