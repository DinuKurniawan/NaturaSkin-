"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard/pengaturan/kontak", label: "Kontak & media sosial" },
  { href: "/dashboard/pengaturan/admin", label: "Manajemen admin" },
  { href: "/dashboard/pengaturan/seo", label: "SEO & analytics" },
];

export default function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigasi pengaturan" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600 ${
                  active
                    ? "bg-dash-teal-500 text-white"
                    : "border border-dash-border bg-white text-dash-body hover:text-dash-strong"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
