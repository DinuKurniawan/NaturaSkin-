"use client";

import { useState } from "react";

type State = "idle" | "copied" | "error";

export default function CopyCode({ code }: { code: string }) {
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
    <div className="flex flex-wrap items-center gap-3">
      <span className="rounded-lg border border-dashed border-skin-olive/40 bg-skin-shell px-4 py-2 font-mono text-base tracking-[0.3em] text-skin-olive">
        {code}
      </span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-11 items-center rounded-full border border-skin-olive px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-skin-olive transition-colors hover:bg-skin-olive hover:text-skin-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
      >
        {state === "copied" ? "Tersalin" : "Salin kode"}
      </button>
      <span aria-live="polite" className="text-xs text-skin-body">
        {state === "copied" && "Kode ada di clipboard."}
        {state === "error" && `Salin manual: ${code}`}
      </span>
    </div>
  );
}
