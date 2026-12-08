/**
 * URL dasar situs untuk metadata, sitemap, dan robots.
 * Isi NEXT_PUBLIC_SITE_URL di produksi; nilai bawaan hanya untuk pengembangan.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);
