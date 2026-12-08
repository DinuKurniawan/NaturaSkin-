import type { MetadataRoute } from "next";
import { getArticleSitemap } from "@/lib/articles";
import { getProductSitemap } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles] = await Promise.all([getProductSitemap(), getArticleSitemap()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/produk`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/panduan`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/paket`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/testimoni`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/tentang`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/konsultasi`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/kontak`, changeFrequency: "yearly", priority: 0.5 },
  ];

  return [
    ...staticRoutes,
    ...products.map((product) => ({
      url: `${SITE_URL}/produk/${product.id}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${SITE_URL}/panduan/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
