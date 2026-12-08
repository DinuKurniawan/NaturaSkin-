"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "./actions";

function SubmitButton({ text }: { text: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 shrink-0 items-center rounded-lg bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : text}
    </button>
  );
}

export default function NameForm({
  action,
  fieldId,
  label,
  placeholder,
  submitLabel,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  fieldId: string;
  label: string;
  placeholder: string;
  submitLabel: string;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="space-y-3">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1 space-y-2">
          <label htmlFor={fieldId} className="block text-sm font-medium text-dash-text">
            {label}
          </label>
          <input
            id={fieldId}
            name="name"
            required
            minLength={2}
            maxLength={60}
            placeholder={placeholder}
            className="h-11 w-full rounded-lg border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          />
        </div>
        <div className="flex items-end">
          <SubmitButton text={submitLabel} />
        </div>
      </div>
    </form>
  );
}
