export type ProjectStatus =
  | "idea"
  | "building"
  | "testing"
  | "paused"
  | "shipped";

export type TaskStatus = "todo" | "in_progress" | "done";

export type Project = {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  priority: string;
  start_date: string | null;
  deadline: string | null;
  current_focus: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type Task = {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: string;
  due_date: string | null;
  blocker_reason: string | null;
  created_at: string;
  updated_at: string;
};

export type ProjectLog = {
  id: string;
  project_id: string;
  title: string;
  content: string | null;
  created_at: string;
  updated_at: string;
};

export type ProjectWithTasks = Project & {
  tasks: Task[];
};

export type ProjectListTask = Pick<Task, "status"> &
  Partial<Pick<Task, "blocker_reason" | "updated_at">>;

export type ProjectListItem = Project & {
  tasks: ProjectListTask[];
};
