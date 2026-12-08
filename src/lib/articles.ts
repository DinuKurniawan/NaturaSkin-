import type { ArticleKind } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

export type PublicArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  kind: ArticleKind;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  readingMinutes: number;
};

export type PublicArticle = PublicArticleSummary & {
  content: string;
};

export type ArticleList = {
  articles: PublicArticleSummary[];
  failed: boolean;
};

export const ARTICLE_KIND_LABELS: Record<ArticleKind, string> = {
  PANDUAN: "Panduan",
  ARTIKEL: "Artikel",
};

export const readingMinutes = (content: string) =>
  Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));

export async function getArticleList(): Promise<ArticleList> {
  try {
    const rows = await getPrisma().article.findMany({
      where: { published: true },
      orderBy: [{ createdAt: "desc" }, { title: "asc" }],
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        kind: true,
        imageUrl: true,
        createdAt: true,
        updatedAt: true,
        content: true,
      },
    });

    return {
      failed: false,
      articles: rows.map((article) => ({
        id: article.id,
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        kind: article.kind,
        imageUrl: article.imageUrl,
        createdAt: article.createdAt,
        updatedAt: article.updatedAt,
        readingMinutes: readingMinutes(article.content),
      })),
    };
  } catch {
    return { articles: [], failed: true };
  }
}

export async function getArticleBySlug(slug: string): Promise<PublicArticle | null> {
  try {
    const article = await getPrisma().article.findFirst({
      where: { slug, published: true },
    });
    if (!article) return null;

    return {
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      kind: article.kind,
      imageUrl: article.imageUrl,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
      readingMinutes: readingMinutes(article.content),
      content: article.content,
    };
  } catch {
    return null;
  }
}

export async function getRelatedArticles(
  slug: string,
  kind: ArticleKind,
): Promise<PublicArticleSummary[]> {
  try {
    const prisma = getPrisma();
    const sameKind = await prisma.article.findMany({
      where: { published: true, kind, slug: { not: slug } },
      orderBy: { createdAt: "desc" },
      take: 2,
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        kind: true,
        imageUrl: true,
        createdAt: true,
        updatedAt: true,
        content: true,
      },
    });

    const rows =
      sameKind.length >= 2
        ? sameKind
        : [
            ...sameKind,
            ...(await prisma.article.findMany({
              where: {
                published: true,
                slug: { not: slug, notIn: sameKind.map((article) => article.slug) },
              },
              orderBy: { createdAt: "desc" },
              take: 2 - sameKind.length,
              select: {
                id: true,
                slug: true,
                title: true,
                excerpt: true,
                kind: true,
                imageUrl: true,
                createdAt: true,
                updatedAt: true,
                content: true,
              },
            })),
          ];

    return rows.map((article) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      kind: article.kind,
      imageUrl: article.imageUrl,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
      readingMinutes: readingMinutes(article.content),
    }));
  } catch {
    return [];
  }
}

export async function getArticleSlugs(): Promise<string[]> {
  try {
    const rows = await getPrisma().article.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return rows.map((row) => row.slug);
  } catch {
    return [];
  }
}

export async function getArticleSitemap() {
  try {
    return await getPrisma().article.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });
  } catch {
    return [];
  }
}
