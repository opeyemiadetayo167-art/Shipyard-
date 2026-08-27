const SUPABASE_URL_VAR = "NEXT_PUBLIC_SUPABASE_URL";
const SUPABASE_ANON_KEY_VAR = "NEXT_PUBLIC_SUPABASE_ANON_KEY";

function getEnvVar(value: string | undefined, name: string): string {
  const trimmed = value?.trim();

  if (!trimmed) {
    throw new Error(
      `Missing required environment variable: ${name}. Add it to your .env.local file.`,
    );
  }

  return trimmed;
}

function validateSupabaseUrl(url: string): string {
  if (url.includes("/rest/v1")) {
    throw new Error(
      `${SUPABASE_URL_VAR} should be your Supabase project URL (https://your-project.supabase.co), not the REST API endpoint.`,
    );
  }

  let normalizedUrl = url.replace(/\/$/, "");

  try {
    const parsed = new URL(normalizedUrl);

    if (parsed.protocol !== "https:") {
      throw new Error(
        `${SUPABASE_URL_VAR} must use https (e.g. https://your-project.supabase.co).`,
      );
    }

    if (!parsed.hostname.endsWith(".supabase.co")) {
      throw new Error(
        `${SUPABASE_URL_VAR} must be a valid Supabase project URL (e.g. https://your-project.supabase.co).`,
      );
    }

    normalizedUrl = `${parsed.protocol}//${parsed.hostname}`;
  } catch (error) {
    if (error instanceof Error && error.message.startsWith(SUPABASE_URL_VAR)) {
      throw error;
    }

    throw new Error(
      `${SUPABASE_URL_VAR} is not a valid URL. Use your Supabase project URL (e.g. https://your-project.supabase.co).`,
    );
  }

  return normalizedUrl;
}

export function getSupabaseEnv() {
  const url = validateSupabaseUrl(
    getEnvVar(process.env.NEXT_PUBLIC_SUPABASE_URL, SUPABASE_URL_VAR),
  );
  const anonKey = getEnvVar(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_ANON_KEY_VAR,
  );

  return { url, anonKey };
}
