import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/article-body";
import ArticleImage from "@/components/article-image";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  ARTICLE_KIND_LABELS,
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { getContent, rowsOf } from "@/lib/content";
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
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive";

export default async function ArtikelPage({ params }: Params) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [related, content] = await Promise.all([
    getRelatedArticles(article.slug, article.kind),
    getContent(),
  ]);
  const sideLinks = rowsOf(content, "guideSideLinks").filter((row) => row.label && row.href);
  const publishedDate = formatDate(article.createdAt);
  const updatedDate = formatDate(article.updatedAt);
  const dateLine =
    publishedDate === updatedDate
      ? `Terbit ${publishedDate}.`
      : `Terbit ${publishedDate}, diperbarui ${updatedDate}.`;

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

      <main className="flex-1">
        <div className="border-b border-skin-line">
          <nav
            aria-label="Remah roti"
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 text-xs text-skin-muted sm:px-6"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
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
                className="max-w-[16rem] truncate text-skin-body sm:max-w-xs"
              >
                {article.title}
              </li>
            </ol>
            <p className="hidden font-display text-sm italic text-skin-muted md:block">
              Jurnal NaturaSkin
            </p>
          </nav>
        </div>

        <article className="mx-auto max-w-7xl px-4 sm:px-6">
          <header className="grid gap-10 pt-10 pb-12 md:grid-cols-12 md:gap-8 md:pt-14 md:pb-16">
            <div className="md:col-span-7">
              <p className="font-display text-lg leading-none italic text-skin-body">
                {ARTICLE_KIND_LABELS[article.kind]}, {article.readingMinutes} menit baca
              </p>
              <h1 className="mt-5 text-balance font-display text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.98] tracking-[-0.015em] text-skin-olive">
                {article.title}
              </h1>
              <p className="mt-7 max-w-xl border-t border-skin-olive/25 pt-5 font-display text-xl leading-[1.45] text-skin-body sm:text-2xl">
                {article.excerpt}
              </p>
              <p className="mt-6 text-xs leading-relaxed text-skin-muted">
                {dateLine} Data contoh.
              </p>
            </div>

            {article.imageUrl && (
              <figure className="md:col-span-4 md:col-start-9 md:self-end">
                <div className="border border-skin-line bg-skin-shell p-2">
                  <ArticleImage
                    src={article.imageUrl}
                    alt={`Ilustrasi contoh untuk ${article.title}`}
                    sizes="(min-width: 1024px) 26rem, (min-width: 768px) 30vw, 92vw"
                    preload
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-display text-sm italic text-skin-muted">
                  <span>Foto contoh</span>
                  <span>NaturaSkin</span>
                </figcaption>
              </figure>
            )}
          </header>

          <div className="grid gap-10 border-t border-skin-line pt-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-20">
            <div className="lg:col-span-6 lg:col-start-3">
              <ArticleBody content={article.content} />
              <p className="mt-10 border-t border-skin-line pt-5 font-display text-base italic leading-relaxed text-skin-muted">
                Selesai. Materi ini bersifat umum dan bukan pengganti pemeriksaan dokter kulit.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-3 lg:col-start-10 lg:self-start">
              <section aria-labelledby="sebelum-mencoba" className="border-t border-skin-olive/40 pt-4">
                <h2
                  id="sebelum-mencoba"
                  className="font-display text-2xl leading-tight text-skin-olive"
                >
                  Sebelum mencoba
                </h2>
                <p className="mt-3 text-[13px] leading-relaxed text-skin-body">
                  Hentikan produk yang membuat kulit perih atau memerah, dan tanyakan ke dokter
                  kulit bila punya kondisi khusus.
                </p>
              </section>

              <nav aria-labelledby="lanjutkan" className="mt-8 border-t border-skin-line pt-4">
                <h2 id="lanjutkan" className="font-display text-lg italic text-skin-muted">
                  Lanjutkan
                </h2>
                <ul className="mt-2">
                  {sideLinks.map((link) => (
                    <li key={link.href} className="border-b border-skin-line">
                      <Link
                        href={link.href}
                        className={`inline-flex min-h-11 items-center text-sm text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>

          {related.length > 0 && (
            <section
              aria-labelledby="baca-juga"
              className="border-t border-skin-olive/30 pt-10 pb-14 lg:pt-12 lg:pb-20"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-skin-line pb-5">
                <div>
                  <p className="font-display text-xl italic text-skin-body">Baca juga</p>
                  <h2
                    id="baca-juga"
                    className="mt-2 font-display text-3xl leading-tight text-skin-olive sm:text-4xl"
                  >
                    Dari jurnal.
                  </h2>
                </div>
                <Link
                  href="/panduan"
                  className={`inline-flex min-h-11 items-center font-display text-base italic text-skin-body underline-offset-4 transition-colors hover:text-skin-olive hover:underline ${focus}`}
                >
                  Semua tulisan
                </Link>
              </div>

              <ul className="mt-2 grid md:grid-cols-2 md:gap-x-12">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/panduan/${item.slug}`}
                      className={`group block border-b border-skin-line py-6 underline-offset-4 ${focus}`}
                    >
                      <span className="block font-display text-sm italic text-skin-muted">
                        {ARTICLE_KIND_LABELS[item.kind]}, {item.readingMinutes} menit baca
                      </span>
                      <h3 className="mt-1 font-display text-2xl leading-snug text-skin-olive transition-colors group-hover:text-skin-olive-deep sm:text-3xl">
                        {item.title}
                      </h3>
                      <span className="mt-2 block max-w-xl text-sm leading-relaxed text-skin-body">
                        {item.excerpt}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="max-w-2xl border-t border-skin-line py-8 text-xs leading-relaxed text-skin-muted">
            Halaman ini bagian dari situs demo. Artikel dan gambar di atas adalah data contoh,
            bukan klaim medis atau hasil uji.
          </p>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
