"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/", label: "홈" },
  { href: "/cases", label: "AX 사례" },
  { href: "/workflow", label: "워크플로우" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex shrink-0 flex-wrap items-center justify-end gap-x-6 gap-y-2 px-4 pt-4 sm:px-6 sm:pt-5"
      aria-label="주요 메뉴"
    >
      {links.map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "text-sm font-medium transition-colors",
              active
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
