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
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <Link
        href="/dashboard/media"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke papan
      </Link>

      <header className="mt-2 max-w-2xl skin-fade">
        <h1 className="font-display text-[clamp(2.8rem,5vw,4rem)] leading-[0.85] font-medium tracking-[-0.03em] text-dash-strong">
          Ubah pin
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-dash-body">{media.title}</p>
      </header>

      <div className="mt-8">
        <MediaForm media={media} />
      </div>

      <section className="mt-10 max-w-2xl rounded-[26px] bg-dash-danger-bg/40 p-5 ring-1 ring-dash-danger-text/20 sm:p-6">
        <h2 className="font-display text-2xl leading-none text-dash-strong">Hapus pin</h2>
        <p className="mt-2 text-xs leading-relaxed text-dash-muted">
          Pin hilang dari papan dan dari situs publik. Tindakan ini permanen.
        </p>
        <form action={deleteMedia.bind(null, media.id)} className="mt-4">
          <ConfirmSubmit
            message={`Hapus "${media.title}"? Tindakan ini permanen.`}
            className="flex h-11 items-center rounded-full border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
          >
            Hapus pin
          </ConfirmSubmit>
        </form>
      </section>
    </main>
  );
}
