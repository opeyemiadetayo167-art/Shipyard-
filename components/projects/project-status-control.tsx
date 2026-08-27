"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { updateProjectStatus } from "@/lib/projects/actions";
import {
  getProjectStatusLabel,
  PROJECT_STATUS_OPTIONS,
} from "@/lib/projects/status";
import type { ProjectStatus } from "@/lib/types/database";

type ProjectStatusControlProps = {
  projectId: string;
  currentStatus: ProjectStatus;
  variant?: "default" | "inline";
};

function getStatusDotClass(status: ProjectStatus) {
  if (status === "idea" || status === "paused") {
    return "bg-oxide";
  }

  return "bg-accent";
}

export function ProjectStatusControl({
  projectId,
  currentStatus,
  variant = "default",
}: ProjectStatusControlProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const statusOptions = PROJECT_STATUS_OPTIONS.some(
    (option) => option.value === currentStatus,
  )
    ? PROJECT_STATUS_OPTIONS
    : [
        { value: currentStatus, label: getProjectStatusLabel(currentStatus) },
        ...PROJECT_STATUS_OPTIONS,
      ];

  async function handleChange(nextStatus: ProjectStatus) {
    if (nextStatus === status || isSaving) {
      return;
    }

    const previousStatus = status;
    setStatus(nextStatus);
    setIsSaving(true);
    setError(null);

    const result = await updateProjectStatus(projectId, nextStatus);

    if (result.error) {
      setStatus(previousStatus);
      setError(result.error);
      setIsSaving(false);
      return;
    }

    router.refresh();
    setIsSaving(false);
  }

  return (
    <div>
      {variant === "inline" ? (
        <div className="flex flex-wrap items-center gap-2">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${getStatusDotClass(status)}`}
          />
          <label htmlFor="project-status" className="sr-only">
            Status
          </label>
          <select
            id="project-status"
            name="status"
            value={status}
            onChange={(event) =>
              handleChange(event.target.value as ProjectStatus)
            }
            disabled={isSaving}
            aria-busy={isSaving}
            className="cursor-pointer bg-transparent py-0.5 text-xs font-medium text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {isSaving ? (
            <span className="text-xs text-muted">Saving...</span>
          ) : null}
        </div>
      ) : (
        <>
          <label
            htmlFor="project-status"
            className="text-sm font-medium text-foreground"
          >
            Status
          </label>
          <div className="mt-1 flex items-center gap-3">
            <select
              id="project-status"
              name="status"
              value={status}
              onChange={(event) =>
                handleChange(event.target.value as ProjectStatus)
              }
              disabled={isSaving}
              aria-busy={isSaving}
              className="max-w-xs rounded border border-black/10 bg-white px-3 py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {isSaving ? (
              <span className="text-sm text-muted">Saving...</span>
            ) : null}
          </div>
        </>
      )}
      {error ? (
        <p className="mt-2 text-sm text-oxide" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
