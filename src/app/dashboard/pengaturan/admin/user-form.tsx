"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ROLE_OPTIONS } from "@/lib/roles";
import { createUser, type FormState } from "./actions";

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
      {pending ? "Menyimpan..." : "Buat akun"}
    </button>
  );
}

export default function UserForm() {
  const [state, formAction] = useActionState<FormState, FormData>(createUser, {});

  return (
    <form key={state.success ?? "form"} action={formAction} className="space-y-4">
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className={label}>
            Nama
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            placeholder="Nama lengkap"
            className={input}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={120}
            placeholder="nama@contoh.com"
            className={input}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="password" className={label}>
            Kata sandi
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            className={input}
          />
          <p className={hint}>8 sampai 72 karakter.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="role" className={label}>
            Peran
          </label>
          <select id="role" name="role" required defaultValue="content_writer" className={input}>
            {ROLE_OPTIONS.map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end border-t border-dash-border pt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
