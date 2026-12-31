import type { Metadata } from "next";
import { mediaExists } from "./media";
import type { Project } from "./projects";

export const siteUrl = "https://josephscv.vercel.app";
export const homeTitle = "Joseph Karuga | Web and Mobile Developer in Nairobi";
export const siteDescription =
  "I build websites and systems that help businesses sell and stay organised.";

const image = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: homeTitle,
};

export const siteOpenGraph = {
  type: "website" as const,
  url: siteUrl,
  siteName: "Joseph Karuga",
  title: homeTitle,
  description: siteDescription,
  images: [image],
};

export function projectMetadata(project: Project): Metadata {
  const title = `${project.name} | Joseph Karuga`;
  return {
    title,
    description: project.pageText,
    openGraph: {
      ...siteOpenGraph,
      title,
      description: project.pageText,
    },
    twitter: { card: "summary_large_image" },
    ...(mediaExists(project.image) ? {} : { robots: { index: false } }),
  };
}
