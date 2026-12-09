import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteArticle } from "../actions";
import ArticleForm from "../article-form";

export const metadata: Metadata = {
  title: "Ubah panduan · Dashboard",
};

export const instant = false;

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

export default async function PanduanEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await io();
  await requireRole("super_admin", "content_writer");

  const { id } = await params;
  const article = await getPrisma().article.findUnique({
    where: { id },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      content: true,
      kind: true,
      imageUrl: true,
      published: true,
    },
  });

  if (!article) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/panduan"
        className={`${focus} inline-flex min-h-11 items-center gap-2 text-sm font-medium text-dash-body transition-colors hover:text-dash-teal-700`}
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 8H4M7.5 3.5 3 8l4.5 4.5" />
        </svg>
        Kembali ke skin guide
      </Link>

      <header className="skin-fade mt-4">
        <h1 className="font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-medium tracking-[-0.02em] text-dash-strong">
          Ubah tulisan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-dash-body">{article.title}</p>
      </header>

      <div className="mt-8 rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
        <ArticleForm article={article} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteArticle.bind(null, article.id)}>
            <ConfirmSubmit
              message={`Hapus "${article.title}"? Tindakan ini permanen.`}
              className={`${focus} flex h-11 items-center rounded-full border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg`}
            >
              Hapus tulisan
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
