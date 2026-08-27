import type { Project } from "@/lib/types/database";

export type ProjectHealth = "blocked" | "attention" | "on_track";

type ProjectHealthInput = Pick<Project, "status" | "deadline" | "updated_at"> & {
  tasks: { status: string; blocker_reason?: string | null }[];
};

const STALE_ACTIVITY_DAYS = 14;
const DEADLINE_SOON_DAYS = 3;
const DAY_MS = 86_400_000;

/**
 * Derive a quiet health signal from existing project data.
 * Returns null for shipped projects (no signal needed).
 */
export function getProjectHealth(
  project: ProjectHealthInput,
  now: Date = new Date(),
): ProjectHealth | null {
  if (project.status === "shipped") {
    return null;
  }

  const hasBlockedTask = project.tasks.some(
    (task) => task.status !== "done" && Boolean(task.blocker_reason?.trim()),
  );

  if (hasBlockedTask) {
    return "blocked";
  }

  if (project.deadline) {
    const daysUntilDeadline = Math.ceil(
      (new Date(project.deadline).getTime() - now.getTime()) / DAY_MS,
    );

    if (daysUntilDeadline <= DEADLINE_SOON_DAYS) {
      return "attention";
    }
  }

  const msSinceUpdate = now.getTime() - new Date(project.updated_at).getTime();

  if (msSinceUpdate > STALE_ACTIVITY_DAYS * DAY_MS) {
    return "attention";
  }

  return "on_track";
}

export function getProjectHealthLabel(health: ProjectHealth): string {
  if (health === "blocked") {
    return "Blocked";
  }

  if (health === "attention") {
    return "Needs attention";
  }

  return "On track";
}

export function getProjectHealthClassName(health: ProjectHealth): string {
  if (health === "blocked") {
    return "text-oxide";
  }

  if (health === "attention") {
    return "text-oxide/80";
  }

  return "text-muted-3";
}
