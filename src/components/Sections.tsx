import { SITE } from "@/lib/site";
import Reveal from "./Reveal";
import WaitlistForm from "./WaitlistForm";

export function Hero() {
  return (
    <div className="hero" id="top">
      <div className="glow" aria-hidden="true" />
      <div className="wrap hero-inner">
        <span className="pill"><span className="dot" /> Ticket #001 is being built now</span>
        <h1>
          Nobody hires you to reverse a binary tree.{" "}
          <span className="grad">They hire you to fix the ticket.</span>
        </h1>
        <p className="hero-sub">
          {SITE.name} drops you into a <strong>real codebase</strong> with a{" "}
          <strong>real engineering ticket</strong> — the kind support files and finance confirms.
          Find the bug in code you didn&apos;t write, ship a minimal fix, add the test, explain
          the root cause. That&apos;s the whole game.
        </p>
        <div id="join">
          <WaitlistForm id="waitlist-hero" />
        </div>
        <p className="hero-secondary">
          Not ready? <a href="#ticket">Read Ticket #001 first ↓</a>
        </p>
      </div>
    </div>
  );
}

export function TicketPreview() {
  return (
    <section id="ticket">
      <div className="wrap ticket-layout">
        <Reveal>
          <p className="eyebrow">Ticket #001</p>
          <h2>This is the first ticket. It&apos;s a real one.</h2>
          <p className="section-sub">
            No hints about where the bug lives. No toy function with the answer hiding in the
            signature. Just a payments service, a complaint from support, and acceptance criteria.
            The vagueness is the point — that&apos;s the actual job.
          </p>
          <ul className="ticket-points">
            <li><span><strong>A codebase you didn&apos;t write.</strong> Thousands of lines, most of it not relevant. Learning what to ignore is a skill.</span></li>
            <li><span><strong>A bug that only shows up sometimes.</strong> Roughly 1 in 40 transfers. The easy fix breaks legitimate payments.</span></li>
            <li><span><strong>Graded like a senior would.</strong> Correctness under concurrency, a minimal diff, a real regression test, a root-cause write-up.</span></li>
          </ul>
        </Reveal>
        <Reveal>
          <article className="card ticket" aria-label="Preview of Ticket PAY-4821">
            <div className="ticket-bar">
              <span className="traffic"><span /><span /><span /></span>
              tickets / PAY-4821
            </div>
            <div className="ticket-body">
              <div className="ticket-meta">
                <span className="chip id">PAY-4821</span>
                <span className="chip hot">Priority: High</span>
                <span className="chip">Reporter: Support</span>
                <span className="chip">Go · Postgres</span>
              </div>
              <h3>Some customers are being credited twice</h3>
              <p>
                Since Tuesday, support has received 14 complaints from customers whose wallets were
                credited twice for a single bank transfer. Finance confirmed the duplicates in the
                ledger. It doesn&apos;t happen for every transfer — roughly 1 in 40.
              </p>
              <p style={{ marginTop: 12 }}>
                The payment provider says their webhooks are &ldquo;at-least-once&rdquo; and may be
                retried if we don&apos;t respond quickly.
              </p>
              <h4>Acceptance criteria</h4>
              <ul className="ac">
                <li><span className="box" />A single transfer can never credit a wallet more than once, no matter how many times the webhook arrives.</li>
                <li><span className="box" />Legitimate transfers still credit normally — including two separate transfers of the same amount from the same customer.</li>
                <li><span className="box" />Existing tests pass. Add a test that proves your fix.</li>
              </ul>
              <p className="ticket-note">
                Note from the last engineer: &ldquo;The webhook handler is in{" "}
                <code>internal/webhooks</code>, the ledger in <code>internal/ledger</code>. Please
                don&apos;t rewrite the whole service — minimal fix.&rdquo;
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      title: "Get dropped into a codebase",
      body: "You get a repo that feels like a real team's service — auth, middleware, logging, seed data, a README. And one ticket, written the way tickets actually get written: incomplete.",
    },
    {
      title: "Fix the ticket",
      body: "Read code you didn't write. Form a theory. Prove it. Ship the smallest fix that holds — then add the test that would have caught the bug before support did.",
    },
    {
      title: "Get scored like a senior",
      body: "Hidden tests hammer your fix, including the cases you didn't think of. Your diff, your test, and your root-cause explanation all count. You get a result card you can share.",
    },
  ];
  return (
    <section id="how">
      <div className="wrap">
        <Reveal>
          <div className="section-head center">
            <p className="eyebrow">How it works</p>
            <h2>Practice the job, not the interview trick</h2>
            <p className="section-sub">
              About 45 minutes a ticket. Long enough to get properly stuck, short enough to do
              every week.
            </p>
          </div>
        </Reveal>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.title}>
              <div className="card step">
                <div className="step-num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Comparison() {
  const rows: [string, string, string][] = [
    ["The task", "An isolated algorithm puzzle", "A ticket in a codebase you didn't write"],
    ["What you practice", "Memorizing patterns for interviews", "Reading code, debugging, scoping a fix"],
    ["The trap", "An edge case in the input", "A fix that passes once and breaks under concurrency"],
    ["Proof you did it", "A green checkmark", "A diff, a regression test, a root-cause write-up"],
    ["Feels like", "Homework", "Tuesday at work"],
  ];
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Why not LeetCode?</p>
            <h2>Puzzles test recall. Tickets test engineering.</h2>
          </div>
        </Reveal>
        <Reveal>
          <div className="card compare">
            <table>
              <thead>
                <tr>
                  <th scope="col"><span style={{ position: "absolute", left: -9999 }}>Aspect</span></th>
                  <th scope="col">Puzzle sites</th>
                  <th scope="col" className="us">{SITE.name}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([aspect, them, us]) => (
                  <tr key={aspect}>
                    <td>{aspect}</td>
                    <td className="them">{them}</td>
                    <td className="us">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Scoring() {
  const rubric: [string, string][] = [
    ["Correct under concurrency — hidden tests, including 10 duplicate webhooks at once", "40"],
    ["Minimal, targeted diff — you fixed the bug, you didn't rewrite the service", "15"],
    ["A regression test that actually exercises the failure", "15"],
    ["PR description that explains the root cause, not just the fix", "15"],
    ["Time — 45 minutes is the target, partial credit to 75", "15"],
  ];
  return (
    <section id="scoring">
      <div className="wrap score-layout">
        <Reveal>
          <p className="eyebrow">Scoring</p>
          <h2>100 points. No participation trophies.</h2>
          <p className="section-sub">
            A fix that works once but falls over when the webhook retries ten times at the same
            moment is not a fix. The rubric says so, out loud, before you start.
          </p>
          <div className="rubric">
            {rubric.map(([label, points]) => (
              <div className="rubric-row" key={label}>
                <span>{label}</span>
                <strong>{points}</strong>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div className="card result-card">
            <span className="example-tag">Example result card</span>
            <p className="result-headline">
              Fixed the double-credit bug in 38 minutes. Rank: senior-ish.
            </p>
            <div className="result-stats">
              <div><b>5/5</b><span>hidden tests</span></div>
              <div><b>38 min</b><span>time to fix</span></div>
              <div><b>92/100</b><span>total score</span></div>
            </div>
            <p className="result-foot">
              This card is an illustration of the format, not a real result — nobody has run
              Ticket #001 yet. The first cohort sets the bar.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const items: [string, string][] = [
    [
      "Is this live yet?",
      "Not yet. We're building Ticket #001 now and running the first cohort of 15–20 developers by hand before building any platform. Join the waitlist and you'll get an email when your spot opens.",
    ],
    [
      "What stack is the first ticket?",
      "Go and Postgres — a payments service with a double-credit webhook bug. If the first cohort wants other stacks, that's what we build next.",
    ],
    [
      "How long does a ticket take?",
      "About 45 minutes. That's the target the scoring uses, with partial credit up to 75. Long enough to get stuck in the good way, short enough to fit a weeknight.",
    ],
    [
      "Can I just ask an AI to fix it?",
      "You can ask an AI anything — that's the job now. But you still have to read the codebase well enough to know what to ask, and the hidden tests don't care who wrote the fix. They care whether it holds.",
    ],
    [
      "What does it cost?",
      "The first cohort is free — we need honest feedback more than money. Pricing comes later, and waitlist members will hear about it first.",
    ],
  ];
  return (
    <section id="faq">
      <div className="wrap">
        <Reveal>
          <div className="section-head center">
            <p className="eyebrow">FAQ</p>
            <h2>Straight answers</h2>
          </div>
        </Reveal>
        <div className="faq">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final">
      <div className="glow" aria-hidden="true" />
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <h2>Be one of the first 20 to fix <span style={{ whiteSpace: "nowrap" }}>PAY-4821</span>.</h2>
          <p className="section-sub">
            One ticket, 45 minutes, a score you can share — and brutal honesty about whether it
            felt like real work. That feedback decides what {SITE.name} becomes.
          </p>
          <WaitlistForm id="waitlist-final" />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-row">
        <a href="#top" className="logo">
          <span className="logo-mark">{SITE.name.charAt(0)}</span>
          {SITE.name}
        </a>
        <p>{SITE.tagline}</p>
        <p>© {new Date().getFullYear()} {SITE.name}. Built ticket by ticket.</p>
      </div>
    </footer>
  );
}
