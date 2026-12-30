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
  const external = Boolean(project.liveUrl);
  const href = project.liveUrl ?? `/work/${project.slug}`;

  return (
    <Link
      className={featured ? "card project-card featured" : "card project-card"}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <MediaFrame
        file={project.image}
        alt={project.imageAlt}
        variant={project.phoneFrame ? "phone" : "card"}
        priority={featured}
      />
      <div className="card-body">
        <h3>{project.name}</h3>
        <p>{project.cardText}</p>
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </div>
    </Link>
  );
}
