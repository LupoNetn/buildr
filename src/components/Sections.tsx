import { SITE } from "@/lib/site";
import Reveal from "./Reveal";
import WaitlistForm from "./WaitlistForm";

export function TicketAnatomy() {
  const fields: [string, string, string][] = [
    [
      "01",
      "A codebase you didn't write",
      "Thousands of lines, most of it not relevant to your bug. Learning what to ignore is half the skill — and nobody tests it with a puzzle.",
    ],
    [
      "02",
      "A bug that only shows up sometimes",
      "Roughly 1 in 40 transfers. The obvious fix breaks legitimate payments, so the acceptance criteria are watching for exactly that.",
    ],
    [
      "03",
      "Graded like a senior would",
      "Correctness under concurrency, a minimal diff, a real regression test, and a root-cause write-up. Not a green checkmark.",
    ],
  ];
  return (
    <section id="ticket">
      <div className="wrap">
        <Reveal>
          <p className="field-label">Field 01 — Ticket #001</p>
          <h2 className="section-title">
            This is the first ticket. <span className="orange">It&apos;s a real one.</span>
          </h2>
          <p className="section-lede">
            No hints about where the bug lives. No toy function with the answer hiding in the
            signature. Just a payments service, a complaint from support, and acceptance
            criteria. The vagueness is the point — that&apos;s the actual job.
          </p>
        </Reveal>
        <div className="anatomy-grid">
          <Reveal>
            <div className="field-rows">
              {fields.map(([no, title, body]) => (
                <div className="field-row" key={no}>
                  <span className="no">/{no}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div className="repo-panel" aria-label="The codebase you will be dropped into">
              <div className="repo-head">
                <span>
                  Repo — <b>payments-service</b>
                </span>
                <span>Go · Postgres</span>
              </div>
              <div className="repo-tree" aria-hidden="true">
                <span className="dir">cmd/api/</span>
                {"             "}
                <span className="dim">server, routing, config</span>
                {"\n"}
                <span className="hot">internal/webhooks/</span>
                {"   "}
                <span className="dim">provider handler ← start here?</span>
                {"\n"}
                <span className="dir">internal/ledger/</span>
                {"     "}
                <span className="dim">double-entry, balances</span>
                {"\n"}
                <span className="dir">internal/wallets/</span>
                {"    "}
                <span className="dim">credit / debit</span>
                {"\n"}
                <span className="dir">internal/transfers/</span>
                {"  "}
                <span className="dim">lifecycle + states</span>
                {"\n"}
                <span className="dir">internal/auth/</span>
                {"       "}
                <span className="dim">probably not your bug</span>
                {"\n"}
                <span className="dir">internal/db/</span>
                {"         "}
                <span className="dim">migrations, queries</span>
                {"\n"}
                <span className="dim">README.md — setup, architecture,</span>
                {"\n"}
                <span className="dim">“known issues” (this bug isn&apos;t listed)</span>
              </div>
              <p className="repo-foot">
                Visible tests pass. They just don&apos;t cover the duplicate-webhook case. Yours
                will have to.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      title: "Get dropped in",
      body: "A repo that feels like a real team's service — auth, middleware, logging, seed data, a README. And one ticket, written the way tickets actually get written: incomplete.",
      tag: "Repo + ticket",
    },
    {
      title: "Fix the ticket",
      body: "Read code you didn't write. Form a theory. Prove it. Ship the smallest fix that holds — then add the test that would have caught the bug before support did.",
      tag: "Diff + test",
    },
    {
      title: "Get scored",
      body: "Hidden tests hammer your fix, including the cases you didn't think of. Your diff, your test, and your root-cause explanation all count.",
      tag: "Result card",
    },
  ];
  return (
    <section id="how">
      <div className="wrap">
        <Reveal>
          <p className="field-label">Field 02 — How it works</p>
          <h2 className="section-title">
            Practice the job, <span className="orange">not the interview trick.</span>
          </h2>
          <p className="section-lede">
            About 45 minutes a ticket. Long enough to get properly stuck, short enough to do
            every week.
          </p>
        </Reveal>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.title}>
              <div className="step">
                <div className="big-no" aria-hidden="true">
                  0{i + 1}
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="step-tag">{s.tag}</span>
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
    ["You practice", "Memorizing patterns for interviews", "Reading code, debugging, scoping a fix"],
    ["The trap", "An edge case in the input", "A fix that passes once and breaks under concurrency"],
    ["Your proof", "A green checkmark", "A diff, a regression test, a root-cause write-up"],
    ["Feels like", "Homework", "Tuesday at work"],
  ];
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <p className="field-label">Field 03 — Why not LeetCode?</p>
          <h2 className="section-title">
            Puzzles test recall. <span className="orange">Tickets test engineering.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="compare-grid">
            <div className="panel them">
              <p className="panel-label">Exhibit A</p>
              <h3>Puzzle sites</h3>
              <ul>
                {rows.map(([aspect, them]) => (
                  <li key={aspect}>
                    <span className="aspect">{aspect}</span>
                    <span className="value">{them}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel us">
              <p className="panel-label">Exhibit B</p>
              <h3>{SITE.name}</h3>
              <ul>
                {rows.map(([aspect, , us]) => (
                  <li key={aspect}>
                    <span className="aspect">{aspect}</span>
                    <span className="value">{us}</span>
                  </li>
                ))}
              </ul>
            </div>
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
      <div className="wrap">
        <Reveal>
          <p className="field-label">Field 04 — Scoring</p>
          <h2 className="section-title">
            100 points. <span className="orange">No participation trophies.</span>
          </h2>
          <p className="section-lede">
            A fix that works once but falls over when the webhook retries ten times at the same
            moment is not a fix. The rubric says so, out loud, before you start.
          </p>
        </Reveal>
        <div className="score-grid">
          <Reveal>
            <div className="rubric">
              {rubric.map(([label, points]) => (
                <div className="rubric-row" key={label}>
                  <span>{label}</span>
                  <strong>
                    {points}
                    <small> pts</small>
                  </strong>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div className="result-stub">
              <div className="result-top">
                <span>
                  {SITE.name} — Result
                  <br />
                  PAY-4821
                </span>
                <span className="example-stamp">Example</span>
              </div>
              <p className="result-headline">
                Fixed the double-credit bug in 38 minutes. Rank: senior-ish.
              </p>
              <div className="result-stats">
                <div>
                  <b>5/5</b>
                  <span>Hidden tests</span>
                </div>
                <div>
                  <b>38 min</b>
                  <span>Time to fix</span>
                </div>
                <div>
                  <b>92/100</b>
                  <span>Total score</span>
                </div>
              </div>
              <p className="result-foot">
                This card is an illustration of the format, not a real result — nobody has run
                Ticket #001 yet. The first cohort sets the bar.
              </p>
            </div>
          </Reveal>
        </div>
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
          <p className="field-label">Field 05 — FAQ</p>
          <h2 className="section-title">Straight answers.</h2>
        </Reveal>
        <div className="faq">
          {items.map(([q, a], i) => (
            <details key={q}>
              <summary>
                <span className="qno">Q{i + 1}</span>
                {q}
                <span className="plus" aria-hidden="true">
                  +
                </span>
              </summary>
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
      <div className="final-watermark" aria-hidden="true">
        #001
      </div>
      <div className="wrap">
        <Reveal>
          <p className="field-label">Field 06 — Cohort 01</p>
          <h2>
            Be one of the first 20 to fix{" "}
            <span style={{ whiteSpace: "nowrap" }}>PAY-4821</span>.
          </h2>
          <p className="section-lede">
            One ticket, 45 minutes, a score you can share — and brutal honesty about whether it
            felt like real work. That feedback decides what {SITE.name} becomes.
          </p>
          <WaitlistForm id="waitlist-final" tone="orange" />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-row">
        <a href="#top" className="logo" style={{ fontSize: 21 }}>
          <span className="logo-mark" style={{ width: 28, height: 28, fontSize: 18 }}>
            {SITE.name.charAt(0)}
          </span>
          {SITE.name}
        </a>
        <p>{SITE.tagline}</p>
        <p>
          © {new Date().getFullYear()} {SITE.name} — built ticket by ticket
        </p>
      </div>
    </footer>
  );
}
