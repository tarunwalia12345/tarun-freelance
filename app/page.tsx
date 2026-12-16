import { ArrowUpRight, Check, Code2, Globe2, LayoutTemplate, Link2, RefreshCw, Settings2, Smartphone, Target, UserRound } from "lucide-react";
import { faqs, packages, projects, services, steps } from "@/lib/portfolio";
import { MarketplaceLinks, Footer, Header } from "@/components/site-frame";
import { HeroVisual } from "@/components/project-visual";
import { ProjectGallery, QuoteLink } from "@/components/portfolio-controls";
import { InquiryForm } from "@/components/inquiry-form";

const icons = { layout: LayoutTemplate, refresh: RefreshCw, target: Target, settings: Settings2, code: Code2, link: Link2 };
const experience = [
  { company: "Techmojo Solutions", role: "Member of Technical Staff", time: "Jul 2023 – Present", description: "Build React operations dashboards and Java/Spring Boot services for a wallet and payments platform. I’ve worked on secure integrations, automated testing, and production reliability." },
  { company: "Landis+Gyr", role: "Software Engineer", time: "Aug 2022 – Jun 2023", description: "Built Java APIs and a frontend screen for a meter data platform, and improved database queries for slower workflows." },
  { company: "Samsung SDS", role: "Software Developer Intern", time: "Feb 2022 – Jun 2022", description: "Built React interfaces for internal web apps and integrated them with Spring Boot APIs and authentication flows." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Independent website developer</p>
            <h1 id="hero-title">Websites that work for <em>local businesses.</em></h1>
            <p className="hero-subtitle">I’m Tarun Walia. I build and redesign websites that make it easy for customers to find you, understand what you offer, and get in touch.</p>
            <div className="actions"><a href="#inquiry" className="button button-primary">Start a project</a><a href="#work" className="button button-outline">Explore my work</a></div>
          </div>
          <HeroVisual project={projects[0]} />
        </section>

        <div className="value-bar">
          <div className="shell value-inner"><span><Smartphone aria-hidden="true" /> Mobile-first design</span><span><UserRound aria-hidden="true" /> Work directly with Tarun</span><span><Globe2 aria-hidden="true" /> Launch and handover</span></div>
        </div>

        <section className="shell section" id="work" aria-labelledby="work-title">
          <div className="section-intro work-intro"><div><p className="eyebrow">Selected work</p><h2 id="work-title">What your website could do.</h2></div><p>Explore independent design concepts for the kinds of businesses I build for.</p></div>
          <ProjectGallery />
        </section>

        <section className="section section-band" id="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="section-intro"><div><p className="eyebrow">Services</p><h2 id="services-title">A site built around your business.</h2></div></div>
            <div className="service-grid">
              {services.map((service) => { const Icon = icons[service.icon]; return <article className="service-card" key={service.id}>
                <span className="service-icon"><Icon size={22} aria-hidden="true" /></span><h3>{service.title}</h3><p>{service.description}</p>
                <span className="service-detail">{service.detail}</span><QuoteLink className="text-link" selection={{ service: service.id }}>Request a quote<span className="sr-only"> for {service.title.toLowerCase()}</span></QuoteLink>
              </article>; })}
            </div>
          </div>
        </section>

        <section className="shell section process-layout" id="process" aria-labelledby="process-title">
          <div><p className="eyebrow">The process</p><h2 id="process-title">From first conversation to launch.</h2><p className="section-copy">You’ll see the site before it goes live and know how to manage it after handover.</p><a className="button button-outline" href="#inquiry">Tell me about your project</a></div>
          <ol className="process-list">{steps.map((step) => <li key={step.title}><span aria-hidden="true">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
        </section>

        <section className="section section-band" id="pricing" aria-labelledby="pricing-title">
          <div className="shell">
            <div className="section-intro"><div><p className="eyebrow">Pricing</p><h2 id="pricing-title">Choose a starting point.</h2></div><p>One-time builds and optional ongoing maintenance. I confirm the scope and quote before work starts.</p></div>
            <div className="pricing-grid">{packages.map((item) => <article className={`price-card ${item.id === "business" ? "price-feature" : ""}`} key={item.id}>
              <h3>{item.name}</h3><p className="price-prefix">{item.prefix}</p><p className={`price ${item.id === "premium" ? "price-custom" : ""}`}>{item.price}</p><p>{item.introduction}</p>
              <ul>{item.inclusions.map((inclusion) => <li key={inclusion}><Check size={16} aria-hidden="true" />{inclusion}</li>)}</ul>
              <QuoteLink className={`button ${item.id === "business" ? "button-primary" : "button-outline"}`} selection={{ service: item.service, engagement: item.id }}>Choose {item.name}</QuoteLink>
            </article>)}</div>
            <p className="pricing-note">Starting estimates in USD. Domain, hosting, paid integrations, and maintenance may cost extra.</p>
          </div>
        </section>

        <section className="shell section about-layout" id="about" aria-labelledby="about-title">
          <div className="about-card"><div className="about-mark" aria-hidden="true">TW<span>.</span></div><div><strong>Tarun Walia</strong><p>Software engineer · Independent web developer</p></div></div>
          <div>
            <p className="eyebrow">About</p><h2 id="about-title">Hi, I’m Tarun.</h2>
            <p>I’m a software engineer with 4+ years of experience building web applications, APIs, and integrations. I use AI-assisted tools to prototype and build efficiently, then I review and test the work myself.</p>
            <p>If your business needs a straightforward website, I can keep the build simple. If you need a booking flow or custom integration, I can help you scope that too.</p>
            <h3 className="experience-heading">Software engineering experience</h3>
            <div className="experience-list">
              {experience.map((item) => <details key={item.company}><summary><span><strong>{item.company}</strong><span>{item.role}</span></span><span className="experience-date">{item.time}</span></summary><p>{item.description}</p></details>)}
            </div>
          </div>
        </section>

        <section className="section section-band" id="faq" aria-labelledby="faq-title">
          <div className="shell faq-layout"><div><p className="eyebrow">FAQ</p><h2 id="faq-title">Before we start.</h2></div>
            <div className="faq-list">{faqs.map(([question, answer]) => <details key={question} name="freelance-faq"><summary>{question}</summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="shell section inquiry-section" id="inquiry" aria-labelledby="inquiry-title">
          <div className="inquiry-copy">
            <p className="eyebrow">Project inquiry</p><h2 id="inquiry-title" tabIndex={-1}>Let’s talk about your website.</h2>
            <p>Tell me about your business, what you need, and your rough budget. I’ll use that to understand the scope of your project.</p>
            <a className="text-link" href="#pricing">Compare engagement options <ArrowUpRight size={16} aria-hidden="true" /></a>
            <div className="footer-links"><MarketplaceLinks /></div>
          </div>
          <InquiryForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
