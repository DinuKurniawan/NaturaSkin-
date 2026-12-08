import Link from "next/link";

export default function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="NaturaSkin, kembali ke beranda"
      className="inline-flex flex-col items-center gap-1"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 text-skin-olive" fill="currentColor">
        <path d="M12 22C12 15 16 10 22 8c0 7-3 12-10 14Z" />
        <path d="M12 22C12 15 8 10 2 8c0 7 3 12 10 14Z" opacity=".55" />
      </svg>
      <span className="font-display text-xl leading-none uppercase tracking-[0.28em] text-skin-olive">
        NaturaSkin
      </span>
      <span className="text-[9px] uppercase tracking-[0.42em] text-skin-body">Skincare</span>
    </Link>
  );
}
