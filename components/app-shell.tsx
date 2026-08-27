import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";

export type AppUser = {
  displayName: string;
  email: string;
};

type AppShellProps = {
  children: React.ReactNode;
  user: AppUser;
};

export function AppShell({ children, user }: AppShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-cool-stone md:flex-row">
      <MobileNav user={user} />

      <aside className="sticky top-0 hidden h-screen shrink-0 self-start md:block">
        <Sidebar user={user} />
      </aside>

      <main className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex flex-1 flex-col px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14">
          {children}
        </div>
      </main>
    </div>
  );
}
