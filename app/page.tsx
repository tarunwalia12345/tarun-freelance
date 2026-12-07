import Image from "next/image";
import Inquiry from "./inquiry";

const projects = [
  {name:"Ledgerwise Accounting", niche:"Accounting", url:"https://ledgerwise-accounting.vercel.app/", image:"ledger", line:"Taxes and books, handled.", description:"A consultation-first site that helps small businesses explore accounting services and compare plans."},
  {name:"Northline Plumbing & Heating", niche:"Home services", url:"https://northline-plumbing-three.vercel.app/", image:"north", line:"Help when it matters.", description:"A trades website built around urgent calls, service-area checks, and quote requests."},
  {name:"Harbor & Pine Realty", niche:"Real estate", url:"https://harbor-pine-realty-public.vercel.app/", image:"harbor", line:"Find your place in Austin.", description:"An agent website with clear paths to request a home valuation or arrange a showing."},
  {name:"Studio Terra Interiors", niche:"Interior design", url:"https://studio-terra-interiors.vercel.app/", image:"terra", line:"Homes that feel like you.", description:"An editorial project gallery that gives prospective clients a clear path to book a consultation."},
];

export default function Home() {
  const configured = Boolean(process.env.INQUIRY_API_URL && process.env.INQUIRY_API_TOKEN);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap bar"><a className="brand" href="#home"><span>TW</span> Tarun Walia</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a></nav><a className="button outline" href="#contact">Start a project</a></div></header>
    <main id="main">
      <section className="hero" id="home"><div className="wrap hero-grid"><div><p className="eyebrow">Independent web developer</p><h1>Websites that turn interest into <em>enquiries.</em></h1><p className="intro">I’m Tarun. I build fast, thoughtful websites that help independent businesses show their work and give customers a clear next step.</p><div className="actions"><a className="button" href="#work">See my work</a><a className="button outline" href="#contact">Tell me about your project</a></div></div>
      <a className="hero-art" href="#work" aria-label="Explore the portfolio"><Image src="/work/harbor.jpg" alt="Modern home with a landscaped front entrance" fill priority sizes="(max-width: 760px) 90vw, 42vw"/><span>Featured work<br/><strong>Harbor &amp; Pine Realty</strong></span></a></div></section>
      <section className="wrap section" id="work"><div className="section-title"><div><p className="eyebrow">Portfolio</p><h2>Selected work</h2></div><p>Four live concept sites shaped around what each business needs customers to do.</p></div>
        <div className="projects">{projects.map(project=><article className="project" key={project.name}>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className={`project-art ${project.image}`} aria-label={`Open ${project.name} demo (new tab)`}><Image src={`/work/${project.image}.jpg`} alt="" fill sizes="(max-width: 760px) 90vw, 45vw"/><span>{project.line}</span></a>
          <div className="project-copy"><p className="eyebrow">{project.niche} · Concept project</p><h3>{project.name}</h3><p>{project.description}</p><a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View live demo of ${project.name} (new tab)`}>View live demo</a></div>
        </article>)}</div>
      </section>
      <section className="band" id="services"><div className="wrap section"><p className="eyebrow">Services</p><h2>What I can build for you</h2><div className="services">{[
        ["Business websites","Build a clear online presence with service pages, a mobile-friendly layout, and a direct path to contact or book."],
        ["Redesigns & landing pages","Refresh an existing site or launch a focused page around a campaign, service, or offer."],
        ["Forms & integrations","Connect enquiries, booking tools, and third-party APIs so your website fits your workflow."],
      ].map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="process"><h3>How we’ll work</h3><ol><li>Define goals and scope</li><li>Build and review together</li><li>Launch and hand over</li></ol></div></div></section>
      <section className="wrap section about" id="about"><div><p className="eyebrow">About</p><h2>Hi, I’m Tarun.</h2></div><p>I’m a software engineer with 4+ years of experience building web applications, APIs, and integrations. I work directly with business owners, from deciding what the website needs to do through making sure it’s ready to launch.</p></section>
      <section className="band" id="contact"><div className="wrap section contact"><div><p className="eyebrow">Project enquiries</p><h2>Tell me what you’re building.</h2><p>Share your goal, budget, and timeline. Project pricing is quoted after we agree on scope.</p><p className="privacy">If enabled, the form stores your contact and project details so Tarun can review and respond. Please omit sensitive information.</p></div><Inquiry configured={configured}/></div></section>
    </main>
    <footer className="wrap"><span>Tarun Walia · Freelance Web Development</span><a href="#home">Back to top</a></footer>
  </>;
}
