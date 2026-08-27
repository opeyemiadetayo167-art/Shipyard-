"use client";

import Link from "next/link";
import { useState } from "react";

import { LandingCta } from "@/components/landing/landing-cta";
import { ShipyardLogo } from "@/components/brand/shipyard-logo";

const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#why-shipyard", label: "Why Shipyard" },
];

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-solid border-black/10 bg-page-chrome">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <ShipyardLogo size="md" />
        </Link>

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LandingCta href="/login" variant="text">
            Sign in
          </LandingCta>
          <LandingCta href="/signup" size="sm">
            Get started
          </LandingCta>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="landing-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 items-center justify-center rounded text-ink transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          <svg
            viewBox="0 0 20 20"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M5 5 L15 15" />
                <path d="M15 5 L5 15" />
              </>
            ) : (
              <>
                <path d="M3.5 6 H16.5" />
                <path d="M3.5 10 H16.5" />
                <path d="M3.5 14 H16.5" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav
          id="landing-mobile-nav"
          aria-label="Main"
          className="border-t border-black/10 bg-page-chrome px-6 pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-black/5"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-black/10 pt-4">
            <LandingCta href="/signup" size="md">
              Get started
            </LandingCta>
            <LandingCta href="/login" variant="secondary" size="md">
              Sign in
            </LandingCta>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
