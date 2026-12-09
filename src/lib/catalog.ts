import { cacheLife, cacheTag, updateTag } from "next/cache";
import type { BundleKind, Prisma, StorePlatform } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

// Satu tag untuk seluruh data katalog/bundling. Semua aksi dashboard yang
// mengubah salah satunya memanggil invalidateCatalog().
const CATALOG_TAG = "catalog";

export function invalidateCatalog() {
  updateTag(CATALOG_TAG);
}

export type CatalogProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  stock: "READY" | "SOLD_OUT";
  category: string;
  concerns: string[];
};

export type CatalogCategory = {
  id: string;
  name: string;
  imageUrl: string | null;
};

export type CatalogTestimonial = {
  id: string;
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
};

export type CatalogMedia = {
  id: string;
  outlet: string;
  title: string;
  kind: "MEDIA" | "AWARD" | "INFLUENCER";
  year: number | null;
};

export type Catalog = {
  categories: CatalogCategory[];
  products: CatalogProduct[];
  testimonials: CatalogTestimonial[];
  media: CatalogMedia[];
  failed?: boolean;
};

export type PublicReview = {
  id: string;
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
};

export type PublicStoreLink = {
  platform: StorePlatform;
  label: string | null;
  url: string;
};

export type PublicProduct = CatalogProduct & {
  ingredients: string[];
  howToUse: string | null;
  bpomNumber: string | null;
  halalNumber: string | null;
  textureUrls: string[];
  reviews: PublicReview[];
  storeLinks: PublicStoreLink[];
};

const EMPTY: Catalog = {
  categories: [],
  products: [],
  testimonials: [],
  media: [],
  failed: true,
};

export type PublicBundleProduct = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  stock: "READY" | "SOLD_OUT";
};

export type PublicBundle = {
  id: string;
  name: string;
  description: string | null;
  kind: BundleKind;
  price: number;
  total: number;
  savings: number;
  products: PublicBundleProduct[];
};

export type BundleList = {
  bundles: PublicBundle[];
  failed: boolean;
};

async function loadBundles(): Promise<PublicBundle[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATALOG_TAG);

  const rows = await getPrisma().bundle.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      products: {
        orderBy: { name: "asc" },
        select: { id: true, name: true, price: true, imageUrl: true, stock: true },
      },
    },
  });

  return rows
    .filter((bundle) => bundle.products.length >= 2)
    .map((bundle) => {
      const total = bundle.products.reduce((sum, product) => sum + product.price, 0);
      return {
        id: bundle.id,
        name: bundle.name,
        description: bundle.description,
        kind: bundle.kind,
        price: bundle.price,
        total,
        savings: Math.max(0, total - bundle.price),
        products: bundle.products,
      };
    });
}

export async function getBundles(): Promise<BundleList> {
  try {
    // Kegagalan database sengaja dilempar dari dalam loadBundles agar tidak ikut
    // tersimpan di cache; di sini baru diubah jadi hasil kosong.
    return { bundles: await loadBundles(), failed: false };
  } catch {
    return { bundles: [], failed: true };
  }
}

async function loadCatalog(): Promise<Catalog> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATALOG_TAG);

  const prisma = getPrisma();
  const [products, testimonials, media] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      take: 12,
      include: {
        category: { select: { name: true, imageUrl: true } },
        concerns: { select: { name: true } },
      },
    }),
    prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { createdAt: "asc" },
      take: 3,
    }),
    prisma.mediaMention.findMany({
      where: { published: true },
      orderBy: [{ year: "desc" }, { createdAt: "asc" }],
      take: 5,
    }),
  ]);

  const categoryImages = new Map<string, string | null>();
  const mapped: CatalogProduct[] = products.map((product) => {
    categoryImages.set(product.category.name, product.category.imageUrl);
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      stock: product.stock,
      category: product.category.name,
      concerns: product.concerns.map((concern) => concern.name),
    };
  });

  const categories = new Map<string, CatalogCategory>();
  for (const product of mapped) {
    if (categories.has(product.category)) continue;
    categories.set(product.category, {
      id: product.category,
      name: product.category,
      imageUrl: categoryImages.get(product.category) ?? null,
    });
  }

  return {
    categories: [...categories.values()],
    products: mapped.slice(0, 8),
    testimonials: testimonials.map((item) => ({
      id: item.id,
      name: item.name,
      detail: item.detail,
      quote: item.quote,
      rating: item.rating,
    })),
    media: media.map((item) => ({
      id: item.id,
      outlet: item.outlet,
      title: item.title,
      kind: item.kind,
      year: item.year,
    })),
    failed: false,
  };
}

