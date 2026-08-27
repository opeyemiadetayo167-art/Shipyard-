"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", match: (path: string) => path === "/dashboard" },
  {
    href: "/projects",
    label: "Projects",
    match: (path: string) => path.startsWith("/projects"),
  },
] as const;

type AppNavLinksProps = {
  onNavigate?: () => void;
  className?: string;
};

export function AppNavLinks({ onNavigate, className }: AppNavLinksProps) {
  const pathname = usePathname();

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {navItems.map((item) => {
        const isActive = item.match(pathname);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded px-3 py-2 text-sm transition-colors",
              isActive
                ? "bg-accent-muted font-medium text-accent"
                : "font-normal text-muted hover:bg-surface-secondary hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
