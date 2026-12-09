"use client";

import Link from "next/link";
import Image from "next/image";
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
  imageUrl: string | null;
  productId: string | null;
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3.5 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const labelClass = "block text-xs font-medium text-dash-body";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

function SubmitButton({ children }: { children: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`flex h-11 items-center rounded-full bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70 ${focus}`}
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
    <form action={formAction} className="max-w-3xl space-y-4">
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}

      <div className="space-y-1.5">
        <label htmlFor="platform" className={labelClass}>
          Platform
        </label>
        <select id="platform" name="platform" defaultValue={link?.platform ?? "SHOPEE"} className={field}>
          {Object.entries(PLATFORM_LABELS).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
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

      <div className="space-y-1.5">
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

      <div className="space-y-1.5">
        <label htmlFor="image" className={labelClass}>
          Foto sampul (opsional)
        </label>
        {link?.imageUrl && (
          <Image
            src={link.imageUrl}
            alt=""
            width={96}
            height={96}
            className="size-24 rounded-xl border border-dash-border bg-white object-contain p-2"
          />
        )}
        {link?.imageUrl && (
          <label className="flex min-h-11 items-center gap-2 text-xs text-dash-danger-text">
            <input
              type="checkbox"
              name="removeImage"
              value="1"
              className="size-4 shrink-0 rounded border-dash-border text-dash-danger-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            />
            Hapus foto sampul
          </label>
        )}
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
        />
        <p className="text-[11px] leading-relaxed text-dash-muted">
          Tampil utuh di papan, tanpa dipotong. JPG, PNG, atau WebP, maksimal 5 MB.
        </p>
      </div>

      <div className="space-y-1.5">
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
        <p className="text-[11px] leading-relaxed text-dash-muted">
          Pilih satu produk kalau tautan hanya untuk produk itu. Biarkan global untuk official store
          utama.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <SubmitButton>{link ? "Simpan tautan" : "Tambah tautan"}</SubmitButton>
        <Link
          href="/dashboard/toko"
          className={`flex h-11 items-center rounded-full px-4 text-sm font-medium text-dash-body transition-colors hover:bg-white/70 hover:text-dash-strong ${focus}`}
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
