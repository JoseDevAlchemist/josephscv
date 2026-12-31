import type { MetadataRoute } from "next";
import { mediaExists } from "@/lib/media";
import { siteUrl } from "@/lib/metadata";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...projects
      .filter((project) => project.hasProjectPage && mediaExists(project.image))
      .map((project) => ({ url: `${siteUrl}/work/${project.slug}` })),
  ];
}
