export const ROLES = {
  super_admin: "Super Admin",
  admin_katalog: "Admin Katalog",
  content_writer: "Content Writer",
} as const;

export type Role = keyof typeof ROLES;

export const ROLE_OPTIONS = Object.entries(ROLES) as [Role, string][];

/** "admin" adalah nilai lama di database; diperlakukan sebagai Super Admin. */
export function normalizeRole(role: string): Role {
  if (role === "admin" || role === "super_admin") return "super_admin";
  if (role === "admin_katalog") return "admin_katalog";
  return "content_writer";
}
