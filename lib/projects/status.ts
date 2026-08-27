import type { ProjectStatus } from "@/lib/types/database";

export const PROJECT_STATUS_OPTIONS: {
  value: ProjectStatus;
  label: string;
}[] = [
  { value: "idea", label: "Planning" },
  { value: "building", label: "In Progress" },
  { value: "shipped", label: "Completed" },
];

const STATUS_LABELS: Record<ProjectStatus, string> = {
  idea: "Planning",
  building: "In Progress",
  testing: "Testing",
  paused: "Paused",
  shipped: "Completed",
};

export function getProjectStatusLabel(status: ProjectStatus | string): string {
  return STATUS_LABELS[status as ProjectStatus] ?? status;
}

export const DEFAULT_PROJECT_STATUS: ProjectStatus = "idea";
