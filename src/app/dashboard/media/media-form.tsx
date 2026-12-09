"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import PublishBadge from "@/components/publish-badge";
import type { MediaKind } from "@/generated/prisma/client";
import { createMedia, updateMedia, type FormState } from "./actions";
import { KIND, PinCover } from "./pin-parts";

type MediaDefaults = {
  id: string;
  title: string;
  outlet: string;
  kind: MediaKind;
  year: number | null;
  url: string | null;
  logoUrl: string | null;
  published: boolean;
};

const field =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const labelClass = "block text-sm font-medium text-dash-text";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-xl bg-dash-teal-500 px-5 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan pin"}
    </button>
  );
}

export default function MediaForm({ media }: { media?: MediaDefaults }) {
  const action = media ? updateMedia.bind(null, media.id) : createMedia;
  const [state, formAction] = useActionState<FormState, FormData>(action, {});

  const [title, setTitle] = useState(media?.title ?? "");
  const [outlet, setOutlet] = useState(media?.outlet ?? "");
  const [kind, setKind] = useState<MediaKind>(media?.kind ?? "MEDIA");
  const [year, setYear] = useState(media?.year?.toString() ?? "");
  const [published, setPublished] = useState(media?.published ?? false);
  const [logoPreview, setLogoPreview] = useState(media?.logoUrl ?? null);
  const [removeLogo, setRemoveLogo] = useState(false);
  const blobRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    };
  }, []);

  function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (blobRef.current) URL.revokeObjectURL(blobRef.current);
    const url = URL.createObjectURL(file);
    blobRef.current = url;
    setLogoPreview(url);
    setRemoveLogo(false);
  }

  const parsedYear = Number.parseInt(year, 10);
  const previewYear = Number.isNaN(parsedYear) ? null : parsedYear;
  const kindInfo = KIND[kind];

  return (
    <form
      action={formAction}
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
    >
      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text lg:col-span-2"
        >
          {state.error}
        </p>
      )}

      <div className="space-y-6 rounded-[26px] bg-white p-5 ring-1 ring-dash-border/70 sm:p-7">
        <section>
          <h2 className="font-display text-2xl leading-none text-dash-strong">Isi pin</h2>
          <p className="mt-2 text-xs leading-relaxed text-dash-muted">
            Tulis apa adanya sesuai sumber. Judul yang jelas lebih berguna daripada judul yang
            menarik.
          </p>

          <div className="mt-5 space-y-5">
            <div className="space-y-2">
              <label htmlFor="title" className={labelClass}>
                Judul
              </label>
              <input
                id="title"
                name="title"
                required
                minLength={2}
                maxLength={120}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Contoh: Best Local Skincare 2026"
                className={field}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="outlet" className={labelClass}>
                  Media atau penyelenggara
                </label>
                <input
                  id="outlet"
                  name="outlet"
                  required
                  minLength={2}
                  maxLength={80}
                  value={outlet}
                  onChange={(event) => setOutlet(event.target.value)}
                  placeholder="Contoh: Female Daily"
                  className={field}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="kind" className={labelClass}>
                  Jenis
                </label>
                <select
                  id="kind"
                  name="kind"
                  value={kind}
                  onChange={(event) => setKind(event.target.value as MediaKind)}
                  className={field}
                >
                  {Object.entries(KIND).map(([value, info]) => (
                    <option key={value} value={value}>
                      {info.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="year" className={labelClass}>
                  Tahun
                </label>
                <input
                  id="year"
                  name="year"
                  type="number"
                  min={1900}
                  max={2100}
                  step={1}
                  inputMode="numeric"
                  value={year}
                  onChange={(event) => setYear(event.target.value)}
                  placeholder="2026"
                  className={field}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="url" className={labelClass}>
                  Tautan sumber
                </label>
                <input
                  id="url"
                  name="url"
                  type="url"
                  defaultValue={media?.url ?? ""}
                  placeholder="https://"
                  className={field}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-dash-border pt-6">
          <label
            htmlFor="logo"
            className="block font-display text-2xl leading-none text-dash-strong"
          >
            Logo media atau lencana
          </label>
          <p className="mt-2 text-xs leading-relaxed text-dash-muted">
            PNG transparan paling rapi. JPG, PNG, atau WebP, maksimal 5 MB. Logo tampil utuh di
            dalam bingkai, tidak dipotong.
          </p>
          <input
            id="logo"
            name="logo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleLogoChange}
            className="mt-4 block w-full cursor-pointer rounded-xl border border-dash-border bg-white px-3 py-2 text-sm text-dash-body file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-dash-teal-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-dash-teal-700"
          />

          {media?.logoUrl && (!logoPreview || logoPreview === media.logoUrl) && (
            <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 text-xs text-dash-body">
              <input
                type="checkbox"
                name="removeLogo"
                checked={removeLogo}
                onChange={(event) => setRemoveLogo(event.target.checked)}
                className="size-4 rounded border-dash-border accent-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              />
              Hapus logo yang tersimpan
            </label>
          )}
        </section>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-dash-subpanel p-3.5">
          <input
            type="checkbox"
            name="published"
            checked={published}
            onChange={(event) => setPublished(event.target.checked)}
            className="mt-0.5 size-5 rounded border-dash-border accent-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
          />
          <span>
            <span className="block text-sm font-medium text-dash-text">
              Tayangkan di situs publik
            </span>
            <span className="mt-0.5 block text-xs leading-relaxed text-dash-muted">
              Muncul di halaman testimoni. Biarkan mati sampai tautan sumbernya diperiksa.
            </span>
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3 border-t border-dash-border pt-6">
          <SubmitButton />
          <Link
            href="/dashboard/media"
            className={`flex h-11 items-center rounded-xl px-4 text-sm font-medium text-dash-body transition-colors hover:bg-dash-teal-50 ${focus}`}
          >
            Batal
          </Link>
        </div>
      </div>

      <aside className="lg:sticky lg:top-8" aria-label="Pratinjau pin">
        <p className="text-xs font-medium text-dash-muted">Pratinjau pin</p>
        <article className="mt-2 rounded-[26px] bg-white p-2 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70">
          <PinCover
            item={{
              outlet: outlet.trim() || "Nama media",
              kind,
              year: previewYear,
              logoUrl: removeLogo ? null : logoPreview,
            }}
            index={0}
          />

          <div className="px-2 pt-3 pb-1">
            <p className="text-[11px] font-medium text-dash-muted">
              {kindInfo.label}
              {previewYear !== null ? ` · ${previewYear}` : ""}
            </p>
            <h3 className="mt-1 font-display text-[22px] leading-tight text-dash-strong">
              {title.trim() || "Judul liputan"}
            </h3>
            <div className="mt-3 border-t border-dash-border pt-2.5">
              <PublishBadge published={published} />
            </div>
          </div>
        </article>
        <p className="mt-3 text-xs leading-relaxed text-dash-muted">
          Beginilah pin tampil di papan kliping. Logo yang dipilih langsung tampil di sini tanpa
          dipotong.
        </p>
      </aside>
    </form>
  );
}
