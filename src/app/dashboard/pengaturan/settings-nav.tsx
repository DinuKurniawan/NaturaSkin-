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
    <nav aria-label="Navigasi pengaturan" className="mt-5">
      <ul className="flex flex-wrap gap-1 border-b border-dash-border pb-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600 ${
                  active
                    ? "bg-dash-mint text-dash-teal-700"
                    : "text-dash-body hover:bg-dash-teal-50 hover:text-dash-text"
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
