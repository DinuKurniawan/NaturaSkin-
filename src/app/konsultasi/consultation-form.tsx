"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { SKIN_CONCERNS, SKIN_TYPES } from "@/lib/consultation-options";
import { sendConsultation, type ConsultationState } from "./actions";

const field =
  "h-12 w-full rounded-none border border-skin-line bg-skin-cream/50 px-4 text-base text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:bg-skin-shell focus:ring-1 focus:ring-skin-olive/20";

const labelClass = "block text-[13px] font-medium text-skin-ink";

function Required() {
  return (
    <span aria-hidden="true" className="text-skin-danger">
      {" "}
      *
    </span>
  );
}

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex h-12 items-center rounded-full bg-skin-olive px-7 text-sm font-medium text-skin-cream transition-colors hover:bg-skin-olive-deep disabled:cursor-not-allowed disabled:opacity-70 ${focus}`}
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
      <div role="status" className="mt-8 border-t border-skin-line pt-8">
        <p className="font-display text-3xl leading-tight text-skin-olive sm:text-4xl">
          Ceritamu sudah tercatat.
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-skin-body">
          Ceritamu masuk ke Inbox Konsultasi di dashboard situs demo ini. Belum ada email
          balasan otomatis dan tidak ada janji waktu respons.
        </p>
        <Link
          href="/konsultasi"
          className={`mt-6 inline-flex min-h-12 items-center rounded-full border border-skin-olive/30 px-6 text-sm font-medium text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
        >
          Tulis konsultasi lain
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-8 space-y-8">
      {state.error && (
        <p
          role="alert"
          className="border-l-2 border-skin-danger bg-skin-sand px-4 py-3 text-sm text-skin-danger"
        >
          {state.error}
        </p>
      )}

      <div className="space-y-5">
        <h3 className="font-display text-2xl leading-none text-skin-olive">Tentang kamu</h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className={labelClass}>
              Nama
              <Required />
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
              <Required />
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
            Nomor telepon <span className="font-normal text-skin-muted">(opsional)</span>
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
      </div>

      <div className="space-y-5 border-t border-skin-line pt-7">
        <h3 className="font-display text-2xl leading-none text-skin-olive">Kulitmu</h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="skinType" className={labelClass}>
              Jenis kulit
              <Required />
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
              <Required />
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
      </div>

      <div className="space-y-2 border-t border-skin-line pt-7">
        <h3 className="font-display text-2xl leading-none text-skin-olive">Ceritamu</h3>
        <label htmlFor="message" className="block pt-2 text-[13px] font-medium text-skin-ink">
          Ceritakan kulitmu
          <Required />
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder="Contoh: kulit terasa kering setelah mencuci muka, dan saya baru mulai rutinitas dua produk."
          className="w-full resize-y rounded-none border border-skin-line bg-skin-cream/50 px-4 py-3 text-base leading-relaxed text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:bg-skin-shell focus:ring-1 focus:ring-skin-olive/20"
        />
        <p className="text-xs leading-relaxed text-skin-muted">
          Jangan kirim foto wajah, data medis, atau data sensitif lain.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-3 bg-skin-sand p-5">
        <h3 className="font-display text-xl leading-tight text-skin-olive">Sebelum mengirim</h3>
        <ul className="space-y-2 text-sm leading-relaxed text-skin-body">
          <li>Tidak ada diagnosis, resep, atau janji hasil perawatan.</li>
          <li>Tidak ada janji waktu balasan; situs ini hanya demo.</li>
          <li>Bila kulit nyeri, bernanah, atau bereaksi hebat, temui dokter kulit.</li>
        </ul>
      </div>

      <div className="flex flex-col gap-3 border-t border-skin-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="max-w-xs text-xs leading-relaxed text-skin-muted">
          Jawaban masuk ke dashboard demo, bukan ke tenaga medis.
        </p>
      </div>
    </form>
  );
}
