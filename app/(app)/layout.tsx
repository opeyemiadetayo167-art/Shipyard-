import { AppShell } from "@/components/app-shell";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const displayName =
    (user?.user_metadata?.display_name as string | undefined)?.trim() ||
    user?.email ||
    "Account";

  return (
    <div className="app-workspace">
      <AppShell
        user={{
          displayName,
          email: user?.email ?? "",
        }}
      >
        {children}
      </AppShell>
    </div>
  );
}
