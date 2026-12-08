import Image from "next/image";
import Link from "next/link";
import { ARTICLE_KIND_LABELS, type PublicArticleSummary } from "@/lib/articles";
import { formatDate } from "@/lib/format";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

export default function ArticleCard({
  article,
  featured = false,
}: {
  article: PublicArticleSummary;
  featured?: boolean;
}) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-xl border border-skin-line bg-skin-shell ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <div
        className={`relative bg-skin-sand ${
          featured ? "aspect-[16/10] lg:aspect-auto" : "aspect-[16/10]"
        }`}
      >
        {article.imageUrl ? (
          <Image
            src={article.imageUrl}
            alt=""
            fill
            sizes={
              featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"
            }
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-display text-4xl text-skin-olive/25"
          >
            NaturaSkin
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-8 lg:p-10" : "p-6"}`}>
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-skin-olive">
          {ARTICLE_KIND_LABELS[article.kind]} · {article.readingMinutes} menit baca
        </p>
        <h3
          className={`mt-3 font-display leading-snug text-skin-olive ${
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          <Link
            href={`/panduan/${article.slug}`}
            className={`flex min-h-11 items-center underline-offset-4 transition-colors hover:underline ${focus}`}
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-skin-body">{article.excerpt}</p>
        <p className="mt-auto pt-5 text-xs text-skin-muted">
          Terbit {formatDate(article.createdAt)}
        </p>
      </div>
    </article>
  );
}
