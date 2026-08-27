"use client";

import { useMemo, useState } from "react";

import { CreateProjectForm } from "@/components/projects/create-project-form";
import { ProjectRow } from "@/components/projects/project-row";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import {
  filterProjects,
  getFilteredEmptyMessage,
  PROJECT_FILTER_OPTIONS,
  PROJECT_SORT_OPTIONS,
  sortProjects,
  type ProjectFilter,
  type ProjectSort,
} from "@/lib/projects/list-utils";
import type { ProjectListItem } from "@/lib/types/database";

type ProjectsPageClientProps = {
  projects: ProjectListItem[];
  showDeletedMessage?: boolean;
};

function NewProjectButton({
  onClick,
  className = "",
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <Button type="button" onClick={onClick} className={className}>
      <span aria-hidden="true" className="mr-1.5 text-base leading-none">
        +
      </span>
      New project
    </Button>
  );
}

function getProjectCountLabel(count: number) {
  return count === 1 ? "1 project" : `${count} projects`;
}

export function ProjectsPageClient({
  projects,
  showDeletedMessage = false,
}: ProjectsPageClientProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [sort, setSort] = useState<ProjectSort>("updated");

  const visibleProjects = useMemo(() => {
    const filtered = filterProjects(projects, filter);
    return sortProjects(filtered, sort);
  }, [projects, filter, sort]);

  const hasProjects = projects.length > 0;
  const hasVisibleProjects = visibleProjects.length > 0;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] text-ink sm:text-[2rem]">
            Projects
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Everything you&apos;re building, in one place.
          </p>
        </div>
        {!showCreateForm ? (
          <div className="hidden shrink-0 self-start md:block">
            <NewProjectButton onClick={() => setShowCreateForm(true)} />
          </div>
        ) : null}
      </header>

      {showDeletedMessage ? (
        <p
          className="rounded border border-accent/20 bg-accent-muted px-3 py-2 text-sm text-navy"
          role="status"
        >
          Project deleted.
        </p>
      ) : null}

      {showCreateForm ? (
        <CreateProjectForm onCancel={() => setShowCreateForm(false)} />
      ) : null}

      {hasProjects ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="grid grid-cols-2 gap-3 md:flex md:items-center md:gap-5">
              <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-2">
                <label
                  htmlFor="project-filter"
                  className="type-label text-muted-2"
                >
                  Filter
                </label>
                <Select
                  id="project-filter"
                  uiSize="sm"
                  value={filter}
                  onChange={(event) =>
                    setFilter(event.target.value as ProjectFilter)
                  }
                  className="min-w-0 md:w-auto"
                >
                  {PROJECT_FILTER_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-2">
                <label
                  htmlFor="project-sort"
                  className="type-label text-muted-2"
                >
                  Sort
                </label>
                <Select
                  id="project-sort"
                  uiSize="sm"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as ProjectSort)}
                  className="min-w-0 md:w-auto"
                >
                  {PROJECT_SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <p className="type-label text-muted-3">
              {getProjectCountLabel(visibleProjects.length)}
            </p>
          </div>

          {!showCreateForm ? (
            <div className="md:hidden">
              <NewProjectButton
                className="w-full"
                onClick={() => setShowCreateForm(true)}
              />
            </div>
          ) : null}
        </div>
      ) : null}

      {!hasProjects && !showCreateForm ? (
        <div className="border-t border-black/10 pt-6">
          <p className="font-medium text-ink">No projects yet.</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Give the work a place to move.
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Create your first project to start tracking focus, progress, and
            everything you&apos;ve learned.
          </p>
          <NewProjectButton
            className="mt-4"
            onClick={() => setShowCreateForm(true)}
          />
        </div>
      ) : null}

      {hasProjects && !hasVisibleProjects ? (
        <div className="border-t border-black/10 pt-6">
          <p className="font-medium text-ink">Nothing here yet.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {getFilteredEmptyMessage(filter)}
          </p>
          <p className="mt-1 text-sm text-muted">Try another filter.</p>
          {filter !== "all" ? (
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-4 text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View all projects
            </button>
          ) : null}
        </div>
      ) : null}

      {hasVisibleProjects ? (
        <ul className="divide-y divide-black/10">
          {visibleProjects.map((project) => (
            <li key={project.id} className="min-w-0">
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
