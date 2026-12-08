"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import CopyCode from "@/components/copy-code";

const KEY = "naturaskin.promo-dismissed";

export default function PromoPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
    } catch {
      // Mode privat bisa memblokir sessionStorage; popup tetap tampil sekali saja.
    }
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function dismiss() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Abaikan: penyimpanan sesi tidak tersedia.
    }
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="promo-judul"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dismiss();
      }}
      className="promo-dialog m-auto w-[min(92vw,28rem)] rounded-2xl border border-skin-line bg-skin-shell p-0 text-skin-ink shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={dismiss}
          className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full text-skin-body transition-colors hover:bg-skin-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
        >
          <span className="sr-only">Tutup penawaran</span>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <p className="pr-12 text-[10px] font-medium uppercase tracking-[0.22em] text-skin-body">
          Pesanan pertama
        </p>
        <h2
          id="promo-judul"
          className="mt-3 max-w-[16ch] font-display text-2xl leading-tight text-skin-olive sm:text-3xl"
        >
          15% untuk pesanan pertamamu.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-skin-body">
          Salin kodenya dan sebutkan saat menghubungi kami. Ini promo contoh untuk situs demo.
          Belum ada transaksi di sini.
        </p>

        <div className="mt-5">
          <CopyCode code="NATURA15" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/kontak"
            onClick={dismiss}
            className="inline-flex h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
          >
            Tanya stok
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex h-11 items-center rounded-full px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
          >
            Nanti saja
          </button>
        </div>
      </div>
    </dialog>
  );
}
