"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createArticle, updateArticle, type FormState } from "./actions";

type ArticleDefaults = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  kind: string;
  imageUrl: string | null;
  published: boolean;
};

const KIND_LABELS: Record<string, string> = {
  PANDUAN: "Panduan langkah demi langkah",
  ARTIKEL: "Artikel bacaan",
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const area =
  "w-full rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const label = "block text-sm font-medium text-dash-text";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-xl bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan tulisan"}
    </button>
  );
}

export default function ArticleForm({ article }: { article?: ArticleDefaults }) {
  const action = article ? updateArticle.bind(null, article.id) : createArticle;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-[1fr_14rem]">
        <div className="space-y-2">
          <label htmlFor="title" className={label}>
            Judul
          </label>
          <input
            id="title"
            name="title"
            required
            minLength={2}
            maxLength={120}
            defaultValue={article?.title}
            placeholder="Contoh: Urutan skincare pagi dan malam"
            className={field}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="kind" className={label}>
            Jenis
          </label>
          <select id="kind" name="kind" defaultValue={article?.kind ?? "PANDUAN"} className={field}>
            {Object.entries(KIND_LABELS).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="slug" className={label}>
          Slug
        </label>
        <input
          id="slug"
          name="slug"
          maxLength={80}
          defaultValue={article?.slug}
          placeholder="urutan-skincare-pagi-malam"
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          className={field}
        />
        <p className="text-xs text-dash-muted">
          Dipakai di URL `/panduan/slug`. Kosongkan saat membuat baru untuk mengisi otomatis dari
          judul. Huruf kecil, angka, dan tanda hubung.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="excerpt" className={label}>
          Ringkasan
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          minLength={10}
          maxLength={300}
          rows={3}
          defaultValue={article?.excerpt}
          placeholder="Satu atau dua kalimat yang muncul di daftar panduan dan hasil pencarian."
          className={area}
        />
        <p className="text-xs text-dash-muted">Maksimal 300 karakter. Tulis apa adanya.</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="content" className={label}>
          Isi
        </label>
        <textarea
          id="content"
          name="content"
          required
          minLength={50}
          maxLength={20000}
          rows={20}
          defaultValue={article?.content}
          placeholder={`## Subjudul\n\nParagraf pertama.\n\n1. Langkah pertama\n2. Langkah kedua\n\n- Catatan tambahan`}
          className={`${area} font-mono text-[13px] leading-relaxed`}
        />
        <p className="text-xs text-dash-muted">
          Format sederhana: `## ` untuk subjudul, `- ` untuk daftar butir, `1. ` untuk daftar
          bernomor, dan baris kosong sebagai pemisah paragraf. Tulis klaim hanya bila sumbernya
          jelas.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="image" className={label}>
          Gambar sampul
        </label>
        {article?.imageUrl && (
          <Image
            src={article.imageUrl}
            alt=""
            width={320}
            height={180}
            className="h-32 w-56 rounded-xl border border-dash-border bg-dash-canvas object-contain"
          />
        )}
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
        />
        <p className="text-xs text-dash-muted">
          JPG, PNG, atau WebP, maksimal 5 MB. Pakai foto sendiri, bukan gambar berhak cipta.
        </p>
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-dash-text">
        <input
          type="checkbox"
          name="published"
          defaultChecked={article?.published ?? false}
          className="size-5 rounded border-dash-border text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        />
        Tayangkan di situs publik
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton />
        <Link
          href="/dashboard/panduan"
          className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
