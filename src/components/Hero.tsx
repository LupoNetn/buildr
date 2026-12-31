import { SITE } from "@/lib/site";
import WaitlistForm from "./WaitlistForm";

function TicketCard() {
  return (
    <article className="ticket" aria-label="Preview of Ticket PAY-4821">
      <div className="ticket-main">
        <div className="ticket-top">
          <span className="ticket-id">
            TICKET <span>PAY-4821</span>
          </span>
          <span className="stamp">Priority: High</span>
        </div>
        <h2>Some customers are being credited twice</h2>
        <dl className="ticket-fields">
          <div>
            <dt>Reporter</dt>
            <dd>Support</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>Go · Postgres</dd>
          </div>
          <div>
            <dt>Frequency</dt>
            <dd>~1 in 40</dd>
          </div>
        </dl>
        <p>
          Since Tuesday, support has received 14 complaints from customers whose wallets were
          credited twice for a single bank transfer. Finance confirmed the duplicates in the
          ledger. It doesn&apos;t happen for every transfer.
        </p>
        <p>
          The payment provider says their webhooks are &ldquo;at-least-once&rdquo; and may be
          retried if we don&apos;t respond quickly.
        </p>
        <h3>Acceptance criteria</h3>
        <ul className="ac">
          <li>
            <span className="box" aria-hidden="true" />
            A single transfer can never credit a wallet more than once, no matter how many times
            the webhook arrives.
          </li>
          <li>
            <span className="box" aria-hidden="true" />
            Legitimate transfers still credit normally — including two separate transfers of the
            same amount from the same customer.
          </li>
          <li>
            <span className="box" aria-hidden="true" />
            Existing tests pass. Add a test that proves your fix.
          </li>
        </ul>
        <p className="ticket-note">
          Note from the last engineer: &ldquo;The webhook handler is in{" "}
          <code>internal/webhooks</code>, the ledger in <code>internal/ledger</code>. Please
          don&apos;t rewrite the whole service — minimal fix.&rdquo;
        </p>
      </div>
      <div className="ticket-stub" aria-hidden="true">
        <div className="barcode" />
        <p className="stub-text">
          Admit one engineer
          <br />
          <span>Cohort 01 — 15–20 seats</span>
        </p>
      </div>
    </article>
  );
}

export default function Hero() {
  const ticker = [
    "Real codebase",
    "Real ticket",
    "No puzzles",
    "Fix it like it's production",
    "Ticket #001 open soon",
  ];
  return (
    <>
      <div className="hero" id="top">
        <div className="hero-watermark" aria-hidden="true">
          PAY-4821
        </div>
        <div className="wrap hero-grid">
          <div>
            <p className="hero-kicker">
              <b>●</b>&nbsp; {SITE.name} — practice the actual job
            </p>
            <h1>
              Nobody hires you to reverse a{" "}
              <span className="strike">binary tree</span>.
              <span className="fix">Fix the ticket.</span>
            </h1>
            <p className="hero-sub">
              {SITE.name} drops you into a <strong>real codebase</strong> with a{" "}
              <strong>real engineering ticket</strong> — the kind support files and finance
              confirms. Find the bug in code you didn&apos;t write, ship a minimal fix, add the
              test, explain the root cause.
            </p>
            <div id="join">
              <WaitlistForm id="waitlist-hero" />
            </div>
            <div className="hero-meta">
              <span>
                Ticket <b>#001</b>
              </span>
              <span>
                Target <b>45 min</b>
              </span>
              <span>
                Stack <b>Go + Postgres</b>
              </span>
              <span>
                Cohort <b>15–20 devs</b>
              </span>
            </div>
          </div>
          <div className="ticket-stage">
            <div className="ticket-shadow-card" aria-hidden="true" />
            <TicketCard />
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((half) => (
            <span key={half} style={{ display: "contents" }}>
              {ticker.map((item) => (
                <span key={`${half}-${item}`}>
                  {item} <i>✕</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
