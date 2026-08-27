import type { ProjectListItem, ProjectStatus } from "@/lib/types/database";

export type ProjectFilter = "all" | "planning" | "in_progress" | "completed";

export type ProjectSort = "updated" | "deadline" | "name";

export const PROJECT_FILTER_OPTIONS: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "planning", label: "Planning" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export const PROJECT_SORT_OPTIONS: { value: ProjectSort; label: string }[] = [
  { value: "updated", label: "Recently updated" },
  { value: "deadline", label: "Deadline — soonest first" },
  { value: "name", label: "Name — A–Z" },
];

const FILTER_STATUS_MAP: Record<Exclude<ProjectFilter, "all">, ProjectStatus> = {
  planning: "idea",
  in_progress: "building",
  completed: "shipped",
};

export function filterProjects(
  projects: ProjectListItem[],
  filter: ProjectFilter,
): ProjectListItem[] {
  if (filter === "all") {
    return projects;
  }

  const status = FILTER_STATUS_MAP[filter];
  return projects.filter((project) => project.status === status);
}

export function sortProjects(
  projects: ProjectListItem[],
  sort: ProjectSort,
): ProjectListItem[] {
  const sorted = [...projects];

  if (sort === "updated") {
    sorted.sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    );
    return sorted;
  }

  if (sort === "deadline") {
    sorted.sort((a, b) => {
      const aHasDeadline = Boolean(a.deadline);
      const bHasDeadline = Boolean(b.deadline);

      if (aHasDeadline && !bHasDeadline) {
        return -1;
      }

      if (!aHasDeadline && bHasDeadline) {
        return 1;
      }

      if (aHasDeadline && bHasDeadline) {
        return new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime();
      }

      return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
    });
    return sorted;
  }

  sorted.sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
  );
  return sorted;
}

export function getFilteredEmptyMessage(filter: ProjectFilter): string {
  const label =
    PROJECT_FILTER_OPTIONS.find((option) => option.value === filter)?.label ??
    "selected";

  if (filter === "all") {
    return "No projects yet.";
  }

  return `No projects match the ${label} filter.`;
}
