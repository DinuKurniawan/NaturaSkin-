"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createTestimonial, updateTestimonial, type FormState } from "./actions";

type TestimonialDefaults = {
  id: string;
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
  beforeUrl: string | null;
  afterUrl: string | null;
  published: boolean;
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const label = "block text-sm font-medium text-dash-text";

const fileField =
  "block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-xl bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan testimoni"}
    </button>
  );
}

export default function TestimonialForm({
  testimonial,
}: {
  testimonial?: TestimonialDefaults;
}) {
  const action = testimonial
    ? updateTestimonial.bind(null, testimonial.id)
    : createTestimonial;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className={label}>
            Nama pengulas
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            defaultValue={testimonial?.name}
            placeholder="Contoh: Rani"
            className={field}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="detail" className={label}>
            Keterangan singkat
          </label>
          <input
            id="detail"
            name="detail"
            maxLength={120}
            defaultValue={testimonial?.detail ?? ""}
            placeholder="Contoh: Bandung, kulit kombinasi"
            className={field}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="quote" className={label}>
          Isi testimoni
        </label>
        <textarea
          id="quote"
          name="quote"
          required
          minLength={10}
          maxLength={1000}
          rows={5}
          defaultValue={testimonial?.quote}
          placeholder="Tulis testimoni apa adanya dari pengulas."
          className="w-full rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20"
        />
        <p className="text-xs text-dash-muted">
          Maksimal 1000 karakter. Jangan mengarang isi atau menambah klaim produk.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="rating" className={label}>
          Rating
        </label>
        <select
          id="rating"
          name="rating"
          defaultValue={testimonial?.rating ?? ""}
          className={field}
        >
          <option value="">Tanpa rating</option>
          <option value="5">5</option>
          <option value="4">4</option>
          <option value="3">3</option>
          <option value="2">2</option>
          <option value="1">1</option>
        </select>
      </div>

      <fieldset className="space-y-4">
        <legend className={label}>Foto sebelum dan sesudah (opsional)</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="before" className="text-sm text-dash-body">
              Sebelum
            </label>
            {testimonial?.beforeUrl && (
              <Image
                src={testimonial.beforeUrl}
                alt=""
                width={96}
                height={96}
                className="size-24 rounded-xl border border-dash-border bg-dash-canvas object-contain"
              />
            )}
            <input
              id="before"
              name="before"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className={fileField}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="after" className="text-sm text-dash-body">
              Sesudah
            </label>
            {testimonial?.afterUrl && (
              <Image
                src={testimonial.afterUrl}
                alt=""
                width={96}
                height={96}
                className="size-24 rounded-xl border border-dash-border bg-dash-canvas object-contain"
              />
            )}
            <input
              id="after"
              name="after"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className={fileField}
            />
          </div>
        </div>
        <p className="text-xs text-dash-muted">
          JPG, PNG, atau WebP. Maksimal 5 MB per foto. Gunakan foto asli pengulas dengan izin.
        </p>
      </fieldset>

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-dash-text">
        <input
          type="checkbox"
          name="published"
          defaultChecked={testimonial?.published ?? false}
          className="size-5 rounded border-dash-border text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        />
        Tayangkan di situs publik
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton />
        <Link
          href="/dashboard/testimoni"
          className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
