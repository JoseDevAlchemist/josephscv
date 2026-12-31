import Image from "next/image";
import { CardScroll } from "@/components/CardScroll";
import { ContactSection } from "@/components/ContactSection";
import { ContributionCard } from "@/components/ContributionCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { mediaDimensions, mediaExists, mediaUrl } from "@/lib/media";
import {
  aboutText,
  contributions,
  projects,
  skills,
} from "@/lib/projects";

export default function Home() {
  const visibleProjects = projects.filter((project) =>
    mediaExists(project.image),
  );
  const [first, ...rest] = visibleProjects;
  const hasPortrait = mediaExists("joseph.jpg");
  const portraitSize = hasPortrait ? mediaDimensions("joseph.jpg") : null;

  return (
    <>
      <Header onHome />
      <main>
        <Hero hasMedia={mediaExists("hero-keyboard.mp4") && mediaExists("hero-poster.jpg")} />

        <section className="section" id="work">
          <div className="container">
            <h2>Work</h2>
            <div className="work-grid">
              <CardScroll>
                <ProjectCard project={first} featured />
              </CardScroll>
              <div className="card-grid">
                {rest.map((project) => (
                  <CardScroll key={project.slug}>
                    <ProjectCard project={project} />
                  </CardScroll>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contributions">
          <div className="container">
            <h2>Projects I&apos;ve contributed to</h2>
            <div className="card-grid">
              {contributions.map((contribution) => (
                <CardScroll key={contribution.url}>
                  <ContributionCard contribution={contribution} />
                </CardScroll>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <h2>About</h2>
            <div
              className={
                hasPortrait && portraitSize ? "about-body" : "about-body about-full"
              }
            >
              <p className="about-text">{aboutText}</p>
              {hasPortrait && portraitSize && (
                <Image
                  className="about-photo"
                  src={mediaUrl("joseph.jpg")}
                  alt="Joseph Karuga"
                  width={portraitSize.width}
                  height={portraitSize.height}
                />
              )}
            </div>
            <h3 className="skills-heading">Skills</h3>
            <ul className="skills-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <ContactSection id="contact" />
      </main>
      <Footer />
    </>
  );
}
