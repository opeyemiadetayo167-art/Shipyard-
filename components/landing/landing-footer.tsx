import Link from "next/link";

import { ShipyardLogo } from "@/components/brand/shipyard-logo";

const footerGroups = [
  {
    heading: "Product",
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/signup", label: "Get started" },
    ],
  },
  {
    heading: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/signup", label: "Create account" },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-black/10 bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <ShipyardLogo size="sm" />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Build the work. Don&apos;t lose the thread.
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-16 sm:gap-24">
            {footerGroups.map((group) => (
              <div key={group.heading}>
                <p className="type-label text-ink">
                  {group.heading}
                </p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-black/10 pt-6">
          <p className="type-label text-muted-3">
            &copy; {new Date().getFullYear()} Shipyard
          </p>
        </div>
      </div>
    </footer>
  );
}
