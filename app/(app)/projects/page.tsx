import { ProjectsPageClient } from "@/components/projects/projects-page-client";

import { getProjects } from "@/lib/projects/actions";



type ProjectsPageProps = {

  searchParams: Promise<{ deleted?: string }>;

};



export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {

  const { deleted } = await searchParams;

  const projects = await getProjects();



  return (

    <ProjectsPageClient

      projects={projects}

      showDeletedMessage={deleted === "1"}

    />

  );

}

