import Link from "next/link";

import type { DashboardLog } from "@/lib/projects/dashboard-data";

type RecentActivitySectionProps = {
  logs: DashboardLog[];
};

type ActivityDateGroup = {
  label: string;
  logs: DashboardLog[];
};

function formatActivityDateLabel(dateString: string): string {
  return new Date(dateString)
    .toLocaleDateString(undefined, { month: "short", day: "numeric" })
    .toUpperCase()
    .replace(/\./g, "");
}

function groupLogsByDate(logs: DashboardLog[]): ActivityDateGroup[] {
  const groups: ActivityDateGroup[] = [];

  for (const log of logs) {
    const dateKey = new Date(log.created_at).toDateString();
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && new Date(lastGroup.logs[0].created_at).toDateString() === dateKey) {
      lastGroup.logs.push(log);
      continue;
    }

    groups.push({
      label: formatActivityDateLabel(log.created_at),
      logs: [log],
    });
  }

  return groups;
}

export function RecentActivitySection({ logs }: RecentActivitySectionProps) {
  const groupedLogs = groupLogsByDate(logs);

  return (
    <section className="border-t border-black/10 pt-10 sm:pt-12">
      <h2 className="type-label text-muted-2">
        Recent activity
      </h2>

      {logs.length === 0 ? (
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
          Development log entries will appear here as you record progress on
          your projects.
        </p>
      ) : (
        <div className="mt-6 space-y-7 sm:mt-7 sm:space-y-8">
          {groupedLogs.map((group) => (
            <div key={group.label}>
              <p className="type-label text-muted-3">
                {group.label}
              </p>
              <ul className="mt-2.5 divide-y divide-black/10 sm:mt-3">
                {group.logs.map((log) => (
                  <li key={log.id} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={`/projects/${log.project_id}`}
                      className="group block transition-colors"
                    >
                      <p className="text-sm leading-relaxed text-ink/80 transition-colors group-hover:text-accent">
                        {log.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-3">
                        {log.project_name}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
