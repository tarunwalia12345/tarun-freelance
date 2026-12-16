import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { Footer, Header } from "@/components/site-frame";
import { DevicePreview, QuoteLink } from "@/components/portfolio-controls";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.name} concept`, description: project.blurb } : { title: "Concept project" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <>
    <Header />
    <main id="main" className="shell case-page">
      <a className="text-link" href="/#work">All showcase projects</a>
      <p className="eyebrow case-eyebrow">{project.label} · Concept project</p>
      <h1>{project.name}</h1><p className="case-lead">{project.blurb}</p>
      <DevicePreview project={project} />
      <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">Open live demo</a>
      <div className="case-details">
        <div><h2>The customer need</h2><p>{project.goal}</p><h2>Design approach</h2><p>{project.approach}</p></div>
        <aside><h2>Features in scope</h2><ul>{project.features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul></aside>
      </div>
      <div className="case-cta"><div><h2>Want a site like this?</h2><p>Use this concept as a starting point for your brief.</p></div><QuoteLink className="button button-primary" selection={{ service: "website", inspiration: project.slug }}>Plan a similar website</QuoteLink></div>
    </main>
    <Footer />
  </>;
}
