"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { createClient } from "@/lib/supabase/client";

type LogoutButtonProps = {
  className?: string;
  variant?: "text" | "icon";
};

export function LogoutButton({ className = "", variant = "text" }: LogoutButtonProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogout() {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    const supabase = createClient();
    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleLogout}
        disabled={isSubmitting}
        aria-label={isSubmitting ? "Signing out" : "Log out"}
        title="Log out"
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-muted transition-colors hover:bg-surface-secondary hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      >
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path
            fillRule="evenodd"
            d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Z"
            clipRule="evenodd"
          />
          <path
            fillRule="evenodd"
            d="M16.78 9.47a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 1 1-1.06-1.06l.97-.97H7.75a.75.75 0 0 1 0-1.5h6.69l-.97-.97a.75.75 0 0 1 1.06-1.06l2.25 2.25Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isSubmitting}
      className={`rounded px-3 py-2 text-left text-sm font-medium text-muted transition-colors hover:bg-surface-secondary hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {isSubmitting ? "Signing out..." : "Log out"}
    </button>
  );
}
