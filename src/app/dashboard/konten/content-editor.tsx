"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  CONTENT_FIELD_LABELS,
  type ContentField,
  type ContentRow,
  type ContentSectionConfig,
} from "@/lib/content-config";
import type { ContentState } from "./actions";

type EditorSection = Omit<ContentSectionConfig, "fields"> & {
  fields: ContentField[];
  rows: ContentRow[];
};

const emptyRow = (section: string, position: number): ContentRow => ({
  section,
  position,
  label: "",
  title: "",
  body: "",
  href: "",
  action: "",
  imageUrl: "",
  alt: "",
  width: 0,
  height: 0,
});

const inputClass =
  "h-10 w-full rounded-xl border border-dash-border bg-white px-3 text-sm text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

const areaClass =
  "min-h-24 w-full resize-y rounded-xl border border-dash-border bg-white px-3 py-2 text-sm leading-relaxed text-dash-text outline-none transition placeholder:text-dash-muted focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 items-center rounded-full bg-dash-teal-500 px-6 text-sm font-medium text-white transition-colors hover:bg-dash-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Menyimpan..." : "Simpan konten"}
    </button>
  );
}

function RowFields({
  section,
  row,
  index,
  onChange,
}: {
  section: EditorSection;
  row: ContentRow;
  index: number;
  onChange: (index: number, field: ContentField, value: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {section.fields.map((field) => {
        const id = `${section.key}-${index}-${field}`;
        const label = CONTENT_FIELD_LABELS[field];
        const value = String(row[field]);
        const wide = field === "body" || field === "title" || field === "imageUrl";

        return (
          <div key={field} className={wide ? "sm:col-span-2" : undefined}>
            <label htmlFor={id} className="mb-1 block text-xs font-medium text-dash-body">
              {label}
            </label>
            {field === "body" ? (
              <textarea
                id={id}
                value={value}
                rows={4}
                onChange={(event) => onChange(index, field, event.target.value)}
                className={areaClass}
              />
            ) : (
              <input
                id={id}
                type={field === "width" || field === "height" ? "number" : "text"}
                min={field === "width" || field === "height" ? 0 : undefined}
                max={field === "width" || field === "height" ? 5000 : undefined}
                value={value}
                onChange={(event) => onChange(index, field, event.target.value)}
                className={inputClass}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ContentEditor({
  sections,
  action,
}: {
  sections: EditorSection[];
  action: (prev: ContentState, formData: FormData) => Promise<ContentState>;
}) {
  const [rows, setRows] = useState<Record<string, ContentRow[]>>(() =>
    Object.fromEntries(sections.map((section) => [section.key, section.rows])),
  );
  const [state, formAction] = useActionState<ContentState, FormData>(action, {});

  const update = (section: string, index: number, field: ContentField, value: string) => {
    setRows((current) => ({
      ...current,
      [section]: current[section].map((row, rowIndex) =>
        rowIndex === index
          ? {
              ...row,
              [field]:
                field === "width" || field === "height"
                  ? Number.parseInt(value || "0", 10) || 0
                  : value,
            }
          : row,
      ),
    }));
  };

  const addRow = (section: string) => {
    setRows((current) => ({
      ...current,
      [section]: [
        ...current[section],
        emptyRow(section, current[section].length),
      ],
    }));
  };

  const removeRow = (section: string, index: number) => {
    setRows((current) => ({
      ...current,
      [section]: current[section].filter((_, rowIndex) => rowIndex !== index),
    }));
  };

  const payload = sections.flatMap((section) =>
    rows[section.key].map((row, position) => ({ ...row, position })),
  );

  return (
    <form action={formAction} className="mt-8 space-y-6">
      <input type="hidden" name="payload" value={JSON.stringify(payload)} />

      {state.error && (
        <p
          role="alert"
          className="rounded-2xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="rounded-2xl border border-dash-teal-600/25 bg-dash-mint px-4 py-3 text-sm text-dash-teal-700"
        >
          Konten tersimpan dan halaman publik memakai data terbaru.
        </p>
      )}

      {sections.map((section) => (
        <section
          key={section.key}
          id={`bagian-${section.key}`}
          aria-labelledby={`${section.key}-judul`}
          className="rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-3">
            <div>
              <h2
                id={`${section.key}-judul`}
                className="font-display text-2xl leading-none text-dash-strong"
              >
                {section.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-dash-muted">
                {section.description}
              </p>
            </div>
            <p className="text-xs font-medium text-dash-muted">
              {rows[section.key].length} baris
            </p>
          </div>

          <div className="mt-4 space-y-4">
            {rows[section.key].map((row, index) => (
              <fieldset
                key={`${section.key}-${index}`}
                className="rounded-2xl border border-dash-border bg-dash-canvas/40 p-4"
              >
                <legend className="px-1 text-xs font-medium text-dash-muted">
                  {section.key === "aboutCopy" ? row.title || row.label : `Baris ${index + 1}`}
                </legend>
                <RowFields
                  section={section}
                  row={row}
                  index={index}
                  onChange={(rowIndex, field, value) =>
                    update(section.key, rowIndex, field, value)
                  }
                />
                {!section.fixed && rows[section.key].length > 1 && (
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeRow(section.key, index)}
                      className="text-xs font-medium text-dash-danger-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-danger-text"
                    >
                      Hapus baris
                    </button>
                  </div>
                )}
              </fieldset>
            ))}
          </div>

          {!section.fixed && (
            <button
              type="button"
              onClick={() => addRow(section.key)}
              className="mt-4 flex h-10 items-center rounded-full border border-dash-teal-600/30 px-4 text-xs font-medium text-dash-teal-700 transition-colors hover:bg-dash-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Tambah baris
            </button>
          )}
        </section>
      ))}

      <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg ring-1 ring-dash-border backdrop-blur">
        <p className="text-xs text-dash-muted">
          Perubahan langsung tampil di halaman publik setelah disimpan.
        </p>
        <SaveButton />
      </div>
    </form>
  );
}
