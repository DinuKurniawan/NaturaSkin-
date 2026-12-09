import Image from "next/image";
import type { MediaKind } from "@/generated/prisma/client";

const pinSizes = "(min-width: 1280px) 380px, (min-width: 640px) 45vw, 100vw";

export const KIND = {
  MEDIA: {
    label: "Liputan media",
    tint: "bg-dash-sage text-dash-teal-700",
  },
  AWARD: {
    label: "Penghargaan",
    tint: "bg-dash-warning-bg text-dash-chip-text",
  },
  INFLUENCER: {
    label: "Kolaborasi influencer",
    tint: "bg-dash-chip-bg text-dash-chip-text",
  },
} satisfies Record<MediaKind, { label: string; tint: string }>;

/* Tinggi tutup pin divariasikan supaya papan terasa seperti moodboard, bukan tabel. */
const COVER_HEIGHT = ["min-h-[190px]", "min-h-[240px]", "min-h-[210px]"];

export function KindMark({ kind }: { kind: MediaKind }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "MEDIA" && (
        <path d="M4 5h12v14H4zM16 9h4v7a3 3 0 0 1-3 3M7 9h6M7 12h6M7 15h4" />
      )}
      {kind === "AWARD" && (
        <>
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5 8 21l4-2 4 2-1-7.5" />
        </>
      )}
      {kind === "INFLUENCER" && (
        <path d="M12 3l1.9 5.4L19 10l-5.1 1.6L12 17l-1.9-5.4L5 10l5.1-1.6L12 3Z" />
      )}
    </svg>
  );
}

export function PinCover({
  item,
  index,
}: {
  item: {
    outlet: string;
    kind: MediaKind;
    year: number | null;
    logoUrl: string | null;
  };
  index: number;
}) {
  const kind = KIND[item.kind];

  if (item.logoUrl) {
    // Rasio unggahan tidak diketahui: contain di atas kertas putih, tidak pernah dipotong.
    return (
      <div className={`flex flex-col justify-between rounded-[18px] p-4 ${kind.tint}`}>
        <div className="relative h-32 w-full rounded-xl bg-white/85">
          <Image
            src={item.logoUrl}
            alt={`Logo ${item.outlet}`}
            fill
            sizes={pinSizes}
            className="object-contain p-5"
          />
        </div>
        <p className="mt-3 truncate font-display text-xl leading-none">{item.outlet}</p>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col justify-between gap-8 rounded-[18px] p-5 ${kind.tint} ${COVER_HEIGHT[index % COVER_HEIGHT.length]}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
          <KindMark kind={item.kind} />
          {kind.label}
        </span>
        {item.year !== null && (
          <span className="font-display text-lg italic leading-none opacity-70">{item.year}</span>
        )}
      </div>

      <p className="font-display text-[clamp(1.7rem,2.6vw,2.15rem)] leading-[0.92] tracking-tight break-words">
        {item.outlet}
      </p>

      <div className="flex items-end justify-between gap-3">
        <span className="text-[11px] font-medium opacity-60">Arsip NaturaSkin</span>
        <span aria-hidden="true" className="font-display text-6xl leading-[0.4] opacity-20">
          &rdquo;
        </span>
      </div>
    </div>
  );
}
