import type { Contribution } from "@/lib/projects";
import { MediaFrame } from "./MediaFrame";

export function ContributionCard({ contribution }: { contribution: Contribution }) {
  return (
    <a
      className="card contribution-card"
      href={contribution.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MediaFrame
        file={contribution.image}
        name={contribution.name}
        alt={contribution.imageAlt}
        variant="card"
      />
      <div className="card-body">
        <h3>{contribution.name}</h3>
      </div>
    </a>
  );
}
