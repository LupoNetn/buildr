import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="logo" aria-label={`${SITE.name} home`}>
          <span className="logo-mark">{SITE.name.charAt(0)}</span>
          {SITE.name}
          <sup>®</sup>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#ticket">01 / Ticket</a>
          <a href="#how">02 / How</a>
          <a href="#scoring">04 / Scoring</a>
          <a href="#faq">05 / FAQ</a>
        </nav>
        <a href="#join" className="nav-cta">{SITE.waitlistCta} →</a>
      </div>
    </header>
  );
}
