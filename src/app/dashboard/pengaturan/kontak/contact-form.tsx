"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { SiteSettings } from "@/lib/settings";
import { saveContact, type FormState } from "./actions";

const input =
  "h-11 w-full rounded-lg border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";
const label = "block text-sm font-medium text-dash-text";
const hint = "mt-1 text-xs text-dash-muted";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan kontak"}
    </button>
  );
}

export default function ContactForm({ defaults }: { defaults: SiteSettings }) {
  const [state, formAction] = useActionState<FormState, FormData>(saveContact, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="rounded-lg border border-dash-success/40 bg-dash-success-bg px-4 py-3 text-sm font-medium text-dash-teal-700"
        >
          {state.success}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="whatsapp" className={label}>
            Nomor WhatsApp CS
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            maxLength={20}
            defaultValue={defaults.whatsapp}
            placeholder="6281234567890"
            className={input}
          />
          <p className={hint}>Dengan kode negara, tanpa tanda plus.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            maxLength={120}
            defaultValue={defaults.email}
            placeholder="halo@contoh.com"
            className={input}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="address" className={label}>
          Alamat
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
          maxLength={300}
          defaultValue={defaults.address}
          placeholder="Nama jalan, kota, kode pos"
          className={`${input} h-auto py-2.5`}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="instagram" className={label}>
            Link Instagram
          </label>
          <input
            id="instagram"
            name="instagram"
            type="url"
            maxLength={300}
            defaultValue={defaults.instagram}
            placeholder="https://instagram.com/namaakun"
            className={input}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="tiktok" className={label}>
            Link TikTok
          </label>
          <input
            id="tiktok"
            name="tiktok"
            type="url"
            maxLength={300}
            defaultValue={defaults.tiktok}
            placeholder="https://tiktok.com/@namaakun"
            className={input}
          />
        </div>
      </div>

      <div className="flex justify-end border-t border-dash-border pt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
