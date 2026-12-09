"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { createProduct, updateProduct, type FormState } from "./actions";

type Category = { id: string; name: string };
type Concern = { id: string; name: string };

type ProductDefaults = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: "READY" | "SOLD_OUT";
  categoryId: string;
  imageUrl: string | null;
  bpomNumber: string | null;
  halalNumber: string | null;
  ingredients: string[];
  howToUse: string | null;
  textureUrls: string[];
  concernIds: string[];
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const area =
  "w-full rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

const label = "block text-sm font-medium text-dash-text";
const hint = "text-xs text-dash-muted";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-xl bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan produk"}
    </button>
  );
}

export default function ProductForm({
  categories,
  concerns,
  product,
}: {
  categories: Category[];
  concerns: Concern[];
  product?: ProductDefaults;
}) {
  const action = product
    ? updateProduct.bind(null, product.id)
    : createProduct;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});
  const [textureOrder, setTextureOrder] = useState<string[]>(
    product?.textureUrls ?? [],
  );

  function moveTexture(index: number, offset: number) {
    setTextureOrder((current) => {
      const target = index + offset;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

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

      <fieldset className="min-w-0 space-y-5">
        <legend className="text-sm font-semibold text-dash-strong">Informasi produk</legend>

        <div className="space-y-2">
          <label htmlFor="name" className={label}>
            Nama produk
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={120}
            defaultValue={product?.name}
            placeholder="Contoh: Acne Calm Serum"
            className={field}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="categoryId" className={label}>
              Kategori
            </label>
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue={product?.categoryId ?? ""}
              className={field}
            >
              <option value="" disabled>
                Pilih kategori
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="price" className={label}>
              Harga (Rp)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              required
              min={0}
              step={1}
              inputMode="numeric"
              defaultValue={product?.price}
              placeholder="129000"
              className={field}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="stock" className={label}>
            Status stok
          </label>
          <select
            id="stock"
            name="stock"
            defaultValue={product?.stock ?? "READY"}
            className={field}
          >
            <option value="READY">Ready</option>
            <option value="SOLD_OUT">Sold out</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className={label}>
            Deskripsi
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            maxLength={4000}
            defaultValue={product?.description ?? ""}
            placeholder="Manfaat, tekstur, dan keunggulan singkat."
            className={area}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="image" className={label}>
            Foto produk
          </label>
          {product?.imageUrl && (
            <Image
              src={product.imageUrl}
              alt=""
              width={96}
              height={96}
              className="size-24 rounded-xl border border-dash-border bg-dash-canvas object-contain"
            />
          )}
          {product?.imageUrl && (
            <label className="flex min-h-11 items-center gap-2 text-xs text-dash-danger-text">
              <input
                type="checkbox"
                name="removeImage"
                value="1"
                className="size-4 shrink-0 rounded border-dash-border text-dash-danger-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              />
              Hapus foto utama
            </label>
          )}
          <input
            id="image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
          />
          <p className={hint}>
            {product?.imageUrl
              ? "Pilih file baru untuk mengganti foto."
              : "JPG, PNG, atau WebP. Maksimal 5 MB."}
          </p>
        </div>
      </fieldset>

      <fieldset className="min-w-0 space-y-5 border-t border-dash-border pt-6">
        <legend className="text-sm font-semibold text-dash-strong">
          Kebutuhan kulit
        </legend>

        {concerns.length === 0 ? (
          <p className="text-sm text-dash-body">
            Belum ada skin concern.{" "}
            <Link
              href="/dashboard/kategori"
              className="font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Tambah skin concern
            </Link>{" "}
            supaya produk bisa dikelompokkan.
          </p>
        ) : (
          <div className="grid gap-1 sm:grid-cols-2">
            {concerns.map((concern) => (
              <label
                key={concern.id}
                htmlFor={`concern-${concern.id}`}
                className="flex min-h-11 items-center gap-3 rounded-xl px-1 text-sm text-dash-text"
              >
                <input
                  id={`concern-${concern.id}`}
                  type="checkbox"
                  name="concernIds"
                  value={concern.id}
                  defaultChecked={product?.concernIds.includes(concern.id)}
                  className="size-5 shrink-0 rounded border-dash-border text-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                />
                {concern.name}
              </label>
            ))}
          </div>
        )}
        <p className={hint}>Boleh lebih dari satu, misalnya Acne dan Brightening.</p>
      </fieldset>

      <fieldset className="min-w-0 space-y-5 border-t border-dash-border pt-6">
        <legend className="text-sm font-semibold text-dash-strong">
          Formula &amp; legalitas
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="bpomNumber" className={label}>
              Nomor BPOM
            </label>
            <input
              id="bpomNumber"
              name="bpomNumber"
              maxLength={40}
              defaultValue={product?.bpomNumber ?? ""}
              placeholder="NA18241234567"
              className={field}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="halalNumber" className={label}>
              Nomor sertifikat Halal
            </label>
            <input
              id="halalNumber"
              name="halalNumber"
              maxLength={60}
              defaultValue={product?.halalNumber ?? ""}
              placeholder="ID00110000234567"
              className={field}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="ingredients" className={label}>
            Hero ingredients
          </label>
          <textarea
            id="ingredients"
            name="ingredients"
            rows={2}
            defaultValue={product?.ingredients.join(", ")}
            placeholder="Niacinamide 5%, Centella Asiatica, Zinc PCA"
            className={area}
          />
          <p className={hint}>Pisahkan dengan koma. Maksimal 12 bahan.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="howToUse" className={label}>
            Cara pakai
          </label>
          <textarea
            id="howToUse"
            name="howToUse"
            rows={4}
            maxLength={2000}
            defaultValue={product?.howToUse ?? ""}
            placeholder="Oleskan 2-3 tetes pada wajah bersih, pagi dan malam."
            className={area}
          />
        </div>
      </fieldset>

      <fieldset className="min-w-0 space-y-5 border-t border-dash-border pt-6">
        <legend className="text-sm font-semibold text-dash-strong">
          Galeri tekstur
        </legend>

        <input type="hidden" name="textureOrder" value={textureOrder.join("\n")} />

        {product && textureOrder.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {textureOrder.map((url, index) => (
              <li key={url} className="space-y-2">
                <Image
                  src={url}
                  alt={`Foto tekstur ${product.name} ${index + 1}`}
                  width={160}
                  height={160}
                  className="aspect-square w-full rounded-xl border border-dash-border bg-dash-canvas object-contain"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveTexture(index, -1)}
                    disabled={index === 0}
                    aria-label={`Naikkan foto tekstur ${index + 1}`}
                    className="flex h-11 flex-1 items-center justify-center rounded-xl border border-dash-border text-xs font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Naik
                  </button>
                  <button
                    type="button"
                    onClick={() => moveTexture(index, 1)}
                    disabled={index === textureOrder.length - 1}
                    aria-label={`Turunkan foto tekstur ${index + 1}`}
                    className="flex h-11 flex-1 items-center justify-center rounded-xl border border-dash-border text-xs font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Turun
                  </button>
                </div>
                <label className="flex min-h-11 items-center gap-2 text-xs text-dash-danger-text">
                  <input
                    type="checkbox"
                    name="removeTexture"
                    value={url}
                    className="size-4 shrink-0 rounded border-dash-border text-dash-danger-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  />
                  Hapus foto ini
                </label>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2">
          <label htmlFor="textures" className={label}>
            Tambah foto tekstur
          </label>
          <input
            id="textures"
            name="textures"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            className="block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
          />
          <p className={hint}>
            Swatch, tekstur di kulit, atau kemasan. Maksimal 6 foto, 5 MB per file.
            Urutan foto menentukan urutan tampil, atur dengan Naik dan Turun.
          </p>
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 border-t border-dash-border pt-6">
        <SubmitButton />
        <Link
          href="/dashboard/produk"
          className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
