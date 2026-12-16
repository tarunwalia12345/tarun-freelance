import type { Project } from "@/lib/portfolio";

export function ProjectScreen({ project, phone = false, priority = false }: { project: Project; phone?: boolean; priority?: boolean }) {
  return (
    <div className={`project-screen ${phone ? "screen-phone" : ""}`}>
      <img className="portfolio-screenshot" src={phone ? project.mobile : project.image} alt={project.alt}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority && !phone ? "high" : undefined} />
    </div>
  );
}

export function HeroVisual({ project }: { project: Project }) {
  return (
    <figure className="hero-figure" aria-label={`${project.name} concept, shown on desktop and mobile`}>
      <div className="hero-grid" />
      <span className="sparkle sparkle-top" aria-hidden="true">✦</span>
      <span className="sparkle sparkle-bottom" aria-hidden="true">✦</span>
      <div className="hero-browser">
        <div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span><span className="browser-address">{project.name}</span><span /></div>
        <ProjectScreen project={project} priority />
      </div>
      <div className="hero-phone"><div className="phone-camera" /><ProjectScreen project={project} phone priority /></div>
      <figcaption>{project.name} <span>·</span> Concept project</figcaption>
    </figure>
  );
}
