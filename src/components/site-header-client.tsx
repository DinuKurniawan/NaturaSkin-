"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BrandMark from "@/components/brand-mark";
import type { OfficialStoreLink } from "@/lib/store-links";
import { PLATFORM_LABELS } from "@/lib/store-platforms";

const links = [
  { href: "/produk", label: "Produk" },
  { href: "/paket", label: "Paket" },
  { href: "/panduan", label: "Panduan" },
  { href: "/testimoni", label: "Testimoni" },
  { href: "/tentang", label: "Tentang" },
  { href: "/konsultasi", label: "Konsultasi" },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const storeLinkClass = `flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-sm text-skin-ink transition-colors hover:bg-skin-sand ${focus}`;

export default function SiteHeaderClient({
  storeLinks,
  whatsapp,
}: {
  storeLinks: OfficialStoreLink[];
  whatsapp: string;
}) {
  const [open, setOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const storeButtonRef = useRef<HTMLButtonElement>(null);
  const storeRef = useRef<HTMLDivElement>(null);

  const number = whatsapp.replace(/\D/g, "");
  const channels: OfficialStoreLink[] = [...storeLinks];
  if (number && !channels.some((link) => link.platform === "WHATSAPP")) {
    channels.push({
      platform: "WHATSAPP",
      label: null,
      url: `https://wa.me/${number}?text=${encodeURIComponent(
        "Halo NaturaSkin, saya ingin bertanya sebelum membeli.",
      )}`,
    });
  }

  useEffect(() => {
    if (!storeOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!storeRef.current?.contains(event.target as Node)) setStoreOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [storeOpen]);

  return (
    <>
      <p className="bg-skin-olive-deep px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-skin-cream/90">
        Situs demo. Produk, harga, ulasan, dan media di halaman ini adalah data contoh.
      </p>

      <header
        className="sticky top-0 z-40 border-b border-skin-line bg-skin-shell/95 backdrop-blur"
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (storeOpen) {
            setStoreOpen(false);
            storeButtonRef.current?.focus();
          }
          if (open) {
            setOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
          <BrandMark />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex xl:gap-8">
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
            <div className="relative" ref={storeRef}>
              <button
                ref={storeButtonRef}
                type="button"
                onClick={() => {
                  setStoreOpen((value) => !value);
                  setOpen(false);
                }}
                aria-expanded={storeOpen}
                aria-controls="menu-official-store"
                aria-label="Official store, buka pilihan kanal pembelian"
                className={`inline-flex h-11 items-center gap-2 rounded-full bg-skin-olive-deep px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive sm:px-5 ${focus}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 8h14l-1 12H6L5 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                <span className="hidden sm:inline">Official Store</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`hidden size-3.5 transition-transform sm:block ${
                    storeOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {storeOpen && (
                <div
                  id="menu-official-store"
                  className="absolute right-0 top-full z-50 mt-3 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-skin-line bg-skin-shell p-2 shadow-lg"
                >
                  <p className="px-3 pt-2 pb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-skin-muted">
                    Kanal pembelian
                  </p>

                  {channels.length > 0 ? (
                    <ul>
                      {channels.map((link) => (
                        <li key={link.platform}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setStoreOpen(false)}
                            className={storeLinkClass}
                          >
                            <span>{link.label ?? PLATFORM_LABELS[link.platform]}</span>
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-skin-muted"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M14 4h6v6M20 4l-9 9M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5" />
                            </svg>
                            <span className="sr-only"> (buka tab baru)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Link
                      href="/produk"
                      onClick={() => setStoreOpen(false)}
                      className={storeLinkClass}
                    >
                      Lihat produk
                    </Link>
                  )}

                  <p className="mt-2 border-t border-skin-line px-3 pt-2 pb-1 text-xs leading-relaxed text-skin-muted">
                    Situs demo: tautan kanal adalah contoh, bukan penawaran aktif.
                  </p>
                </div>
              )}
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setOpen((value) => !value);
                setStoreOpen(false);
              }}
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
