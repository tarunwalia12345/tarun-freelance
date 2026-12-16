import { MobileNav } from "./mobile-nav";

const nav = [["Work", "work"], ["Services", "services"], ["Process", "process"], ["Pricing", "pricing"], ["About", "about"]] as const;

export function Brand() {
  return <a className="brand" href="/" aria-label="Tarun Walia home"><span className="brand-mark" aria-hidden="true">TW</span><span>Tarun Walia</span></a>;
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} href={`/#${id}`}>{label}</a>)}
        </nav>
        <a className="button button-small header-cta" href="/#inquiry">Start a project</a>
        <MobileNav items={nav} />
      </div>
    </header>
  );
}

export function MarketplaceLinks() {
  return <>
    <a href="https://www.fiverr.com/s/gvN8Kqa" target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a>
    <a href="https://contra.com/tarun_walia_kdcudv0s/work?r=tarun_walia_kdcudv0s" target="_blank" rel="noopener noreferrer">View my work on Contra</a>
  </>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div><Brand /><p>Independent web development for local businesses.</p></div>
        <div className="footer-links"><a href="/#inquiry">Contact</a><MarketplaceLinks /><a href="/privacy">Privacy</a></div>
      </div>
      <div className="shell footer-bottom">© 2026 Tarun Walia</div>
    </footer>
  );
}
