import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="logo" aria-label={`${SITE.name} home`}>
          <span className="logo-mark">{SITE.name.charAt(0)}</span>
          {SITE.name}
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#ticket">Ticket #001</a>
          <a href="#how">How it works</a>
          <a href="#scoring">Scoring</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#join" className="btn btn-primary">{SITE.waitlistCta}</a>
      </div>
    </header>
  );
}
