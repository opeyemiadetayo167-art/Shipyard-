import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type LandingCtaProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "text";
  size?: "sm" | "md" | "lg";
};

export function LandingCta({
  href,
  children,
  variant = "primary",
  size = "md",
}: LandingCtaProps) {
  if (variant === "text") {
    return (
      <Link
        href={href}
        className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        size === "lg" && "h-12 px-6 text-[15px]",
        size === "md" && "h-10 px-5 text-sm",
        size === "sm" && "h-9 px-4 text-sm",
        variant === "primary" && "bg-accent text-white hover:bg-accent-hover",
        variant === "secondary" &&
          "border border-black/20 bg-transparent text-ink hover:border-black/35",
        variant === "inverse" &&
          "border border-black/20 bg-transparent text-ink hover:border-black/35",
      )}
    >
      {children}
    </Link>
  );
}
