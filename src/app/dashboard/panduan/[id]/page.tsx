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
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/panduan"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke skin guide
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah panduan atau artikel
      </h1>
      <p className="mt-1 text-sm text-dash-body">{article.title}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <ArticleForm article={article} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteArticle.bind(null, article.id)}>
            <ConfirmSubmit
              message={`Hapus "${article.title}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus tulisan
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
