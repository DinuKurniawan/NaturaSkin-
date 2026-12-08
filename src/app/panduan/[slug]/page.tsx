import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/article-body";
import ArticleCard from "@/components/article-card";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  ARTICLE_KIND_LABELS,
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Panduan tidak ditemukan · NaturaSkin" };

  return {
    title: `${article.title} · NaturaSkin`,
    description: article.excerpt,
    alternates: { canonical: `/panduan/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/panduan/${article.slug}`,
      publishedTime: article.createdAt.toISOString(),
      modifiedTime: article.updatedAt.toISOString(),
      images: article.imageUrl ? [article.imageUrl] : undefined,
    },
  };
}

// ponytail: artikel dibaca dari database; rute tidak dijanjikan instan.
export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";
const eyebrow = "text-[11px] font-medium uppercase tracking-[0.22em] text-skin-body";

export default async function ArtikelPage({ params }: Params) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.slug, article.kind);
  const publishedDate = formatDate(article.createdAt);
  const updatedDate = formatDate(article.updatedAt);
  const dateLine =
    publishedDate === updatedDate
      ? `Terbit ${publishedDate}`
      : `Terbit ${publishedDate} · Diperbarui ${updatedDate}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.createdAt.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    mainEntityOfPage: `${SITE_URL}/panduan/${article.slug}`,
    author: { "@type": "Organization", name: "NaturaSkin" },
    publisher: { "@type": "Organization", name: "NaturaSkin" },
    ...(article.imageUrl ? { image: `${SITE_URL}${article.imageUrl}` } : {}),
  };

  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Remah roti"
            className="text-[11px] uppercase tracking-[0.14em] text-skin-muted"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/panduan"
                  className={`inline-flex min-h-11 items-center underline-offset-4 hover:text-skin-olive hover:underline ${focus}`}
                >
                  Panduan
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li
                aria-current="page"
                className="max-w-[18rem] truncate text-skin-body normal-case tracking-normal"
              >
                {article.title}
              </li>
            </ol>
          </nav>

          <header className="mt-6 max-w-3xl">
            <p className={eyebrow}>
              {ARTICLE_KIND_LABELS[article.kind]} · {article.readingMinutes} menit baca
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-skin-olive sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-skin-body">{article.excerpt}</p>
            <p className="mt-4 text-xs text-skin-muted">{dateLine} · Data contoh</p>
          </header>

          {article.imageUrl && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-skin-sand">
              <Image
                src={article.imageUrl}
                alt={`Ilustrasi contoh untuk ${article.title}`}
                fill
                sizes="(min-width: 1280px) 1152px, 100vw"
                loading="eager"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
            <ArticleBody content={article.content} />

            <aside aria-label="Catatan artikel" className="lg:pt-1">
              <div className="rounded-xl border border-skin-line bg-skin-shell p-5">
                <h2 className="font-display text-xl text-skin-olive">Sebelum mencoba</h2>
                <p className="mt-3 text-sm leading-relaxed text-skin-body">
                  Materi ini bersifat umum. Hentikan produk yang membuat kulit perih atau
                  memerah, dan tanyakan ke dokter kulit bila punya kondisi khusus.
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-skin-sand p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-body">
                  Lanjutkan
                </p>
                <ul className="mt-3 space-y-1">
                  <li>
                    <Link
                      href="/produk"
                      className={`inline-flex min-h-11 items-center text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
                    >
                      Lihat katalog produk
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/paket"
                      className={`inline-flex min-h-11 items-center text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
                    >
                      Mulai dari paket
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/kontak"
                      className={`inline-flex min-h-11 items-center text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
                    >
                      Tanya lewat kontak
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <section aria-labelledby="baca-juga" className="mt-16 border-t border-skin-line pt-12">
              <p className={eyebrow}>Baca juga</p>
              <h2
                id="baca-juga"
                className="mt-3 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
              >
                Tulisan terkait.
              </h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <li key={item.id}>
                    <ArticleCard article={item} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="mt-16 max-w-2xl rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
            Halaman ini bagian dari situs demo. Artikel dan gambar di atas adalah data contoh,
            bukan klaim medis atau hasil uji.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
