"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export async function setConsultationRead(id: string, read: boolean) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const consultation = await prisma.consultation.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!consultation) redirect("/dashboard/konsultasi");

  await prisma.consultation.update({ where: { id }, data: { read } });
  redirect(`/dashboard/konsultasi/${id}`);
}

export async function deleteConsultation(id: string) {
  await requireRole("super_admin", "admin_katalog");

  await getPrisma().consultation.deleteMany({ where: { id } });
  redirect("/dashboard/konsultasi");
}
