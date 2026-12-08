import Link from "next/link";
import ArticleImage from "@/components/article-image";
import { ARTICLE_KIND_LABELS, type PublicArticleSummary } from "@/lib/articles";
import { formatDate } from "@/lib/format";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive";

export default function ArticleCard({
  article,
  index,
}: {
  article: PublicArticleSummary;
  index?: number;
}) {
  const href = `/panduan/${article.slug}`;

  return (
    <article className="group flex h-full flex-col">
      {article.imageUrl && (
        <figure>
          <Link
            href={href}
            aria-hidden="true"
            tabIndex={-1}
            className="block border border-skin-line bg-skin-shell p-1.5 transition-colors group-hover:border-skin-olive/40 sm:p-2"
          >
            <ArticleImage
              src={article.imageUrl}
              alt=""
              sizes="(min-width: 768px) 46vw, 92vw"
            />
          </Link>
          <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 font-display text-[13px] leading-none italic text-skin-muted">
            <span>Foto contoh</span>
            {index !== undefined && (
              <span aria-hidden="true">{String(index).padStart(2, "0")}</span>
            )}
          </figcaption>
        </figure>
      )}

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-skin-body">
          {ARTICLE_KIND_LABELS[article.kind]}
          <span aria-hidden="true"> · </span>
          {article.readingMinutes} menit baca
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.55rem,2.5vw,2rem)] leading-[1.05] text-skin-olive">
          <Link
            href={href}
            className={`underline-offset-4 transition-colors hover:underline ${focus}`}
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-skin-body">{article.excerpt}</p>
        <p className="mt-auto pt-4 font-display text-sm italic text-skin-muted">
          Terbit {formatDate(article.createdAt)}
        </p>
      </div>
    </article>
  );
}
