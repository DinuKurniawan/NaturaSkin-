import { redirect } from "next/navigation";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/prisma";
import { normalizeRole, type Role } from "@/lib/roles";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session;
}

/** Baca peran dari database supaya perubahan peran berlaku tanpa login ulang. */
export async function resolveRole(session: Session | null): Promise<Role | null> {
  const id = session?.user?.id;
  if (!id) return null;
  const user = await getPrisma().user.findUnique({
    where: { id },
    select: { role: true },
  });
  return user ? normalizeRole(user.role) : null;
}

export async function requireRole(...allowed: Role[]) {
  const session = await requireAdmin();
  const role = await resolveRole(session);
  if (!role) redirect("/login");
  if (!allowed.includes(role)) redirect("/dashboard?akses=ditolak");
  return { session, role };
}

export async function requireSuperAdmin() {
  return requireRole("super_admin");
}
