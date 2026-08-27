import { AddTaskForm } from "@/components/projects/add-task-form";
import { ProgressBar } from "@/components/projects/progress-bar";
import { TaskItem } from "@/components/projects/task-item";
import type { Task } from "@/lib/types/database";

type TaskListProps = {
  tasks: Task[];
  projectId: string;
  progress: number;
};

function sortTasksForDisplay(tasks: Task[]) {
  return [...tasks].sort((a, b) => {
    const aCompleted = a.status === "done";
    const bCompleted = b.status === "done";

    if (aCompleted !== bCompleted) {
      return aCompleted ? 1 : -1;
    }

    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });
}

export function TaskList({ tasks, projectId, progress }: TaskListProps) {
  const completedCount = tasks.filter((task) => task.status === "done").length;
  const sortedTasks = sortTasksForDisplay(tasks);

  return (
    <section className="flex flex-col">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="type-label text-muted-2">
          Tasks
        </h2>
        {tasks.length > 0 ? (
          <p className="shrink-0 text-xs tabular-nums text-muted">
            {completedCount} / {tasks.length}
          </p>
        ) : null}
      </div>

      {tasks.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          No tasks yet. Add one to start tracking progress.
        </p>
      ) : (
        <>
          <div className="mt-3">
            <ProgressBar progress={progress} />
          </div>

          <ul className="mt-4 divide-y divide-black/10 sm:mt-5">
            {sortedTasks.map((task) => (
              <TaskItem key={task.id} task={task} projectId={projectId} />
            ))}
          </ul>
        </>
      )}

      <div className="mt-4 sm:mt-5">
        <AddTaskForm projectId={projectId} />
      </div>
    </section>
  );
}
