"use server";

import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth-guard";
import { getPrisma } from "@/lib/prisma";

export async function setMessageRead(id: string, read: boolean) {
  await requireRole("super_admin", "admin_katalog");

  const prisma = getPrisma();
  const message = await prisma.contactMessage.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!message) redirect("/dashboard/pesan");

  await prisma.contactMessage.update({ where: { id }, data: { read } });
  redirect(`/dashboard/pesan/${id}`);
}

export async function deleteMessage(id: string) {
  await requireRole("super_admin", "admin_katalog");

  await getPrisma().contactMessage.deleteMany({ where: { id } });
  redirect("/dashboard/pesan");
}
