"use client";

import { useState } from "react";
import Link from "next/link";

import { AppNavLinks } from "@/components/app-nav-links";
import { LogoutButton } from "@/components/auth/logout-button";
import { ShipyardMark } from "@/components/brand/shipyard-mark";
import type { AppUser } from "@/components/app-shell";

type MobileNavProps = {
  user: AppUser;
};

function getDisplayInitial(displayName: string) {
  const trimmed = displayName.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

export function MobileNav({ user }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const initial = getDisplayInitial(user.displayName);

  return (
    <header className="relative flex items-center justify-between border-b border-solid border-black/10 bg-white px-5 py-3.5 md:hidden">
      <Link
        href="/dashboard"
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label="Shipyard"
      >
        <ShipyardMark size={24} title="" className="text-accent" />
      </Link>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="rounded border border-black/20 bg-transparent px-3 py-1.5 text-sm font-medium text-ink hover:border-black/35"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-menu"
      >
        Menu
      </button>

      {isOpen ? (
        <nav
          id="mobile-nav-menu"
          className="absolute left-0 right-0 top-full z-20 border-b border-solid border-black/10 bg-white px-5 py-5"
        >
          <AppNavLinks onNavigate={() => setIsOpen(false)} />
          <div className="mt-5 border-t border-black/10 pt-5">
            <div className="flex items-center gap-3 px-0.5">
              <div
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-accent-muted text-sm font-medium text-accent"
              >
                {initial}
              </div>
              <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                {user.displayName}
              </p>
              <LogoutButton variant="icon" />
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
