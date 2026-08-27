"use client";

import { useEffect, useState } from "react";

import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { createClient } from "@/lib/supabase/client";

type ResetPasswordState = "loading" | "ready" | "invalid";

function hasImplicitRecoveryHash(): boolean {
  const hashParams = new URLSearchParams(window.location.hash.substring(1));
  return hashParams.has("access_token") && hashParams.get("type") === "recovery";
}

export function ResetPasswordPageClient() {
  const [state, setState] = useState<ResetPasswordState>("loading");

  useEffect(() => {
    let cancelled = false;

    async function establishRecoverySession() {
      const supabase = createClient();
      const url = new URL(window.location.href);
      const tokenHash = url.searchParams.get("token_hash");
      const type = url.searchParams.get("type");

      if (tokenHash && type === "recovery") {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: "recovery",
        });

        if (cancelled) {
          return;
        }

        if (error) {
          setState("invalid");
          return;
        }

        url.searchParams.delete("token_hash");
        url.searchParams.delete("type");
        window.history.replaceState({}, "", `${url.pathname}${url.search}`);
      } else if (hasImplicitRecoveryHash()) {
        const { data, error } = await supabase.auth.getSession();

        if (cancelled) {
          return;
        }

        if (error || !data.session?.user) {
          setState("invalid");
          return;
        }

        window.history.replaceState({}, "", url.pathname);
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (cancelled) {
        return;
      }

      setState(user ? "ready" : "invalid");
    }

    void establishRecoverySession();

    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "loading") {
    return (
      <div className="mx-auto w-full max-w-md rounded border border-solid border-black/10 bg-white p-8 text-center">
        <p className="text-sm text-muted">Verifying your reset link...</p>
      </div>
    );
  }

  return <ResetPasswordForm hasValidSession={state === "ready"} />;
}
