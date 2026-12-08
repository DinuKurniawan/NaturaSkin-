"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createStoreLink, updateStoreLink, type FormState } from "./actions";
import { PLATFORM_LABELS } from "@/lib/store-platforms";

type Product = { id: string; name: string };

type StoreLinkDefaults = {
  id: string;
  platform: string;
  label: string | null;
  url: string;
  productId: string | null;
};

const field =
  "h-11 w-full rounded-lg border border-dash-muted/80 bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const labelClass = "block text-sm font-medium text-dash-text";

function SubmitButton({ children }: { children: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-lg bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : children}
    </button>
  );
}

export default function StoreForm({
  products,
  link,
}: {
  products: Product[];
  link?: StoreLinkDefaults;
}) {
  const action = link ? updateStoreLink.bind(null, link.id) : createStoreLink;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="platform" className={labelClass}>
            Platform
          </label>
          <select
            id="platform"
            name="platform"
            defaultValue={link?.platform ?? "SHOPEE"}
            className={field}
          >
            {Object.entries(PLATFORM_LABELS).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="label" className={labelClass}>
            Label toko (opsional)
          </label>
          <input
            id="label"
            name="label"
            maxLength={80}
            defaultValue={link?.label ?? ""}
            placeholder="Contoh: Official Store"
            className={field}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="url" className={labelClass}>
          Tautan toko
        </label>
        <input
          id="url"
          name="url"
          type="url"
          required
          maxLength={500}
          defaultValue={link?.url}
          placeholder="https://shopee.co.id/nama-toko"
          className={field}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="productId" className={labelClass}>
          Berlaku untuk
        </label>
        <select
          id="productId"
          name="productId"
          defaultValue={link?.productId ?? ""}
          className={field}
        >
          <option value="">Semua produk (global)</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-dash-muted">
          Pilih satu produk kalau tautan hanya untuk produk itu. Biarkan global untuk official store
          utama.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton>{link ? "Simpan tautan" : "Tambah tautan"}</SubmitButton>
        <Link
          href="/dashboard/toko"
          className="flex h-11 items-center rounded-lg px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
