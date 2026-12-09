"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendContactMessage, type ContactState } from "./actions";

const field =
  "h-12 w-full rounded-none border border-skin-line bg-skin-cream/50 px-4 text-base text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:bg-skin-shell focus:ring-1 focus:ring-skin-olive/20";

const labelClass = "block text-[13px] font-medium text-skin-ink";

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
      {pending ? "Mengirim..." : "Kirim pesan"}
    </button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useActionState<ContactState, FormData>(
    sendContactMessage,
    {},
  );

  if (state.success) {
    return (
      <div role="status" className="mt-8 border-t border-skin-line pt-8">
        <p className="font-display text-3xl leading-tight text-skin-olive sm:text-4xl">
          Pesan sudah tercatat.
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-skin-body">
          Pesanmu masuk ke dashboard situs demo ini. Belum ada email balasan otomatis.
        </p>
        <Link
          href="/kontak"
          className={`mt-6 inline-flex min-h-12 items-center rounded-full border border-skin-olive/30 px-6 text-sm font-medium text-skin-olive transition-colors hover:bg-skin-sage ${focus}`}
        >
          Kirim pesan lain
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-7 space-y-5">
      {state.error && (
        <p
          role="alert"
          className="border-l-2 border-skin-danger bg-skin-sand px-4 py-3 text-sm text-skin-danger"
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

      <div className="space-y-2">
        <label htmlFor="message" className={labelClass}>
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          placeholder="Tulis pertanyaan tentang produk, stok, atau pesanan."
          className="w-full resize-y rounded-none border border-skin-line bg-skin-cream/50 px-4 py-3 text-base leading-relaxed text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:bg-skin-shell focus:ring-1 focus:ring-skin-olive/20"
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

      <div className="pt-1">
        <SubmitButton />
      </div>
    </form>
  );
}
