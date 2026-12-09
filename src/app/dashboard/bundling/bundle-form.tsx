"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { formatRupiah } from "@/lib/format";
import { createBundle, updateBundle, type FormState } from "./actions";

type ProductOption = {
  id: string;
  name: string;
  price: number;
};

type BundleDefaults = {
  id: string;
  name: string;
  description: string | null;
  kind: "HEMAT" | "STARTER_KIT";
  price: number;
  productIds: string[];
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const label = "block text-sm font-medium text-dash-text";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-xl bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan paket"}
    </button>
  );
}

export default function BundleForm({
  products,
  bundle,
}: {
  products: ProductOption[];
  bundle?: BundleDefaults;
}) {
  const action = bundle ? updateBundle.bind(null, bundle.id) : createBundle;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

      <div className="space-y-2">
        <label htmlFor="name" className={label}>
          Nama paket
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={120}
          defaultValue={bundle?.name}
          placeholder="Contoh: Acne Starter Kit"
          className={field}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="kind" className={label}>
          Jenis paket
        </label>
        <select
          id="kind"
          name="kind"
          required
          defaultValue={bundle?.kind ?? "HEMAT"}
          className={field}
        >
          <option value="HEMAT">Paket hemat</option>
          <option value="STARTER_KIT">Starter kit</option>
        </select>
        <p className="text-xs text-dash-muted">
          Paket hemat dan starter kit ditampilkan di halaman publik /paket.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="price" className={label}>
          Harga paket (Rp)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          required
          min={0}
          step={1}
          inputMode="numeric"
          defaultValue={bundle?.price}
          placeholder="249000"
          className={field}
        />
        <p className="text-xs text-dash-muted">
          Isi manual. Total harga satuan tampil di daftar paket supaya selisihnya terlihat.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className={label}>
          Deskripsi
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={2000}
          defaultValue={bundle?.description ?? ""}
          placeholder="Untuk siapa paket ini dan apa urutan pemakaiannya."
          className="w-full rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        />
      </div>

      <fieldset className="min-w-0 space-y-3 border-t border-dash-border pt-6">
        <legend className="text-sm font-semibold text-dash-strong">Produk dalam paket</legend>
        <p className="text-xs text-dash-muted">Pilih minimal 2 produk.</p>

        <ul className="divide-y divide-dash-border overflow-hidden rounded-xl border border-dash-border">
          {products.map((product) => (
            <li key={product.id}>
              <label className="flex min-h-11 items-center gap-3 px-3 py-2 text-sm text-dash-text">
                <input
                  type="checkbox"
                  name="productIds"
                  value={product.id}
                  defaultChecked={bundle?.productIds.includes(product.id)}
                  className="size-5 shrink-0 rounded border-dash-border text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                />
                <span className="min-w-0 flex-1">{product.name}</span>
                <span className="shrink-0 tabular-nums text-dash-body">
                  {formatRupiah(product.price)}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 border-t border-dash-border pt-6">
        <SubmitButton />
        <Link
          href="/dashboard/bundling"
          className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
