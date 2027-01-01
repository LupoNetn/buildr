"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success" }
  | { kind: "already" }
  | { kind: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function WaitlistForm({ id, tone }: { id: string; tone?: "orange" }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot, humans leave it empty
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setState({ kind: "error", message: "That email doesn't look right. Check it and try again." });
      return;
    }
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, company }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        status?: string;
      };
      if (res.ok) {
        setState({ kind: data.status === "already-joined" ? "already" : "success" });
        setEmail("");
      } else if (res.status === 503) {
        setState({
          kind: "error",
          message:
            "The waitlist isn't connected yet, so we can't take signups right this second. Nothing was saved — please check back shortly.",
        });
      } else {
        setState({ kind: "error", message: data.error ?? "Something went wrong. Try again in a moment." });
      }
    } catch {
      setState({ kind: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  if (state.kind === "success" || state.kind === "already") {
    return (
      <div className={`waitlist${tone === "orange" ? " on-orange" : ""}`} role="status">
        <p className="form-note ok" style={{ marginTop: 0 }}>
          {state.kind === "already"
            ? "You're already on the list — no need to join twice. We'll email you when your spot opens."
            : "You're on the list. When Ticket #001 opens for the first cohort, you'll hear from us."}
        </p>
      </div>
    );
  }

  return (
    <form className={`waitlist${tone === "orange" ? " on-orange" : ""}`} onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className="waitlist-label">
        Email — claim a cohort 01 seat
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <div className="waitlist-row">
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={state.kind === "loading"}
        />
        <button type="submit" disabled={state.kind === "loading"}>
          {state.kind === "loading" ? "Joining…" : `${SITE.waitlistCta} →`}
        </button>
      </div>
      {state.kind === "error" ? (
        <p className="form-note err" role="alert">{state.message}</p>
      ) : (
        <p className="form-note">{SITE.cohortNote} No spam, one email when your spot opens.</p>
      )}
    </form>
  );
}
