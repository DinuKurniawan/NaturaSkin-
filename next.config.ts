import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // CSS 18 KB (Tailwind) di-inline agar tidak render-blocking di kunjungan pertama.
  // ponytail: HTML tiap halaman naik ~5 KB gzip; batalkan kalau CSS membesar.
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
