import Link from "next/link";

import { ProgressBar } from "@/components/projects/progress-bar";
import { calculateProgress } from "@/lib/projects/progress";
import type { ProjectListItem } from "@/lib/types/database";

const MAX_FOCUS_PROJECTS = 6;

type WorkInMotionSectionProps = {
  projects: ProjectListItem[];
};

function getTaskSummary(project: ProjectListItem) {
  const totalTasks = project.tasks.length;

  if (totalTasks === 0) {
    return null;
  }

  const completedTasks = project.tasks.filter((task) => task.status === "done").length;
  const progress = calculateProgress(project.tasks);

  return `${progress}% · ${completedTasks} / ${totalTasks} tasks`;
}

export function WorkInMotionSection({ projects }: WorkInMotionSectionProps) {
  const movingProjects = projects.slice(0, MAX_FOCUS_PROJECTS);
  const hasMore = projects.length > MAX_FOCUS_PROJECTS;

  if (movingProjects.length === 0) {
    return (
      <section className="surface-raised px-5 py-5 sm:px-8 sm:py-10">
        <p className="type-label text-muted-2">
          Work in motion
        </p>
        <p className="mt-4 text-lg font-bold tracking-[-0.02em] text-ink sm:mt-6">
          Nothing is moving yet.
        </p>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted sm:mt-2">
          Set a focus on a project to bring it here.
        </p>
        <Link
          href="/projects"
          className="mt-4 inline-flex text-sm font-medium text-accent transition-colors hover:text-accent-hover sm:mt-5"
        >
          Go to projects &rarr;
        </Link>
      </section>
    );
  }

  const [featured, ...rest] = movingProjects;
  const featuredFocus = featured.current_focus!.trim();
  const featuredSummary = getTaskSummary(featured);
  const featuredProgress = calculateProgress(featured.tasks);

  return (
    <section className="surface-raised px-5 py-5 sm:px-8 sm:py-10">
      <p className="type-label text-muted-2">
        Work in motion
      </p>

      <Link
        href={`/projects/${featured.id}`}
        className="group mt-5 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:mt-7"
      >
        <p className="text-sm font-medium text-muted transition-colors group-hover:text-ink">
          {featured.name}
        </p>
        <p className="mt-1.5 max-w-2xl text-xl font-bold leading-snug tracking-[-0.02em] text-ink sm:mt-2 sm:text-2xl">
          {featuredFocus}
        </p>
        {featured.tasks.length > 0 ? (
          <div className="mt-4 max-w-md sm:mt-5">
            <ProgressBar progress={featuredProgress} size="sm" />
          </div>
        ) : null}
        {featuredSummary ? (
          <p className="mt-2.5 type-label text-muted-3">
            {featuredSummary}
          </p>
        ) : null}
      </Link>

      {rest.length > 0 ? (
        <ul className="mt-6 divide-y divide-black/10 border-t border-black/10 sm:mt-8">
          {rest.map((project) => {
            const focus = project.current_focus!.trim();
            const taskSummary = getTaskSummary(project);

            return (
              <li key={project.id} className="py-3.5 sm:py-4">
                <Link
                  href={`/projects/${project.id}`}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-muted transition-colors group-hover:text-ink">
                      {project.name}
                    </span>
                    <span className="mt-0.5 block max-w-xl text-base font-bold leading-snug tracking-[-0.02em] text-ink">
                      {focus}
                    </span>
                  </span>
                  {taskSummary ? (
                    <span className="type-label shrink-0 text-muted-3">
                      {taskSummary}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}

      {hasMore ? (
        <Link
          href="/projects"
          className="mt-4 inline-flex text-sm text-muted-2 transition-colors hover:text-ink sm:mt-6"
        >
          View all projects &rarr;
        </Link>
      ) : null}
    </section>
  );
}
