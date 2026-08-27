import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string | null;
  children: ReactNode;
};

export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="type-label text-muted-2">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-oxide" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
