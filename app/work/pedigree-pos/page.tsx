import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/ProjectPage";
import { projectMetadata } from "@/lib/metadata";
import { getProject } from "@/lib/projects";

const project = getProject("pedigree-pos");

export const metadata: Metadata = project ? projectMetadata(project) : {};

export default function Page() {
  if (!project) notFound();
  return <ProjectPage project={project} />;
}
