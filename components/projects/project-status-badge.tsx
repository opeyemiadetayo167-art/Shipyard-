import type { ProjectStatus } from "@/lib/types/database";
import { getProjectStatusLabel } from "@/lib/projects/status";
import { cn } from "@/lib/utils";

type ProjectStatusBadgeProps = {
  status: ProjectStatus | string;
  className?: string;
};

function isExceptionStatus(status: ProjectStatus | string) {
  return status === "idea" || status === "paused";
}

export function ProjectStatusBadge({ status, className }: ProjectStatusBadgeProps) {
  const label = getProjectStatusLabel(status);

  return (
    <span
      className={cn(
        "type-badge",
        isExceptionStatus(status) ? "type-badge-oxide" : "type-badge-accent",
        className,
      )}
    >
      {label}
    </span>
  );
}
