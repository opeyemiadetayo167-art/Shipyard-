"use server";

import { revalidatePath } from "next/cache";

import { getProjectErrorMessage } from "@/lib/projects/errors";
import { DEFAULT_PROJECT_STATUS, PROJECT_STATUS_OPTIONS } from "@/lib/projects/status";
import { createClient } from "@/lib/supabase/server";
import type {
  ProjectListItem,
  ProjectLog,
  ProjectStatus,
  ProjectWithTasks,
} from "@/lib/types/database";

export async function getProjects(): Promise<ProjectListItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*, tasks(status)")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(getProjectErrorMessage(error.message));
  }

  return (data ?? []) as ProjectListItem[];
}

export async function getProject(id: string): Promise<ProjectWithTasks | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*, tasks(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(getProjectErrorMessage(error.message));
  }

  if (!data) {
    return null;
  }

  const project = data as ProjectWithTasks;
  project.tasks = [...project.tasks].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  );

  return project;
}

type CreateProjectInput = {
  name: string;
  description?: string;
  status?: ProjectStatus;
  deadline?: string;
};

export async function createProject(
  input: CreateProjectInput,
): Promise<{ error?: string }> {
  const name = input.name.trim();

  if (!name) {
    return { error: "Project name is required." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to create a project." };
  }

  const { error } = await supabase.from("projects").insert({
    user_id: user.id,
    name,
    description: input.description?.trim() || null,
    status: input.status ?? DEFAULT_PROJECT_STATUS,
    priority: "medium",
    deadline: input.deadline || null,
  });

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function updateProjectCurrentFocus(
  projectId: string,
  currentFocus: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  const trimmedFocus = currentFocus.trim();

  const { error } = await supabase
    .from("projects")
    .update({ current_focus: trimmedFocus || null })
    .eq("id", projectId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);

  return {};
}

export async function updateProjectNotes(
  projectId: string,
  notes: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  const trimmedNotes = notes.trim();

  const { error } = await supabase
    .from("projects")
    .update({ notes: trimmedNotes || null })
    .eq("id", projectId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);

  return {};
}

export async function updateProjectStatus(
  projectId: string,
  status: ProjectStatus,
): Promise<{ error?: string }> {
  const isAllowedStatus = PROJECT_STATUS_OPTIONS.some(
    (option) => option.value === status,
  );

  if (!isAllowedStatus) {
    return { error: "Choose Planning, In Progress, or Completed." };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("projects")
    .update({ status })
    .eq("id", projectId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function createTask(
  projectId: string,
  title: string,
): Promise<{ error?: string }> {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    return { error: "Task title is required." };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("tasks").insert({
    project_id: projectId,
    title: trimmedTitle,
    status: "todo",
    priority: "medium",
  });

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function toggleTask(
  taskId: string,
  projectId: string,
  completed: boolean,
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("tasks")
    .update({ status: completed ? "done" : "todo" })
    .eq("id", taskId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function deleteTask(
  taskId: string,
  projectId: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("tasks").delete().eq("id", taskId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function updateTaskBlocker(
  taskId: string,
  projectId: string,
  blockerReason: string | null,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  const trimmedReason = blockerReason?.trim() ?? "";

  const { data: task, error: taskError } = await supabase
    .from("tasks")
    .select("id, project_id")
    .eq("id", taskId)
    .maybeSingle();

  if (taskError) {
    return { error: getProjectErrorMessage(taskError.message) };
  }

  if (!task || task.project_id !== projectId) {
    return { error: "Task not found in this project." };
  }

  if (trimmedReason.length > 500) {
    return { error: "Blocker reason must be 500 characters or fewer." };
  }

  const { error } = await supabase
    .from("tasks")
    .update({ blocker_reason: trimmedReason || null })
    .eq("id", taskId)
    .eq("project_id", projectId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}

export async function getProjectLogs(projectId: string): Promise<ProjectLog[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("project_logs")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(getProjectErrorMessage(error.message));
  }

  return (data ?? []) as ProjectLog[];
}

type CreateProjectLogInput = {
  title: string;
  content?: string;
};

export async function createProjectLog(
  projectId: string,
  input: CreateProjectLogInput,
): Promise<{ error?: string; log?: ProjectLog }> {
  const title = input.title.trim();

  if (!title) {
    return { error: "Title is required." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("project_logs")
    .insert({
      project_id: projectId,
      title,
      content: input.content?.trim() || null,
    })
    .select()
    .single();

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);

  return { log: data as ProjectLog };
}

type UpdateProjectLogInput = {
  title: string;
  content?: string;
};

export async function updateProjectLog(
  logId: string,
  projectId: string,
  input: UpdateProjectLogInput,
): Promise<{ error?: string; log?: ProjectLog }> {
  const title = input.title.trim();

  if (!title) {
    return { error: "Title is required." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("project_logs")
    .update({
      title,
      content: input.content?.trim() || null,
    })
    .eq("id", logId)
    .select()
    .single();

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);

  return { log: data as ProjectLog };
}

export async function deleteProjectLog(
  logId: string,
  projectId: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("project_logs").delete().eq("id", logId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath(`/projects/${projectId}`);

  return {};
}

export async function deleteProject(
  projectId: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("projects").delete().eq("id", projectId);

  if (error) {
    return { error: getProjectErrorMessage(error.message) };
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");

  return {};
}
