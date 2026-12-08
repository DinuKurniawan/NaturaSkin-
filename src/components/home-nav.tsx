"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/produk", label: "Produk" },
  { href: "/paket", label: "Paket" },
  { href: "/panduan", label: "Panduan" },
  { href: "/tentang", label: "Tentang" },
];

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Lewati ke konten
        </a>

        <nav className="nav__links" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <div key={link.href} className="nav__item">
              <Link className="nav__link" href={link.href}>
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <Link className="nav__logo" href="#top">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          NaturaSkin
        </Link>

        <div className="nav__actions">
          <Link className="nav__link" href="/konsultasi">
            Konsultasi
          </Link>
          <Link className="btn btn--primary" href="/produk">
            Lihat produk
          </Link>
        </div>

        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="home-mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="home-mobile-menu" className="home-drawer" aria-label="Navigasi seluler">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/konsultasi" onClick={() => setOpen(false)}>
            Konsultasi
          </Link>
          <Link href="/kontak" onClick={() => setOpen(false)}>
            Kontak
          </Link>
          <Link
            className="btn btn--primary"
            href="/produk"
            style={{ marginTop: "var(--s-4)", justifyContent: "center" }}
            onClick={() => setOpen(false)}
          >
            Lihat produk
          </Link>
        </nav>
      )}
    </header>
  );
}
