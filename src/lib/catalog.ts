import type { Prisma } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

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
};

export type PublicProduct = CatalogProduct & {
  ingredients: string[];
  howToUse: string | null;
  bpomNumber: string | null;
  halalNumber: string | null;
};

const EMPTY: Catalog = {
  categories: [],
  products: [],
  testimonials: [],
  media: [],
};

export async function getCatalog(): Promise<Catalog> {
  try {
    const prisma = getPrisma();
    const [products, testimonials, media] = await Promise.all([
      prisma.product.findMany({
        orderBy: { createdAt: "asc" },
        take: 12,
        include: {
          category: { select: { name: true } },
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

    const mapped: CatalogProduct[] = products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      stock: product.stock,
      category: product.category.name,
      concerns: product.concerns.map((concern) => concern.name),
    }));

    const categories = new Map<string, CatalogCategory>();
    for (const product of mapped) {
      if (categories.has(product.category)) continue;
      categories.set(product.category, {
        id: product.category,
        name: product.category,
        imageUrl: product.imageUrl,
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
    };
  } catch {
    // Tanpa database halaman publik tetap tampil, hanya tanpa katalog.
    return EMPTY;
  }
}

export async function getPublicProduct(id: string): Promise<PublicProduct | null> {
  try {
    const product = await getPrisma().product.findUnique({
      where: { id },
      include: {
        category: { select: { name: true } },
        concerns: { select: { name: true } },
      },
    });
    if (!product) return null;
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
        category: { select: { name: true } },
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
