"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { categories, projects, type Project } from "@/lib/portfolio";
import { ProjectScreen } from "./project-visual";

const selectionEvent = "project-inquiry-selection";
export type InquirySelection = { service?: string; engagement?: string; inspiration?: string };

export function QuoteLink({ selection, className = "button button-outline", children }: { selection: InquirySelection; className?: string; children: React.ReactNode }) {
  const query = new URLSearchParams(selection).toString();
  return <a className={className} href={`/?${query}#inquiry`} onClick={(event) => {
    if (location.pathname !== "/" || !document.getElementById("inquiry") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent<InquirySelection>(selectionEvent, { detail: selection }));
    if (location.hash !== "#inquiry") window.history.pushState(null, "", "#inquiry");
    document.getElementById("inquiry")?.scrollIntoView();
    document.getElementById("inquiry-title")?.focus({ preventScroll: true });
  }}>{children}</a>;
}

export function useInquirySelection(apply: (selection: InquirySelection) => void) {
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    apply({ service: query.get("service") ?? undefined, engagement: query.get("engagement") ?? undefined, inspiration: query.get("inspiration") ?? undefined });
    const handleSelection = (event: Event) => apply((event as CustomEvent<InquirySelection>).detail);
    window.addEventListener(selectionEvent, handleSelection);
    return () => window.removeEventListener(selectionEvent, handleSelection);
  }, [apply]);
}

export function ProjectGallery() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const visible = projects.filter((project) => category === "All" || category === project.category);
  return <>
    <div className="filter-list" role="group" aria-label="Filter by business type">
      {categories.map((item) => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "concept" : "concepts"} shown</p>
    <div className="project-grid">
      {visible.map((project) => <article className="project-card" key={project.slug}>
        <a className={`project-image project-image-${project.color}`} href={`/work/${project.slug}`} aria-label={`View ${project.name} concept`}>
          <div className="card-browser"><div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span></div><ProjectScreen project={project} /></div>
        </a>
        <div className="project-info">
          <div className="project-meta">{project.label} <span>·</span> Concept project</div>
          <h3><a href={`/work/${project.slug}`}>{project.name}<ArrowUpRight size={19} aria-hidden="true" /></a></h3>
          <p>{project.blurb}</p>
          <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">Open live demo</a>
        </div>
      </article>)}
    </div>
  </>;
}

export function DevicePreview({ project }: { project: Project }) {
  const [phone, setPhone] = useState(false);
  return <>
    <div className="filter-list device-filters" role="group" aria-label="Choose preview device">
      <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}><Monitor size={17} aria-hidden="true" /> Desktop</button>
      <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}><Smartphone size={17} aria-hidden="true" /> Mobile</button>
    </div>
    <figure className={`case-preview project-image-${project.color}`} aria-label={`${phone ? "Mobile" : "Desktop"} concept mockup. ${project.alt}`}>
      <div className={phone ? "case-phone" : "case-browser"}>
        {phone ? <div className="phone-camera" /> : <div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span><span className="browser-address">{project.name}</span><span /></div>}
        <ProjectScreen project={project} phone={phone} priority />
      </div>
    </figure>
  </>;
}
