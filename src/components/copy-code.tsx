"use client";

import { useState } from "react";

type State = "idle" | "copied" | "error";

export default function CopyCode({ code, inverse = false }: { code: string; inverse?: boolean }) {
  const [state, setState] = useState<State>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 4000);
  }

  return (
    <div className="space-y-3">
      <p className={`text-sm ${inverse ? "text-skin-cream/90" : "text-skin-body"}`}>
        Kode promo:{" "}
        <code
          className={`rounded-md px-2.5 py-1 font-mono text-sm font-medium tracking-[0.18em] ${
            inverse
              ? "border border-skin-cream/25 bg-skin-olive text-skin-cream"
              : "border border-skin-line bg-skin-sand text-skin-ink"
          }`}
        >
          {code}
        </code>
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className={`inline-flex min-h-11 items-center rounded-full border px-5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            inverse
              ? "border-skin-cream/40 text-skin-cream hover:bg-skin-cream hover:text-skin-olive-deep focus-visible:outline-skin-cream"
              : "border-skin-olive/35 text-skin-olive hover:bg-skin-olive hover:text-skin-cream focus-visible:outline-skin-olive"
          }`}
        >
          {state === "copied" ? "Tersalin" : "Salin kode"}
        </button>
        <span
          aria-live="polite"
          className={`text-xs ${inverse ? "text-skin-cream/85" : "text-skin-body"}`}
        >
          {state === "copied" && "Kode ada di clipboard."}
          {state === "error" && `Salin manual: ${code}`}
        </span>
      </div>
    </div>
  );
}
