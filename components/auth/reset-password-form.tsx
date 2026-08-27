"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import {
  validatePassword,
  validatePasswordConfirmation,
} from "@/lib/auth/validation";
import { createClient } from "@/lib/supabase/client";

type ResetPasswordFormProps = {
  hasValidSession: boolean;
};

export function ResetPasswordForm({ hasValidSession }: ResetPasswordFormProps) {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!hasValidSession) {
    return (
      <AuthCard
        title="Reset link expired"
        description="This password reset link is invalid or has expired."
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted">
            Request a new reset link and try again.
          </p>
          <Link
            href="/forgot-password"
            className="inline-flex items-center justify-center rounded bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request new reset link
          </Link>
          <p className="text-center text-sm text-muted">
            <Link href="/login" className="font-medium text-accent hover:text-accent-hover">
              Back to sign in
            </Link>
          </p>
        </div>
      </AuthCard>
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const passwordError = validatePassword(password);
    const confirmPasswordError = validatePasswordConfirmation(
      password,
      confirmPassword,
    );

    setFieldErrors({
      password: passwordError ?? undefined,
      confirmPassword: confirmPasswordError ?? undefined,
    });
    setFormError(null);
    setSuccessMessage(null);

    if (passwordError || confirmPasswordError) {
      return;
    }

    setIsSubmitting(true);

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setFormError(getAuthErrorMessage(error.message));
      setIsSubmitting(false);
      return;
    }

    await supabase.auth.signOut();

    setSuccessMessage("Your password has been updated. You can now sign in.");
    setIsSubmitting(false);

    setTimeout(() => {
      router.push("/login");
      router.refresh();
    }, 1500);
  }

  return (
    <AuthCard
      title="Set a new password"
      description="Choose a new password for your account."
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

        <FormField id="password" label="New password" error={fieldErrors.password}>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            hasError={Boolean(fieldErrors.password)}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="confirmPassword"
          label="Confirm new password"
          error={fieldErrors.confirmPassword}
        >
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            hasError={Boolean(fieldErrors.confirmPassword)}
            disabled={isSubmitting}
          />
        </FormField>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Updating password..." : "Update password"}
        </Button>
      </form>
    </AuthCard>
  );
}
