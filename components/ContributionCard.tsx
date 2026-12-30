import Link from "next/link";
import type { Contribution } from "@/lib/projects";
import { MediaFrame } from "./MediaFrame";

export function ContributionCard({ contribution }: { contribution: Contribution }) {
  return (
    <Link
      className="card contribution-card"
      href={contribution.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MediaFrame
        file={contribution.image}
        alt={contribution.imageAlt}
        variant="contain"
      />
      <div className="card-body">
        <h3>{contribution.name}</h3>
        <span className="sr-only"> (opens in a new tab)</span>
      </div>
    </Link>
  );
}
