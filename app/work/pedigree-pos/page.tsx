import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/ProjectPage";
import { getProject } from "@/lib/projects";

const project = getProject("pedigree-pos");

export const metadata: Metadata = project
  ? { title: `${project.name} — Joseph Karuga`, description: project.pageText }
  : {};

export default function Page() {
  if (!project) notFound();
  return <ProjectPage project={project} />;
}
