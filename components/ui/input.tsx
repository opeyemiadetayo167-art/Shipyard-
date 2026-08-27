import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function Input({ hasError = false, className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded border border-solid bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        hasError ? "border-oxide" : "border-black/10"
      } ${className}`}
      {...props}
    />
  );
}
