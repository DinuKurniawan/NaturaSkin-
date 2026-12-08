import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { deleteTestimonial } from "../actions";
import TestimonialForm from "../testimonial-form";

export const metadata: Metadata = {
  title: "Ubah testimoni · Dashboard",
};

export const instant = false;

export default async function TestimoniEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("super_admin", "content_writer");

  const { id } = await params;
  const testimonial = await getPrisma().testimonial.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      detail: true,
      quote: true,
      rating: true,
      beforeUrl: true,
      afterUrl: true,
      published: true,
    },
  });

  if (!testimonial) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/dashboard/testimoni"
        className="inline-flex h-11 items-center text-sm font-medium text-dash-body transition-colors hover:text-dash-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
      >
        Kembali ke testimoni
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-dash-strong">
        Ubah testimoni
      </h1>
      <p className="mt-1 text-sm text-dash-body">{testimonial.name}</p>

      <div className="mt-8 rounded-lg border border-dash-border bg-white p-5 sm:p-6">
        <TestimonialForm testimonial={testimonial} />

        <div className="mt-8 border-t border-dash-border pt-6">
          <form action={deleteTestimonial.bind(null, testimonial.id)}>
            <ConfirmSubmit
              message={`Hapus testimoni "${testimonial.name}"? Tindakan ini permanen.`}
              className="flex h-11 items-center rounded-lg border border-dash-danger-text/30 px-4 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Hapus testimoni
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </main>
  );
}
