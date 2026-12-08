import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getPrisma() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL belum diisi. Salin .env.example ke .env dan isi connection string.");
  }

  globalForPrisma.prisma ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: url }),
  });

  return globalForPrisma.prisma;
}
