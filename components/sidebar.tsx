import Link from "next/link";

import { AppNavLinks } from "@/components/app-nav-links";
import { LogoutButton } from "@/components/auth/logout-button";
import { ShipyardLogo } from "@/components/brand/shipyard-logo";
import type { AppUser } from "@/components/app-shell";

type SidebarProps = {
  user: AppUser;
};

function getDisplayInitial(displayName: string) {
  const trimmed = displayName.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

export function Sidebar({ user }: SidebarProps) {
  const initial = getDisplayInitial(user.displayName);

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-solid border-black/10 bg-white lg:w-64">
      <div className="border-b border-solid border-black/10 px-6 py-6">
        <Link
          href="/dashboard"
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ShipyardLogo size="md" />
        </Link>
      </div>

      <nav
        aria-label="Main"
        className="flex flex-1 flex-col overflow-y-auto px-4 py-5"
      >
        <AppNavLinks />
      </nav>

      <div className="mt-auto border-t border-solid border-black/10 px-5 py-4">
        <div className="flex items-center gap-3">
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
    </aside>
  );
}
