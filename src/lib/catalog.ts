import { getPrisma } from "@/lib/prisma";

export type CatalogProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  stock: "READY" | "SOLD_OUT";
  category: string;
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
        include: { category: { select: { name: true } } },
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
      include: { category: { select: { name: true } } },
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
