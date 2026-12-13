"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Furniture" },
  { href: "/admin/faq", label: "Questions" },
  { href: "/admin/shop", label: "Shop details" },
  { href: "/admin/admins", label: "Admins" },
  { href: "/admin/migrate", label: "Backup & AWS" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="-mx-1 flex gap-1 overflow-x-auto md:mx-0 md:flex-col">
      {LINKS.map((l) => {
        const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-[0.9375rem] transition ${
              active ? "bg-ink text-paper" : "text-ink hover:bg-paper"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
      <a href="/" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap rounded-xl px-3.5 py-2 text-[0.9375rem] text-soft hover:bg-paper md:mt-4">
        View site ↗
      </a>
    </nav>
  );
}
