import Link from "next/link";

import { ProjectRow } from "@/components/projects/project-row";
import type { ProjectListItem } from "@/lib/types/database";

type ActiveProjectsSectionProps = {
  projects: ProjectListItem[];
};

export function ActiveProjectsSection({ projects }: ActiveProjectsSectionProps) {
  const activeProjects = projects
    .filter((project) => project.status !== "shipped")
    .slice(0, 4);

  if (projects.length === 0) {
    return (
      <section>
        <h2 className="type-label text-muted-2">
          Projects
        </h2>
        <div className="mt-6 border-t border-black/10 pt-6">
          <p className="font-medium text-ink">No projects yet.</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Start your first project and give the work a place to move.
          </p>
          <Link
            href="/projects"
            className="mt-4 inline-flex text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Create project &rarr;
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="type-label text-muted-2">
          Projects
        </h2>
        <Link
          href="/projects"
          className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          View all &rarr;
        </Link>
      </div>

      {activeProjects.length === 0 ? (
        <div className="mt-6 border-t border-black/10 pt-6">
          <p className="text-sm text-muted">
            No active projects right now.{" "}
            <Link
              href="/projects"
              className="font-medium text-accent hover:text-accent-hover"
            >
              View all projects
            </Link>
          </p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-black/10">
          {activeProjects.map((project) => (
            <li key={project.id} className="min-w-0">
              <ProjectRow project={project} variant="dashboard" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
