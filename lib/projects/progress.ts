export function calculateProgress(tasks: { status: string }[]): number {
  if (tasks.length === 0) {
    return 0;
  }

  const completed = tasks.filter((task) => task.status === "done").length;
  return Math.round((completed / tasks.length) * 100);
}

export function areAllTasksComplete(tasks: { status: string }[]): boolean {
  return tasks.length > 0 && tasks.every((task) => task.status === "done");
}
