import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type LandingEyebrowProps = {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
};

export function LandingEyebrow({
  children,
  onDark = false,
  className,
}: LandingEyebrowProps) {
  // onDark is kept for the existing API. Dark landing sections now use the
  // same light tokens, so both states share accent styling.
  void onDark;

  return (
    <p
      className={cn(
        "type-label flex items-center gap-2.5 text-accent",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-sm bg-accent"
      />
      {children}
    </p>
  );
}
