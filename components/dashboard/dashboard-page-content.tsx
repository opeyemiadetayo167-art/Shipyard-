import Link from "next/link";

import { ActiveProjectsSection } from "@/components/dashboard/active-projects-section";
import { RecentActivitySection } from "@/components/dashboard/recent-activity-section";
import { WorkInMotionSection } from "@/components/dashboard/work-in-motion-section";
import { buttonClassName } from "@/components/ui/button";
import { getDashboardData } from "@/lib/projects/dashboard-data";

export async function DashboardPageContent() {
  const { projects, focusProjects, recentLogs } = await getDashboardData();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-[1.5rem] font-bold tracking-[-0.025em] text-ink sm:text-[1.625rem]">
            Dashboard
          </h1>
          <p className="mt-0.5 text-sm text-muted sm:mt-1">
            Keep the work moving.
          </p>
          <p className="mt-0.5 max-w-lg text-xs leading-relaxed text-muted-3">
            Your current projects, focus, and recent activity in one place.
          </p>
        </div>
        <Link
          href="/projects"
          className={buttonClassName("primary", "shrink-0 self-start")}
        >
          New project
        </Link>
      </header>

      <div className="mt-6 flex flex-col gap-10 sm:mt-9 sm:gap-11">
        <WorkInMotionSection projects={focusProjects} />
        <ActiveProjectsSection projects={projects} />
        <RecentActivitySection logs={recentLogs} />
      </div>
    </div>
  );
}
