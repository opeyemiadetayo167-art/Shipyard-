import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  hasError?: boolean;
};

export function Textarea({ hasError = false, className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "w-full rounded border border-solid bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        hasError ? "border-oxide" : "border-black/10",
        className,
      )}
      {...props}
    />
  );
}
