"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createMedia, updateMedia, type FormState } from "./actions";

const KIND_LABELS: Record<string, string> = {
  MEDIA: "Liputan media",
  AWARD: "Penghargaan",
  INFLUENCER: "Kolaborasi influencer",
};

type MediaDefaults = {
  id: string;
  title: string;
  outlet: string;
  kind: string;
  year: number | null;
  url: string | null;
  logoUrl: string | null;
  published: boolean;
};

const field =
  "h-11 w-full rounded-lg border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const label = "block text-sm font-medium text-dash-text";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan data"}
    </button>
  );
}

export default function MediaForm({ media }: { media?: MediaDefaults }) {
  const action = media ? updateMedia.bind(null, media.id) : createMedia;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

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
          defaultValue={media?.title}
          placeholder="Contoh: Best Local Skincare 2026"
          className={field}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="outlet" className={label}>
            Media atau penyelenggara
          </label>
          <input
            id="outlet"
            name="outlet"
            required
            minLength={2}
            maxLength={80}
            defaultValue={media?.outlet}
            placeholder="Contoh: Female Daily"
            className={field}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="kind" className={label}>
            Jenis
          </label>
          <select
            id="kind"
            name="kind"
            defaultValue={media?.kind ?? "MEDIA"}
            className={field}
          >
            {Object.entries(KIND_LABELS).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="year" className={label}>
            Tahun
          </label>
          <input
            id="year"
            name="year"
            type="number"
            min={1900}
            max={2100}
            step={1}
            inputMode="numeric"
            defaultValue={media?.year ?? ""}
            placeholder="2026"
            className={field}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="url" className={label}>
            Tautan sumber
          </label>
          <input
            id="url"
            name="url"
            type="url"
            defaultValue={media?.url ?? ""}
            placeholder="https://"
            className={field}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="logo" className={label}>
          Logo media atau lencana
        </label>
        {media?.logoUrl && (
          <Image
            src={media.logoUrl}
            alt=""
            width={96}
            height={96}
            className="size-24 rounded-md border border-dash-border bg-white object-contain p-2"
          />
        )}
        <input
          id="logo"
          name="logo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="block w-full cursor-pointer rounded-lg border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
        />
        <p className="text-xs text-dash-muted">
          PNG transparan paling rapi. JPG, PNG, atau WebP, maksimal 5 MB.
        </p>
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-dash-text">
        <input
          type="checkbox"
          name="published"
          defaultChecked={media?.published ?? false}
          className="size-5 rounded border-dash-border text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        />
        Tayangkan di situs publik
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton />
        <Link
          href="/dashboard/media"
          className="flex h-11 items-center rounded-lg px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
