"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import type { SiteSettings } from "@/lib/settings";
import { saveContact, type FormState } from "./actions";

const field =
  "h-12 w-full rounded-xl border border-dash-border bg-white px-3.5 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";
const area = `${field} h-auto resize-y py-3 leading-relaxed`;
const label = "block text-sm font-medium text-dash-text";
const hint = "mt-1.5 text-xs leading-relaxed text-dash-muted";

type ContactValues = {
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  tiktok: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center rounded-xl bg-dash-teal-500 px-6 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan kontak"}
    </button>
  );
}

function whatsappLabel(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits ? `+${digits}` : "";
}

function socialLabel(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    const segment = url.pathname.split("/").filter(Boolean).pop();
    return segment ? `@${segment}` : url.hostname.replace(/^www\./, "");
  } catch {
    return trimmed;
  }
}

function PreviewRow({ label: rowLabel, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-dash-muted">{rowLabel}</dt>
      <dd
        className={`mt-0.5 break-words whitespace-pre-line text-sm ${
          value ? "text-dash-text" : "text-dash-muted"
        }`}
      >
        {value || "Belum diisi"}
      </dd>
    </div>
  );
}

function ContactPreview({ values }: { values: ContactValues }) {
  return (
    <aside className="self-start xl:sticky xl:top-8">
      <div className="overflow-hidden rounded-2xl border border-dash-border bg-dash-paper">
        <div className="flex items-center justify-between gap-3 border-b border-dash-border bg-dash-sage px-5 py-3.5">
          <h3 className="text-sm font-semibold text-dash-strong">Pratinjau publik</h3>
          <span className="rounded-full bg-dash-paper px-2.5 py-1 text-[11px] font-medium text-dash-teal-700">
            Footer
          </span>
        </div>
        <div className="px-5 py-5">
          <p className="font-display text-2xl leading-none text-dash-strong">Hubungi kami</p>
          <dl className="mt-4 space-y-3.5">
            <PreviewRow label="WhatsApp" value={whatsappLabel(values.whatsapp)} />
            <PreviewRow label="Email" value={values.email.trim()} />
            <PreviewRow label="Alamat" value={values.address.trim()} />
            <PreviewRow label="Instagram" value={socialLabel(values.instagram)} />
            <PreviewRow label="TikTok" value={socialLabel(values.tiktok)} />
          </dl>
          <p className="mt-5 border-t border-dash-border pt-4 text-xs leading-relaxed text-dash-muted">
            Pratinjau mengikuti isian. Situs publik memakai data ini setelah disimpan.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default function ContactForm({ defaults }: { defaults: SiteSettings }) {
  const [state, formAction] = useActionState<FormState, FormData>(saveContact, {});
  const [values, setValues] = useState<ContactValues>({
    whatsapp: defaults.whatsapp,
    email: defaults.email,
    address: defaults.address,
    instagram: defaults.instagram,
    tiktok: defaults.tiktok,
  });

  function update(key: keyof ContactValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((current) => ({ ...current, [key]: event.target.value }));
  }

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="rounded-2xl border border-dash-border bg-dash-paper px-5 py-6 sm:px-7 sm:py-7">
        <form action={formAction} className="space-y-6">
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

          <section aria-labelledby="saluran-langsung">
            <h3 id="saluran-langsung" className="text-sm font-semibold text-dash-strong">
              Saluran langsung
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-dash-muted">
              Dipakai tombol WhatsApp dan tautan email di header, footer, serta halaman produk.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="whatsapp" className={label}>
                  Nomor WhatsApp CS
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  maxLength={20}
                  value={values.whatsapp}
                  onChange={update("whatsapp")}
                  placeholder="6281234567890"
                  aria-describedby="whatsapp-hint"
                  className={field}
                />
                <p id="whatsapp-hint" className={hint}>
                  Dengan kode negara, tanpa tanda plus.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className={label}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={120}
                  value={values.email}
                  onChange={update("email")}
                  placeholder="halo@contoh.com"
                  className={field}
                />
              </div>
            </div>
          </section>

          <section aria-labelledby="alamat-kantor" className="border-t border-dash-border pt-6">
            <h3 id="alamat-kantor" className="text-sm font-semibold text-dash-strong">
              Alamat
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-dash-muted">
              Ditampilkan di halaman kontak dan footer situs.
            </p>

            <div className="mt-4 space-y-2">
              <label htmlFor="address" className={label}>
                Alamat kantor
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                maxLength={300}
                value={values.address}
                onChange={update("address")}
                placeholder="Nama jalan, kota, kode pos"
                className={area}
              />
            </div>
          </section>

          <section aria-labelledby="media-sosial" className="border-t border-dash-border pt-6">
            <h3 id="media-sosial" className="text-sm font-semibold text-dash-strong">
              Media sosial
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-dash-muted">
              Tautan Instagram dan TikTok yang muncul di footer.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="instagram" className={label}>
                  Link Instagram
                </label>
                <input
                  id="instagram"
                  name="instagram"
                  type="url"
                  maxLength={300}
                  value={values.instagram}
                  onChange={update("instagram")}
                  placeholder="https://instagram.com/namaakun"
                  className={field}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="tiktok" className={label}>
                  Link TikTok
                </label>
                <input
                  id="tiktok"
                  name="tiktok"
                  type="url"
                  maxLength={300}
                  value={values.tiktok}
                  onChange={update("tiktok")}
                  placeholder="https://tiktok.com/@namaakun"
                  className={field}
                />
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3 border-t border-dash-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-dash-muted">
              Perubahan berlaku di situs publik setelah disimpan.
            </p>
            <SubmitButton />
          </div>
        </form>
      </div>

      <ContactPreview values={values} />
    </div>
  );
}
