import Link from "next/link";
import { redirect } from "next/navigation";
import { io } from "next/cache";
import { auth, signOut } from "@/auth";
import { resolveRole } from "@/lib/auth-guard";
import DashboardNav from "./dashboard-nav";

async function handleSignOut() {
  "use server";
  await signOut({ redirectTo: "/login" });
}

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Dashboard selalu berisi data per akun; render saat request, bukan prerender.
  await io();
  const session = await auth();
  if (!session?.user) redirect("/login");
  const role = await resolveRole(session);
  if (!role) redirect("/login");
  const displayName = session?.user?.name ?? session?.user?.email ?? "Admin";
  const email = session?.user?.email ?? "";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-dash-canvas font-sans text-dash-text [color-scheme:light] lg:pl-64">
      <aside className="border-b border-dash-border bg-dash-paper lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-3 border-dash-border px-4 py-4 sm:px-5 lg:border-b lg:py-6">
          <Link
            href="/dashboard"
            className="flex min-h-11 min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
          >
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dash-teal-600/25 bg-dash-mint text-dash-teal-700"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="currentColor"
              >
                <path d="M12 22C12 15 16 10 22 8c0 7-3 12-10 14Z" />
                <path d="M12 22C12 15 8 10 2 8c0 7 3 12 10 14Z" opacity=".55" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-[26px] leading-none tracking-tight text-dash-strong">
                NaturaSkin
              </span>
              <span className="mt-1 block font-display text-[13px] italic leading-none text-dash-muted">
                Meja kerja
              </span>
            </span>
          </Link>

          <form action={handleSignOut} className="lg:hidden">
            <button
              type="submit"
              className="flex h-11 items-center border border-dash-border px-3 text-sm font-medium text-dash-text transition-colors hover:border-dash-teal-600 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
            >
              Keluar
            </button>
          </form>
        </div>

        <DashboardNav role={role} />

        <div className="hidden border-t border-dash-border px-4 py-4 lg:block">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dash-teal-600/20 bg-dash-mint text-sm font-semibold text-dash-teal-700"
            >
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-dash-text">{displayName}</p>
              <p className="truncate text-xs text-dash-muted">{email || "Administrator"}</p>
            </div>
            <form action={handleSignOut}>
              <button
                type="submit"
                title="Keluar"
                aria-label="Keluar"
                className="flex size-11 items-center justify-center text-dash-body transition-colors hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h9" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="min-h-screen">{children}</div>
    </div>
  );
}
