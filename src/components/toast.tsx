"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
  duration?: number;
};

export default function Toast({ message, onClose, duration = 6000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed inset-x-4 bottom-6 z-50 flex items-start gap-3 rounded-lg border border-pub-border bg-white p-4 shadow-lg sm:inset-x-auto sm:right-6 sm:w-96">
      <p className="flex-1 text-sm leading-relaxed text-pub-text">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="-m-1 flex size-8 shrink-0 items-center justify-center rounded-md text-pub-body transition-colors hover:bg-pub-indigo-50 hover:text-pub-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pub-indigo-500"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
