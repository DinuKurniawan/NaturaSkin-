import type { Metadata } from "next";
import { io } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import type { StorePlatform } from "@/generated/prisma/client";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { STOCK_PHOTO_SIZE } from "@/lib/stock-photo-size";
import { PLATFORM_LABELS } from "@/lib/store-platforms";
import { deleteStoreLink } from "./actions";
import StoreForm from "./store-form";

export const metadata: Metadata = {
  title: "Kanal toko · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

const pinCard =
  "group rounded-[26px] bg-white p-2 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 transition-transform duration-300 motion-safe:hover:-translate-y-1";

const pinSizes = "(min-width: 1280px) 380px, (min-width: 640px) 45vw, 100vw";

/* Warna tutup pin per platform; semuanya dari palet hangat dashboard. */
const PLATFORM_COVER = {
  SHOPEE: "bg-dash-warning-bg text-dash-chip-text",
  TOKOPEDIA: "bg-dash-mint text-dash-teal-700",
  TIKTOK_SHOP: "bg-dash-danger-bg text-dash-danger-text",
  WHATSAPP: "bg-dash-subpanel text-dash-body",
} satisfies Record<StorePlatform, string>;

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 opacity-60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function PinPhoto({ src, alt, preload = false }: { src: string; alt: string; preload?: boolean }) {
  const size = STOCK_PHOTO_SIZE[src];

  if (size) {
    // Rasio asli dipertahankan; foto tidak pernah dipotong.
    return (
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes={pinSizes}
        preload={preload}
        className="block h-auto w-full"
      />
    );
  }

  // Unggahan sendiri belum tentu rasionya diketahui: contain, bukan cover.
  return (
    <div className="relative aspect-[4/3] w-full bg-dash-canvas">
      <Image src={src} alt={alt} fill sizes={pinSizes} className="object-contain p-3" />
    </div>
  );
}

export default async function TokoPage() {
  // Sesi dibaca lewat auth (memakai jam); render saat request, bukan prerender.
  await io();
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const [products, links] = await Promise.all([
    prisma.product.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.storeLink.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        platform: true,
        label: true,
        url: true,
        imageUrl: true,
        product: { select: { name: true, imageUrl: true } },
      },
    }),
  ]);

  const globalCount = links.filter((link) => !link.product).length;
  const productCount = links.length - globalCount;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="max-w-2xl">
        <h1 className="font-display text-[clamp(3.5rem,6.5vw,5.5rem)] leading-[0.8] font-medium tracking-[-0.035em] text-dash-strong">
          Kanal toko
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
          Papan tautan official store. Tautan global tampil untuk semua produk; tautan per produk
          hanya muncul di produk itu.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {links.length} tautan
        </span>
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {globalCount} global
        </span>
        <span className="rounded-full border border-dash-border bg-white px-3 py-1.5 font-medium text-dash-body">
          {productCount} per produk
        </span>
      </div>

      <section aria-labelledby="papan-toko" className="mt-8 sm:mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-3">
          <div>
            <h2 id="papan-toko" className="font-display text-3xl leading-none text-dash-strong">
              Papan tautan
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-dash-muted">
              Setiap pin menyimpan satu toko resmi. Foto sampul dan foto produk tampil utuh tanpa
              dipotong.
            </p>
          </div>
          <p className="text-xs font-medium text-dash-muted">{links.length} pin</p>
        </div>

        <ul className="mt-5 columns-1 gap-5 sm:columns-2 xl:columns-3">
          <li className="mb-5 break-inside-avoid">
            <div className="skin-pin-drop rounded-[26px] bg-dash-mint p-5 ring-1 ring-dash-teal-500/15 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-3xl leading-none text-dash-strong">
                    Pin tautan baru
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-dash-body">
                    Tempel tautan official store. Periksa dulu alamatnya benar sebelum disimpan.
                  </p>
                </div>
                <span className="mt-1 shrink-0 text-dash-teal-700">
                  <PinIcon />
                </span>
              </div>
              <div className="mt-5">
                <StoreForm products={products} />
              </div>
            </div>
          </li>

          {links.length === 0 && (
            <li className="mb-5 break-inside-avoid rounded-[26px] bg-white/60 p-6 text-center text-sm text-dash-body ring-1 ring-dash-border/70">
              Belum ada pin toko. Tambahkan official store Shopee, Tokopedia, TikTok Shop, atau
              WhatsApp lewat formulir Pin tautan baru.
            </li>
          )}

          {links.map((link, index) => {
            const scope = link.product ? link.product.name : "Global";
            const title = link.label ?? PLATFORM_LABELS[link.platform];

            return (
              <li
                key={link.id}
                className="skin-pin-drop mb-5 break-inside-avoid"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <figure className={pinCard}>
                  <div className="overflow-hidden rounded-[18px] bg-dash-canvas">
                    {link.imageUrl ? (
                      // Rasio natural; sampul tidak pernah dipotong.
                      <PinPhoto
                        src={link.imageUrl}
                        alt={`Sampul ${title}`}
                        preload={index === 0}
                      />
                    ) : link.product?.imageUrl ? (
                      <PinPhoto
                        src={link.product.imageUrl}
                        alt={`Foto ${link.product.name}`}
                        preload={index === 0}
                      />
                    ) : (
                      <div
                        className={`flex aspect-[4/3] flex-col justify-between rounded-[18px] p-5 ${PLATFORM_COVER[link.platform]}`}
                      >
                        <PinIcon />
                        <div>
                          <p className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-[0.9]">
                            {PLATFORM_LABELS[link.platform]}
                          </p>
                          <p className="mt-2 text-[11px] font-medium">Toko resmi · {scope}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <figcaption className="px-2 pt-3 pb-1">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[22px] leading-tight text-dash-strong">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs text-dash-muted">
                        {link.label ? `${PLATFORM_LABELS[link.platform]} · ${scope}` : scope}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-dash-muted">
                        {hostname(link.url)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-dash-border pt-2.5">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka ${title} di ${hostname(link.url)} pada tab baru`}
                        className={`inline-flex min-h-9 items-center truncate text-xs font-medium text-dash-teal-700 underline decoration-dash-teal-700/30 underline-offset-4 transition-colors hover:decoration-dash-teal-700 ${focus}`}
                      >
                        Buka toko
                      </a>
                      <div className="flex shrink-0 items-center gap-1">
                        <Link
                          href={`/dashboard/toko/${link.id}`}
                          aria-label={`Ubah tautan ${title}`}
                          className={`inline-flex min-h-9 items-center rounded-full px-3 text-xs font-medium text-dash-body transition-colors hover:bg-dash-teal-50 hover:text-dash-teal-700 ${focus}`}
                        >
                          Ubah
                        </Link>
                        <form action={deleteStoreLink.bind(null, link.id)}>
                          <ConfirmSubmit
                            message={`Hapus tautan ${PLATFORM_LABELS[link.platform]}?`}
                            ariaLabel={`Hapus tautan ${title}`}
                            className={`inline-flex min-h-9 items-center rounded-full px-3 text-xs font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg ${focus}`}
                          >
                            Hapus
                          </ConfirmSubmit>
                        </form>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
