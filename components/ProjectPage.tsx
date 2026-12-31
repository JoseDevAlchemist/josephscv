import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MediaFrame } from "@/components/MediaFrame";
import { mediaExists, mediaUrl } from "@/lib/media";
import { getNextProject, type Project } from "@/lib/projects";

export function ProjectPage({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  const recording =
    project.recording && mediaExists(project.recording)
      ? project.recording
      : null;

  return (
    <>
      <Header />
      <main>
        <section className="section project-intro">
          <div className="container">
            <h1>{project.name}</h1>
            <p>{project.pageText}</p>
            {project.liveUrl && (
              <div className="button-row">
                <a
                  className="button button-primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit the live site
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            )}
          </div>
        </section>

        {(recording || mediaExists(project.image)) && (
          <section className="section project-media">
            <div className="container">
              {recording ? (
                <div
                  className={
                    project.phoneFrame
                      ? "frame frame-phone project-recording"
                      : "frame frame-full project-recording"
                  }
                >
                  <video
                    src={mediaUrl(recording)}
                    poster={
                      mediaExists(project.image)
                        ? mediaUrl(project.image)
                        : undefined
                    }
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
              ) : (
                <MediaFrame
                  file={project.image}
                  alt={project.imageAlt}
                  variant={project.phoneFrame ? "phone" : "full"}
                  priority
                />
              )}
            </div>
          </section>
        )}

        {project.contact && (
          <section className="section">
            <div className="container">
              <h2>Contact {project.contact.clientName}</h2>
              <p className="contact-details">
                {project.contact.lines.map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </section>
        )}

        {next && (
          <section className="section next-project">
            <div className="container">
              <h2>
                <Link href={`/work/${next.slug}`}>
                  <span className="sr-only">Next project: </span>
                  {next.name}
                </Link>
              </h2>
            </div>
          </section>
        )}

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
