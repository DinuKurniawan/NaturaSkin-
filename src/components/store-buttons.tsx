"use client";

import Link from "next/link";
import { PLATFORM_LABELS } from "@/lib/store-platforms";
import type { PublicStoreLink } from "@/lib/catalog";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

const primary = `inline-flex min-h-12 w-full items-center justify-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep ${focus}`;

const secondary = `inline-flex min-h-12 w-full items-center justify-center rounded-full border border-skin-olive/30 px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-skin-olive transition-colors hover:bg-skin-sage ${focus}`;

function trackStoreClick(productId: string, platform: string) {
  void fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type: "store_click", productId, platform }),
    keepalive: true,
  }).catch(() => {});
}

export default function StoreButtons({
  productId,
  productName,
  whatsapp,
  storeLinks,
}: {
  productId: string;
  productName: string;
  whatsapp: string;
  storeLinks: PublicStoreLink[];
}) {
  const number = whatsapp.replace(/\D/g, "");
  const waHref = number
    ? `https://wa.me/${number}?text=${encodeURIComponent(
        `Halo NaturaSkin, saya ingin bertanya tentang ${productName}.`,
      )}`
    : "/kontak";

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-2">
        {number ? (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackStoreClick(productId, "WHATSAPP")}
            className={primary}
          >
            Tanya via WhatsApp
            <span className="sr-only"> (buka tab baru)</span>
          </a>
        ) : (
          <Link href={waHref} className={primary}>
            Tanya stok &amp; pemesanan
          </Link>
        )}

        {storeLinks.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackStoreClick(productId, link.platform)}
            className={secondary}
          >
            {link.label ?? `Beli di ${PLATFORM_LABELS[link.platform]}`}
            <span className="sr-only"> (buka tab baru)</span>
          </a>
        ))}
      </div>

      {storeLinks.length > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-skin-muted">
          Tautan toko contoh membuka beranda platform, bukan halaman produk.
        </p>
      )}

      {!number && (
        <p className="mt-3 text-xs leading-relaxed text-skin-muted">
          Nomor WhatsApp belum tersedia, jadi tombol di atas membuka formulir kontak.
        </p>
      )}
    </div>
  );
}
