"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ProgressBar } from "@/components/projects/progress-bar";
import {
  rowActionMenuItemClassName,
  rowActionMenuPanelClassName,
} from "@/components/ui/row-action-menu";
import { formatShortDate } from "@/lib/projects/format";
import {
  getProjectHealth,
  getProjectHealthClassName,
  getProjectHealthLabel,
} from "@/lib/projects/project-health";
import { calculateProgress } from "@/lib/projects/progress";
import { getProjectStatusLabel } from "@/lib/projects/status";
import type { ProjectListItem, ProjectStatus } from "@/lib/types/database";
import { cn } from "@/lib/utils";

type ProjectRowProps = {
  project: ProjectListItem;
  variant?: "default" | "dashboard";
};

function isExceptionStatus(status: ProjectStatus | string) {
  return status === "idea" || status === "paused";
}

function getStatusDotClass(status: ProjectStatus | string) {
  if (isExceptionStatus(status)) {
    return "bg-oxide";
  }

  if (status === "shipped") {
    return "bg-accent";
  }

  return "bg-accent";
}

function ProjectRowMenu({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative z-10">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Actions for ${projectName}`}
        onClick={() => setOpen((value) => !value)}
        className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span aria-hidden="true" className="text-base leading-none">
          &middot;&middot;&middot;
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={`Actions for ${projectName}`}
          className={rowActionMenuPanelClassName()}
        >
          <Link
            role="menuitem"
            href={`/projects/${projectId}`}
            onClick={() => setOpen(false)}
            className={rowActionMenuItemClassName()}
          >
            View project
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectRow({ project, variant = "default" }: ProjectRowProps) {
  const progress = calculateProgress(project.tasks);
  const completedTasks = project.tasks.filter(
    (task) => task.status === "done",
  ).length;
  const totalTasks = project.tasks.length;
  const isCompleted = project.status === "shipped";
  const focus = project.current_focus?.trim() ?? "";
  const statusLabel = getProjectStatusLabel(project.status);
  const dueDate = project.deadline ? formatShortDate(project.deadline) : null;
  const isOverdue =
    Boolean(project.deadline) &&
    !isCompleted &&
    new Date(project.deadline!) < new Date();
  const health = variant === "dashboard" ? getProjectHealth(project) : null;

  if (variant === "dashboard") {
    return (
      <article className="group relative py-4 sm:py-5">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="min-w-0 text-base font-bold tracking-[-0.02em]">
                <Link
                  href={`/projects/${project.id}`}
                  className={cn(
                    "transition-colors after:absolute after:inset-0 after:content-['']",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                    isCompleted
                      ? "text-ink/65"
                      : "text-ink group-hover:text-accent",
                  )}
                >
                  {project.name}
                </Link>
              </h3>
              <span className="flex shrink-0 items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    getStatusDotClass(project.status),
                  )}
                />
                <span
                  className={cn(
                    "type-badge",
                    isExceptionStatus(project.status)
                      ? "type-badge-oxide"
                      : "type-badge-accent",
                  )}
                >
                  {statusLabel}
                </span>
              </span>
            </div>

            {(totalTasks > 0 || dueDate || health) && (
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <span className="flex min-w-0 items-baseline gap-x-3">
                  {totalTasks > 0 ? (
                    <p
                      className={cn(
                        "text-xs tabular-nums",
                        isCompleted ? "text-muted-3" : "text-muted",
                      )}
                    >
                      {completedTasks} / {totalTasks} tasks
                    </p>
                  ) : null}
                  {health ? (
                    <p
                      className={cn(
                        "type-label",
                        getProjectHealthClassName(health),
                      )}
                    >
                      {getProjectHealthLabel(health)}
                    </p>
                  ) : null}
                </span>
                {dueDate ? (
                  <p
                    className={cn(
                      "shrink-0 text-xs tabular-nums",
                      isOverdue
                        ? "text-oxide"
                        : isCompleted
                          ? "text-muted-3"
                          : "text-muted",
                    )}
                  >
                    <span className="sr-only">Due </span>
                    {dueDate}
                  </p>
                ) : null}
              </div>
            )}
          </div>

          <div className="-mr-1.5 -mt-0.5 shrink-0">
            <ProjectRowMenu
              projectId={project.id}
              projectName={project.name}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative py-5 sm:py-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="min-w-0 text-base font-bold tracking-[-0.02em]">
          <Link
            href={`/projects/${project.id}`}
            className={cn(
              "transition-colors after:absolute after:inset-0 after:content-['']",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
              isCompleted
                ? "text-ink/65"
                : "text-ink group-hover:text-accent",
            )}
          >
            {project.name}
          </Link>
        </h3>
        <span className="flex shrink-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              getStatusDotClass(project.status),
            )}
          />
          <span
            className={cn(
              "type-badge",
              isExceptionStatus(project.status)
                ? "type-badge-oxide"
                : "type-badge-accent",
            )}
          >
            {statusLabel}
          </span>
        </span>
      </div>

      <p
        className={cn(
          "mt-1 max-w-2xl text-sm leading-relaxed",
          focus
            ? isCompleted
              ? "text-muted-2"
              : "text-ink/80"
            : "text-muted-3",
        )}
      >
        {focus || "No current focus"}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="w-full min-w-0 sm:w-44 sm:shrink-0">
          <ProgressBar progress={progress} size="sm" />
        </div>

        <p
          className={cn(
            "text-xs tabular-nums sm:ml-auto sm:w-24 sm:text-right",
            isCompleted ? "text-muted-3" : "text-muted",
          )}
        >
          {totalTasks > 0
            ? `${completedTasks} / ${totalTasks} tasks`
            : "No tasks yet"}
        </p>

        {dueDate ? (
          <p
            className={cn(
              "text-xs tabular-nums sm:w-16 sm:text-right",
              isOverdue ? "text-oxide" : isCompleted ? "text-muted-3" : "text-muted",
            )}
          >
            <span className="sr-only">Due </span>
            {dueDate}
          </p>
        ) : (
          <p aria-hidden="true" className="hidden text-xs sm:block sm:w-16" />
        )}

        <div className="-my-1 ml-auto sm:ml-0 sm:-mr-1.5">
          <ProjectRowMenu projectId={project.id} projectName={project.name} />
        </div>
      </div>
    </article>
  );
}
