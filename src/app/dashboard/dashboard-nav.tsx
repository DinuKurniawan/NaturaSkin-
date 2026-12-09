"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/lib/roles";

const items = [
  {
    href: "/dashboard",
    path: "/dashboard",
    roles: ["super_admin", "admin_katalog", "content_writer"],
    label: "Ringkasan",
    icon: <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4v-9.5Z" />,
  },
  {
    href: "/dashboard/produk",
    path: "/dashboard/produk",
    roles: ["super_admin", "admin_katalog"],
    label: "Produk",
    icon: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
  {
    href: "/dashboard/kategori",
    path: "/dashboard/kategori",
    roles: ["super_admin", "admin_katalog"],
    label: "Kategori",
    icon: (
      <>
        <path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9Z" />
        <circle cx="8" cy="8" r="1.2" />
      </>
    ),
  },
  {
    href: "/dashboard/bundling",
    path: "/dashboard/bundling",
    roles: ["super_admin", "admin_katalog"],
    label: "Bundling",
    icon: (
      <>
        <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z" />
        <path d="M4 7.5 12 11l8-3.5M12 11v9" />
      </>
    ),
  },
  {
    href: "/dashboard/toko",
    path: "/dashboard/toko",
    roles: ["super_admin", "admin_katalog"],
    label: "Kanal toko",
    icon: (
      <>
        <path d="M4 10h16l-1 10H5L4 10Z" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
  {
    href: "/dashboard/panduan",
    path: "/dashboard/panduan",
    roles: ["super_admin", "content_writer"],
    label: "Skin guide",
    icon: (
      <>
        <path d="M5 4h13v16H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
  },
  {
    href: "/dashboard/testimoni",
    path: "/dashboard/testimoni",
    roles: ["super_admin", "content_writer"],
    label: "Testimoni",
    icon: <path d="M4 5h16v11H9l-5 4V5Z" />,
  },
  {
    href: "/dashboard/media",
    path: "/dashboard/media",
    roles: ["super_admin", "content_writer"],
    label: "Media",
    icon: (
      <>
        <path d="M4 5h13v14H4zM17 9h3v7a3 3 0 0 1-3 3" />
        <path d="M7 9h7M7 13h7M7 16h4" />
      </>
    ),
  },
  {
    href: "/dashboard/konten",
    path: "/dashboard/konten",
    roles: ["super_admin", "content_writer"],
    label: "Konten",
    icon: (
      <>
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    href: "/dashboard/pesan",
    path: "/dashboard/pesan",
    roles: ["super_admin", "admin_katalog"],
    label: "Pesan",
    icon: (
      <>
        <path d="M3 6h18v12H3z" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    href: "/dashboard/konsultasi",
    path: "/dashboard/konsultasi",
    roles: ["super_admin", "admin_katalog"],
    label: "Konsultasi",
    icon: (
      <>
        <path d="M4 5h16v11H9l-5 4V5Z" />
        <path d="M8 10h8M8 13h4" />
      </>
    ),
  },
  {
    href: "/dashboard/pengaturan/kontak",
    path: "/dashboard/pengaturan",
    roles: ["super_admin"],
    label: "Pengaturan",
    icon: (
      <>
        <path d="M4 7h7M15 7h5M4 17h3M11 17h9" />
        <circle cx="13" cy="7" r="2" />
        <circle cx="9" cy="17" r="2" />
      </>
    ),
  },
] satisfies {
  href: string;
  path: string;
  roles: Role[];
  label: string;
  icon: React.ReactNode;
}[];

export default function DashboardNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const visible = items.filter((item) => item.roles.includes(role));

  return (
    <nav
      aria-label="Navigasi dashboard"
      className="border-t border-dash-border px-3 py-3 lg:flex-1 lg:overflow-y-auto lg:border-t-0 lg:px-3 lg:py-5"
    >
      <ul className="flex flex-wrap gap-1 lg:flex-col lg:gap-0">
        {visible.map((item) => {
          const active =
            item.path === "/dashboard"
              ? pathname === "/dashboard"
              : pathname === item.path || pathname.startsWith(`${item.path}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-10 items-center gap-3 whitespace-nowrap border-l-2 px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 ${
                  active
                    ? "border-dash-teal-700 bg-dash-mint/70 font-medium text-dash-teal-700"
                    : "border-transparent text-dash-body hover:bg-dash-mint/40 hover:text-dash-strong"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-[18px] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
