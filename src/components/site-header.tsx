"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import BrandMark from "@/components/brand-mark";

const links = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/produk", label: "Produk" },
  { href: "/paket", label: "Paket" },
  { href: "/#testimoni", label: "Testimoni" },
  { href: "/#media", label: "Media" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <p className="bg-skin-olive-deep px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-skin-cream/90">
        Situs demo. Produk, harga, ulasan, dan media di halaman ini adalah data contoh.
      </p>

      <header
        className="sticky top-0 z-40 border-b border-skin-line bg-skin-shell/95 backdrop-blur"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandMark />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-[11px] font-medium uppercase tracking-[0.16em] text-skin-ink underline-offset-8 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/kontak"
              className="hidden h-11 items-center rounded-full bg-skin-olive px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive sm:inline-flex"
            >
              Kontak
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-publik"
              className="inline-flex size-11 items-center justify-center rounded-full border border-skin-line text-skin-ink transition-colors hover:bg-skin-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive lg:hidden"
            >
              <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div
            id="menu-publik"
            className="absolute inset-x-0 top-full border-b border-skin-line bg-skin-shell shadow-sm lg:hidden"
          >
            <nav aria-label="Navigasi seluler" className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
              {[...links, { href: "/kontak", label: "Kontak" }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center border-b border-skin-line/70 text-[12px] font-medium uppercase tracking-[0.16em] text-skin-ink last:border-b-0 hover:text-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
