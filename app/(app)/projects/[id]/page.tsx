import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/projects/project-detail";
import { getProject, getProjectLogs } from "@/lib/projects/actions";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  const logs = await getProjectLogs(id);

  return <ProjectDetail project={project} logs={logs} />;
}
