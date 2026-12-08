import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteMedia } from "../actions";
import MediaForm from "../media-form";

export const metadata: Metadata = {
  title: "Ubah media · Dashboard",
};

export const instant = false;

export default async function MediaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "content_writer");

  const { id } = await params;
  const media = await getPrisma().mediaMention.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      outlet: true,
      kind: true,
      year: true,
      url: true,
      logoUrl: true,
      published: true,
    },
  });

  if (!media) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/media"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke media
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah media atau awards
      </h1>
      <p className="mt-1 text-sm text-dash-body">{media.title}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <MediaForm media={media} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteMedia.bind(null, media.id)}>
            <ConfirmSubmit
              message={`Hapus "${media.title}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus entri
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
