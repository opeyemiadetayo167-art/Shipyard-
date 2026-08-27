import Link from "next/link";



import { CurrentFocusControl } from "@/components/projects/current-focus-control";

import { DeleteProjectControl } from "@/components/projects/delete-project-control";

import { DevelopmentLog } from "@/components/projects/development-log";

import { ProjectNotes } from "@/components/projects/project-notes";

import { ProjectStatusControl } from "@/components/projects/project-status-control";

import { TaskList } from "@/components/projects/task-list";

import { formatDate } from "@/lib/projects/format";

import { calculateProgress } from "@/lib/projects/progress";

import type { ProjectLog, ProjectWithTasks } from "@/lib/types/database";



type ProjectDetailProps = {

  project: ProjectWithTasks;

  logs: ProjectLog[];

};



export function ProjectDetail({ project, logs }: ProjectDetailProps) {

  const progress = calculateProgress(project.tasks);

  const isCompleted = project.status === "shipped";



  return (

    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">

      <div>

        <Link

          href="/projects"

          className="text-sm text-muted transition-colors hover:text-ink"

        >

          Back to projects

        </Link>

      </div>



      <div className="flex flex-col">

        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">

          <div className="min-w-0 flex-1">

            <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] text-ink sm:text-[2rem]">

              {project.name}

            </h1>



            <div className="mt-2">

              <ProjectStatusControl

                key={project.id}

                projectId={project.id}

                currentStatus={project.status}

                variant="inline"

              />

            </div>



            {project.description ? (

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">

                {project.description}

              </p>

            ) : null}



            {project.deadline ? (

              <p
                className={
                  !isCompleted && new Date(project.deadline) < new Date()
                    ? "mt-2 text-xs tabular-nums text-oxide"
                    : "mt-2 text-xs tabular-nums text-muted"
                }
              >

                <span className="sr-only">Deadline: </span>

                Due {formatDate(project.deadline)}

              </p>

            ) : null}



            {isCompleted ? (

              <p className="mt-2 text-sm text-muted">Marked as completed.</p>

            ) : null}

          </div>

        </header>



        <section className="mt-6 border-t border-black/10 pt-6 sm:mt-8 sm:pt-8">

          <CurrentFocusControl

            key={`${project.id}-focus`}

            projectId={project.id}

            initialFocus={project.current_focus}

          />

        </section>

      </div>



      <section className="mt-6 border-t border-black/10 pt-6 sm:mt-8 sm:pt-8">

        <TaskList

          tasks={project.tasks}

          projectId={project.id}

          progress={progress}

        />

      </section>



      <section className="mt-6 border-t border-black/10 pt-6 sm:mt-8 sm:pt-8">

        <ProjectNotes

          key={`${project.id}-notes`}

          projectId={project.id}

          initialNotes={project.notes}

        />

      </section>



      <section className="mt-6 border-t border-black/10 pt-6 sm:mt-8 sm:pt-8">

        <DevelopmentLog

          key={`${project.id}-logs`}

          projectId={project.id}

          initialLogs={logs}

        />

      </section>



      <section className="mt-10 border-t border-black/10 pt-8 sm:mt-12 sm:pt-10">

        <h2 className="type-label text-muted-3">

          Delete project

        </h2>

        <p className="mt-2 text-sm text-muted-2">

          This action cannot be undone.

        </p>

        <div className="mt-4">

          <DeleteProjectControl projectId={project.id} projectName={project.name} />

        </div>

      </section>

    </div>

  );

}

