import { getProjectErrorMessage } from "@/lib/projects/errors";
import { createClient } from "@/lib/supabase/server";
import type { ProjectListItem, ProjectLog, Task } from "@/lib/types/database";

export type DashboardTask = Pick<Task, "id" | "title" | "project_id"> & {
  project_name: string;
};

export type DashboardLog = ProjectLog & {
  project_name: string;
};

export type DashboardData = {
  projects: ProjectListItem[];
  focusProjects: ProjectListItem[];
  attentionTasks: DashboardTask[];
  recentLogs: DashboardLog[];
};

function getRelatedProjectName(relation: unknown): string {
  if (!relation || typeof relation !== "object") {
    return "Project";
  }

  if (Array.isArray(relation)) {
    const first = relation[0];
    return first && typeof first === "object" && "name" in first
      ? String(first.name)
      : "Project";
  }

  return "name" in relation ? String(relation.name) : "Project";
}

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = await createClient();

  const { data: projects, error: projectsError } = await supabase
    .from("projects")
    .select("*, tasks(status, blocker_reason, updated_at)")
    .order("updated_at", { ascending: false });

  if (projectsError) {
    throw new Error(getProjectErrorMessage(projectsError.message));
  }

  const projectList = (projects ?? []) as ProjectListItem[];

  const focusProjects = projectList.filter((project) =>
    project.current_focus?.trim(),
  );

  const { data: tasks, error: tasksError } = await supabase
    .from("tasks")
    .select("id, title, project_id, projects(name)")
    .neq("status", "done")
    .order("created_at", { ascending: false })
    .limit(5);

  if (tasksError) {
    throw new Error(getProjectErrorMessage(tasksError.message));
  }

  const attentionTasks: DashboardTask[] = (tasks ?? []).map((task) => ({
    id: task.id,
    title: task.title,
    project_id: task.project_id,
    project_name: getRelatedProjectName(task.projects),
  }));

  const { data: logs, error: logsError } = await supabase
    .from("project_logs")
    .select("*, projects(name)")
    .order("created_at", { ascending: false })
    .limit(5);

  if (logsError) {
    throw new Error(getProjectErrorMessage(logsError.message));
  }

  const recentLogs: DashboardLog[] = (logs ?? []).map((log) => {
    const { projects: projectRelation, ...rest } = log;
    return {
      ...(rest as ProjectLog),
      project_name: getRelatedProjectName(projectRelation),
    };
  });

  return {
    projects: projectList,
    focusProjects,
    attentionTasks,
    recentLogs,
  };
}
