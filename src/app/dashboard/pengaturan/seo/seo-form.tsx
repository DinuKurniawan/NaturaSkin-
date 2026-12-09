"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { SiteSettings } from "@/lib/settings";
import { saveSeo, type FormState } from "./actions";

const input =
  "h-12 w-full rounded-xl border border-dash-border bg-white px-3.5 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";
const label = "block text-sm font-medium text-dash-text";
const hint = "mt-1 text-xs text-dash-muted";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-xl bg-dash-teal-500 px-6 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan pengaturan"}
    </button>
  );
}

export default function SeoForm({ defaults }: { defaults: SiteSettings }) {
  const [state, formAction] = useActionState<FormState, FormData>(saveSeo, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="rounded-xl border border-dash-success/40 bg-dash-success-bg px-4 py-3 text-sm font-medium text-dash-teal-700"
        >
          {state.success}
        </p>
      )}

      <div className="space-y-2">
        <label htmlFor="seoTitle" className={label}>
          Judul halaman
        </label>
        <input
          id="seoTitle"
          name="seoTitle"
          required
          minLength={10}
          maxLength={70}
          defaultValue={defaults.seoTitle}
          className={input}
        />
        <p className={hint}>Tampil sebagai judul biru di hasil pencarian Google.</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="seoDescription" className={label}>
          Deskripsi halaman
        </label>
        <textarea
          id="seoDescription"
          name="seoDescription"
          required
          minLength={20}
          maxLength={160}
          rows={3}
          defaultValue={defaults.seoDescription}
          className={`${input} h-auto py-2.5`}
        />
        <p className={hint}>Ringkasan yang muncul di bawah judul hasil pencarian.</p>
      </div>

      <fieldset className="space-y-4 border-t border-dash-border pt-4">
        <legend className="sr-only">Analytics</legend>
        <p className="text-xs text-dash-muted">
          Kosongkan kalau belum dipakai. Skrip dimuat setelah halaman tampil, bukan di
          awal.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="gaId" className={label}>
              Measurement ID Google Analytics
            </label>
            <input
              id="gaId"
              name="gaId"
              maxLength={25}
              defaultValue={defaults.gaId}
              placeholder="G-XXXXXXXXXX"
              className={input}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="pixelId" className={label}>
              ID Meta Pixel
            </label>
            <input
              id="pixelId"
              name="pixelId"
              inputMode="numeric"
              maxLength={20}
              defaultValue={defaults.pixelId}
              placeholder="123456789012345"
              className={input}
            />
          </div>
        </div>
      </fieldset>

      <div className="flex justify-end border-t border-dash-border pt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
