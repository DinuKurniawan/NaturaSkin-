import type { Metadata } from "next";
import ConfirmSubmit from "@/app/dashboard/confirm-submit";
import { requireSuperAdmin } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";
import { normalizeRole, ROLES, ROLE_OPTIONS } from "@/lib/roles";
import { deleteUser, updateUserRole } from "./actions";
import UserForm from "./user-form";

export const metadata: Metadata = {
  title: "Manajemen Admin · Pengaturan",
};

export const instant = false;

const ERROR_MESSAGES: Record<string, string> = {
  "diri-sendiri": "Anda tidak bisa mengubah atau menghapus akun sendiri.",
  "super-terakhir": "Minimal harus ada satu akun Super Admin.",
  "peran-tidak-valid": "Peran yang dipilih tidak valid.",
  "tidak-ditemukan": "Akun tidak ditemukan.",
};

const select =
  "h-11 w-full rounded-xl border border-dash-border bg-white px-3.5 text-sm text-dash-text outline-none transition focus:border-dash-teal-500 focus:ring-2 focus:ring-dash-teal-500/20";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { session } = await requireSuperAdmin();
  const [{ error }, users] = await Promise.all([
    searchParams,
    getPrisma().user.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    }),
  ]);

  const errorMessage = error ? ERROR_MESSAGES[error] : undefined;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          {errorMessage}
        </p>
      )}

      <section className="rounded-[26px] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(9,13,12,0.45)] ring-1 ring-dash-border/70 sm:p-6">
        <h2 className="font-display text-2xl leading-none text-dash-strong">Tambah akun tim</h2>
        <ul className="mt-3 space-y-1 text-xs leading-relaxed text-dash-muted">
          <li>Super Admin: semua data dan pengaturan.</li>
          <li>Admin Katalog: produk dan kategori.</li>
          <li>Content Writer: testimoni dan media.</li>
        </ul>

        <div className="mt-5">
          <UserForm />
        </div>
      </section>

      <section className="overflow-hidden rounded-[26px] bg-white ring-1 ring-dash-border/70">
        <div className="border-b border-dash-border px-5 py-4">
          <h2 className="font-display text-2xl leading-none text-dash-strong">Akun tim</h2>
          <p className="mt-1 text-xs text-dash-muted">{users.length} akun</p>
        </div>

        {users.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-dash-body">Belum ada akun.</p>
        ) : (
          <ul className="divide-y divide-dash-border">
            {users.map((user) => {
              const role = normalizeRole(user.role);
              const isSelf = user.id === session.user.id;

              return (
                <li key={user.id} className="px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-dash-text">
                        {user.name}
                        {isSelf && <span className="ml-2 text-xs text-dash-muted">(Anda)</span>}
                      </p>
                      <p className="truncate text-xs text-dash-muted">{user.email}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-dash-mint px-2.5 py-1 text-xs font-medium text-dash-teal-700">
                        {ROLES[role]}
                      </span>
                      <p className="mt-1 text-xs text-dash-muted">
                        {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(
                          user.createdAt,
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-end gap-2">
                    <form
                      action={updateUserRole.bind(null, user.id)}
                      className="flex flex-wrap items-end gap-2"
                    >
                      <div className="space-y-1">
                        <label
                          htmlFor={`role-${user.id}`}
                          className="block text-xs font-medium text-dash-body"
                        >
                          Peran
                        </label>
                        <select
                          id={`role-${user.id}`}
                          name="role"
                          defaultValue={role}
                          disabled={isSelf}
                          className={`${select} w-44 disabled:opacity-60`}
                        >
                          {ROLE_OPTIONS.map(([value, text]) => (
                            <option key={value} value={value}>
                              {text}
                            </option>
                          ))}
                        </select>
                      </div>
                      <button
                        type="submit"
                        disabled={isSelf}
                        className="flex h-11 items-center rounded-full border border-dash-border px-4 text-sm font-medium text-dash-text transition-colors hover:bg-dash-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Simpan
                      </button>
                    </form>

                    {!isSelf && (
                      <form action={deleteUser.bind(null, user.id)}>
                        <ConfirmSubmit
                          message={`Hapus akun ${user.email}?`}
                          className="flex h-11 items-center rounded-full px-3 text-sm font-medium text-dash-danger-text transition-colors hover:bg-dash-danger-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                        >
                          Hapus
                        </ConfirmSubmit>
                      </form>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
