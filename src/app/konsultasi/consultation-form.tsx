"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { SKIN_CONCERNS, SKIN_TYPES } from "@/lib/consultation-options";
import { sendConsultation, type ConsultationState } from "./actions";

const field =
  "h-11 w-full rounded-lg border border-skin-body/60 bg-skin-shell px-3 text-sm text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:ring-2 focus:ring-skin-olive/20";

const labelClass = "block text-sm font-medium text-skin-ink";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-full bg-skin-olive px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Mengirim..." : "Kirim konsultasi"}
    </button>
  );
}

export default function ConsultationForm() {
  const [state, formAction] = useActionState<ConsultationState, FormData>(
    sendConsultation,
    {},
  );

  if (state.success) {
    return (
      <div role="status" className="py-6 text-center">
        <span
          aria-hidden="true"
          className="mx-auto flex size-12 items-center justify-center rounded-full bg-skin-sage text-skin-olive"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h2 className="mt-4 text-lg font-semibold text-skin-ink">Konsultasi tercatat</h2>
        <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-skin-body">
          Ceritamu masuk ke Inbox Konsultasi di dashboard situs demo ini. Belum ada email
          balasan otomatis dan tidak ada janji waktu respons.
        </p>
        <a
          href="/konsultasi"
          className={`mt-5 inline-flex h-11 items-center rounded-lg border border-skin-line px-4 text-sm font-medium text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
        >
          Tulis konsultasi lain
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-skin-danger/25 bg-skin-shell px-4 py-3 text-sm text-skin-danger"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className={labelClass}>
            Nama
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Nama kamu"
            className={field}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="nama@email.com"
            className={field}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="phone" className={labelClass}>
          Nomor telepon (opsional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          minLength={6}
          maxLength={30}
          autoComplete="tel"
          placeholder="08xxxxxxxxxx"
          className={field}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="skinType" className={labelClass}>
            Jenis kulit
          </label>
          <select id="skinType" name="skinType" required defaultValue="" className={field}>
            <option value="" disabled>
              Pilih jenis kulit
            </option>
            {SKIN_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="concern" className={labelClass}>
            Keluhan utama
          </label>
          <select id="concern" name="concern" required defaultValue="" className={field}>
            <option value="" disabled>
              Pilih keluhan
            </option>
            {SKIN_CONCERNS.map((concern) => (
              <option key={concern} value={concern}>
                {concern}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className={labelClass}>
          Ceritakan kulitmu
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder="Contoh: kulit terasa kering setelah mencuci muka, dan saya baru mulai rutinitas dua produk."
          className="w-full rounded-lg border border-skin-body/60 bg-skin-shell px-3 py-2 text-sm text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:ring-2 focus:ring-skin-olive/20"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="rounded-lg bg-skin-sand px-4 py-3 text-xs leading-relaxed text-skin-body">
        Formulir ini untuk pertanyaan umum seputar produk, bukan diagnosis atau resep. Jangan
        kirim foto kondisi kulit yang sensitif. Bila kulit nyeri, bernanah, atau bereaksi hebat,
        hentikan produk dan temui dokter kulit.
      </p>

      <div className="pt-1">
        <SubmitButton />
      </div>
    </form>
  );
}