export async function getCatalog(): Promise<Catalog> {
  try {
    return await loadCatalog();
  } catch {
    // Tanpa database halaman publik tetap tampil, hanya tanpa katalog.
    return EMPTY;
  }
}

export async function getPublicProduct(id: string): Promise<PublicProduct | null> {
  try {
    const prisma = getPrisma();
    const [product, links] = await Promise.all([
      prisma.product.findUnique({
        where: { id },
        include: {
          category: { select: { name: true } },
          concerns: { select: { name: true } },
          testimonials: {
            where: { published: true },
            orderBy: { createdAt: "asc" },
            take: 3,
            select: { id: true, name: true, detail: true, quote: true, rating: true },
          },
        },
      }),
      prisma.storeLink.findMany({
        where: { OR: [{ productId: id }, { productId: null }] },
        orderBy: { createdAt: "asc" },
        select: { platform: true, label: true, url: true, productId: true },
      }),
    ]);
    if (!product) return null;

    // Tautan khusus produk menang atas tautan umum untuk platform yang sama.
    const byPlatform = new Map<StorePlatform, PublicStoreLink>();
    for (const link of links) {
      if (link.productId !== id) continue;
      byPlatform.set(link.platform, { platform: link.platform, label: link.label, url: link.url });
    }
    for (const link of links) {
      if (link.productId !== null) continue;
      if (byPlatform.has(link.platform)) continue;
      byPlatform.set(link.platform, { platform: link.platform, label: link.label, url: link.url });
    }

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      stock: product.stock,
      category: product.category.name,
      concerns: product.concerns.map((concern) => concern.name),
      ingredients: product.ingredients,
      howToUse: product.howToUse,
      bpomNumber: product.bpomNumber,
      halalNumber: product.halalNumber,
      textureUrls: product.textureUrls,
      reviews: product.testimonials,
      storeLinks: [...byPlatform.values()],
    };
  } catch {
    return null;
  }
}

export async function getProductIds(): Promise<string[]> {
  try {
    const rows = await getPrisma().product.findMany({ select: { id: true }, take: 24 });
    return rows.map((row) => row.id);
  } catch {
    return [];
  }
}

export async function getProductSitemap() {
  try {
    return await getPrisma().product.findMany({
      select: { id: true, updatedAt: true },
    });
  } catch {
    return [];
  }
}

export const CATALOG_PAGE_SIZE = 6;

export type CatalogFilter = {
  category?: string;
  concern?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
};

export type CatalogPageData = {
  products: CatalogProduct[];
  categories: string[];
  concerns: string[];
  total: number;
  page: number;
  pageCount: number;
  failed: boolean;
};

export async function getCatalogPage(filter: CatalogFilter = {}): Promise<CatalogPageData> {
  try {
    const prisma = getPrisma();
    const where: Prisma.ProductWhereInput = {
      ...(filter.category ? { category: { name: filter.category } } : {}),
      ...(filter.concern ? { concerns: { some: { name: filter.concern } } } : {}),
      ...(filter.minPrice !== undefined || filter.maxPrice !== undefined
        ? {
            price: {
              ...(filter.minPrice !== undefined ? { gte: filter.minPrice } : {}),
              ...(filter.maxPrice !== undefined ? { lt: filter.maxPrice } : {}),
            },
          }
        : {}),
    };

    const [categories, concerns, total] = await Promise.all([
      prisma.category.findMany({ orderBy: { createdAt: "asc" }, select: { name: true } }),
      prisma.skinConcern.findMany({ orderBy: { createdAt: "asc" }, select: { name: true } }),
      prisma.product.count({ where }),
    ]);

    const pageCount = Math.max(1, Math.ceil(total / CATALOG_PAGE_SIZE));
    const page = Math.min(Math.max(1, filter.page ?? 1), pageCount);

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "asc" },
      skip: (page - 1) * CATALOG_PAGE_SIZE,
      take: CATALOG_PAGE_SIZE,
      include: {
        category: { select: { name: true, imageUrl: true } },
        concerns: { select: { name: true } },
      },
    });

    return {
      categories: categories.map((row) => row.name),
      concerns: concerns.map((row) => row.name),
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        stock: product.stock,
        category: product.category.name,
        concerns: product.concerns.map((concern) => concern.name),
      })),
      total,
      page,
      pageCount,
      failed: false,
    };
  } catch {
    return {
      products: [],
      categories: [],
      concerns: [],
      total: 0,
      page: 1,
      pageCount: 1,
      failed: true,
    };
  }
}
