export function getAuthErrorMessage(error: string): string {
  const normalized = error.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Incorrect email or password.";
  }

  if (normalized.includes("user already registered")) {
    return "An account with this email already exists.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Please confirm your email before signing in.";
  }

  if (normalized.includes("password should be at least")) {
    return "Password does not meet the minimum requirements.";
  }

  if (normalized.includes("signup is disabled")) {
    return "Sign up is currently unavailable.";
  }

  if (normalized.includes("rate limit")) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  if (
    normalized.includes("session") &&
    (normalized.includes("expired") || normalized.includes("invalid"))
  ) {
    return "Your reset link is invalid or has expired. Request a new one.";
  }

  return "Something went wrong. Please try again.";
}
