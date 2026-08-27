"use client";

import Link from "next/link";
import { useState } from "react";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { validateEmail } from "@/lib/auth/validation";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const emailError = validateEmail(email);

    setFieldErrors({ email: emailError ?? undefined });
    setFormError(null);
    setSuccessMessage(null);

    if (emailError) {
      return;
    }

    setIsSubmitting(true);

    const supabase = createClient();
    const redirectTo = `${window.location.origin}/reset-password`;

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });

    if (error) {
      setFormError(getAuthErrorMessage(error.message));
      setIsSubmitting(false);
      return;
    }

    setSuccessMessage(
      "If an account exists for that email, a password reset link has been sent.",
    );
    setIsSubmitting(false);
  }

  return (
    <AuthCard
      title="Reset your password"
      description="Enter your email and we will send you a reset link."
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        {formError ? (
          <p className="alert-exception px-3 py-2 text-sm" role="alert">
            {formError}
          </p>
        ) : null}

        {successMessage ? (
          <p className="alert-positive px-3 py-2 text-sm" role="status">
            {successMessage}
          </p>
        ) : null}

        <FormField id="email" label="Email" error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            hasError={Boolean(fieldErrors.email)}
            disabled={isSubmitting}
          />
        </FormField>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Sending reset link..." : "Send reset link"}
        </Button>

        <p className="text-center text-sm text-muted">
          <Link href="/login" className="font-medium text-accent hover:text-accent-hover">
            Back to sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
