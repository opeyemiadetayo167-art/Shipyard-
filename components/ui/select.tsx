import type { SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
  uiSize?: "sm" | "md";
};

export function Select({
  hasError = false,
  uiSize = "md",
  className,
  ...props
}: SelectProps) {
  return (
    <select
      className={cn(
        "w-full rounded border border-solid bg-white text-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        uiSize === "md" && "px-3 py-2 text-sm",
        uiSize === "sm" && "h-8 px-2.5 text-sm hover:border-black/20",
        hasError ? "border-oxide" : "border-black/10",
        className,
      )}
      {...props}
    />
  );
}
