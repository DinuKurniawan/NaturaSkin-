"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireSuperAdmin } from "@/lib/auth-guard";
import { hashPassword, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/lib/password";
import { getPrisma } from "@/lib/prisma";
import { normalizeRole, ROLE_OPTIONS, type Role } from "@/lib/roles";

export type FormState = { error?: string; success?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseRole(formData: FormData): Role | null {
  const raw = String(formData.get("role") ?? "");
  const match = ROLE_OPTIONS.find(([value]) => value === raw);
  return match ? match[0] : null;
}

export async function createUser(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireSuperAdmin();

  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2 || name.length > 80) {
    return { error: "Nama harus 2 sampai 80 karakter." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { error: "Email tidak valid." };
  }

  const password = String(formData.get("password") ?? "");
  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    return {
      error: `Kata sandi harus ${PASSWORD_MIN_LENGTH} sampai ${PASSWORD_MAX_LENGTH} karakter.`,
    };
  }

  const role = parseRole(formData);
  if (!role) return { error: "Pilih peran yang valid." };

  const prisma = getPrisma();
  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (existing) return { error: "Email itu sudah dipakai akun lain." };

  await prisma.user.create({
    data: { name, email, passwordHash: await hashPassword(password), role },
  });
  revalidatePath("/dashboard/pengaturan/admin");

  return { success: `Akun ${email} dibuat.` };
}

export async function updateUserRole(id: string, formData: FormData) {
  const { session } = await requireSuperAdmin();

  const prisma = getPrisma();
  const target = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true },
  });
  if (!target) redirect("/dashboard/pengaturan/admin?error=tidak-ditemukan");
  if (target.id === session.user.id) {
    redirect("/dashboard/pengaturan/admin?error=diri-sendiri");
  }

  const role = parseRole(formData);
  if (!role) redirect("/dashboard/pengaturan/admin?error=peran-tidak-valid");

  if (normalizeRole(target.role) === "super_admin" && role !== "super_admin") {
    const superAdmins = await prisma.user.count({
      where: { role: { in: ["super_admin", "admin"] } },
    });
    if (superAdmins <= 1) redirect("/dashboard/pengaturan/admin?error=super-terakhir");
  }

  await prisma.user.update({ where: { id }, data: { role } });
  redirect("/dashboard/pengaturan/admin");
}

export async function deleteUser(id: string) {
  const { session } = await requireSuperAdmin();

  if (id === session.user.id) {
    redirect("/dashboard/pengaturan/admin?error=diri-sendiri");
  }

  const prisma = getPrisma();
  const target = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true },
  });
  if (!target) redirect("/dashboard/pengaturan/admin?error=tidak-ditemukan");

  if (normalizeRole(target.role) === "super_admin") {
    const superAdmins = await prisma.user.count({
      where: { role: { in: ["super_admin", "admin"] } },
    });
    if (superAdmins <= 1) redirect("/dashboard/pengaturan/admin?error=super-terakhir");
  }

  await prisma.user.delete({ where: { id } });
  redirect("/dashboard/pengaturan/admin");
}
