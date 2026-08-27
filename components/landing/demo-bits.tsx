import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small square checkbox used in demo product UI. */
export function DemoCheck({
  done,
  className,
}: {
  done: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border",
        done ? "border-accent bg-accent" : "border-black/20 bg-white",
        className,
      )}
    >
      {done ? (
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white">
          <path
            d="M2.5 6.3 L5 8.6 L9.5 3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </span>
  );
}

type StatusBadgeTone = "blue" | "neutral" | "onDark";

/** Status pill matching the product's project status label. */
export function StatusBadge({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: StatusBadgeTone;
}) {
  return (
    <span
      className={cn(
        "type-badge",
        tone === "blue" && "type-badge-accent",
        tone === "neutral" && "type-badge-oxide",
        tone === "onDark" && "type-badge-accent",
      )}
    >
      {children}
    </span>
  );
}
