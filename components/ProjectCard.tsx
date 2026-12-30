import Link from "next/link";
import type { Project } from "@/lib/projects";
import { MediaFrame } from "./MediaFrame";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Link
      className={featured ? "card project-card featured" : "card project-card"}
      href={`/work/${project.slug}`}
    >
      <MediaFrame
        file={project.image}
        name={project.name}
        alt={project.imageAlt}
        variant={project.phoneFrame ? "phone" : "card"}
        priority={featured}
      />
      <div className="card-body">
        <h3>{project.name}</h3>
        <p>{project.cardText}</p>
      </div>
    </Link>
  );
}
