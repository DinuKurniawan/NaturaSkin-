"use client";

import { useCallback, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Toast from "@/components/toast";

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 72;

const field =
  "h-12 w-full rounded-full border border-skin-line bg-white px-5 text-sm text-skin-ink outline-none transition placeholder:text-skin-muted focus:border-skin-olive focus:ring-2 focus:ring-skin-olive/20 disabled:opacity-70";

const iconButton =
  "absolute inset-y-1 right-1 flex w-10 items-center justify-center rounded-full text-skin-body transition-colors hover:bg-skin-sand hover:text-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive disabled:opacity-70";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    setPending(true);
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        setToast("Email atau kata sandi salah.");
        return;
      }
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setToast("Login gagal. Coba lagi sebentar.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
      <div className="space-y-2">
        <label htmlFor="email" className="block text-[13px] font-medium text-skin-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nama@perusahaan.com"
          className={field}
          required
          disabled={pending}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="password" className="block text-[13px] font-medium text-skin-ink">
            Kata sandi
          </label>
          <a
            href="mailto:admin@perusahaan.com?subject=Lupa%20kata%20sandi"
            className="text-xs font-medium text-skin-olive underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
          >
            Lupa kata sandi?
          </a>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            minLength={PASSWORD_MIN_LENGTH}
            maxLength={PASSWORD_MAX_LENGTH}
            aria-describedby="password-hint"
            className={`${field} pr-12`}
            required
            disabled={pending}
          />
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            disabled={pending}
            className={iconButton}
          >
            {showPassword ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 4.1M6.1 6.6C3.8 8.3 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.6-1.1" />
                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
        <p id="password-hint" className="text-xs text-skin-muted">
          Minimal {PASSWORD_MIN_LENGTH} karakter.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <input
          id="remember"
          name="remember"
          type="checkbox"
          className="size-4 rounded border-skin-line accent-skin-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive"
        />
        <label htmlFor="remember" className="text-sm text-skin-body">
          Ingat saya di perangkat ini
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="h-12 w-full rounded-full bg-skin-olive text-sm font-medium text-skin-cream transition-colors hover:bg-skin-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Memeriksa..." : "Masuk"}
      </button>

      <div aria-live="polite" aria-atomic="true">
        {toast && <Toast message={toast} onClose={closeToast} />}
      </div>
    </form>
  );
}
