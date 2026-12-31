"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function WaitlistForm({ id }: { id: string }) {
  const [email, setEmail] = useState("");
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
        body: JSON.stringify({ email: value }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) {
        setState({ kind: "success" });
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

  if (state.kind === "success") {
    return (
      <div className="waitlist" role="status">
        <p className="form-note ok" style={{ fontSize: 16, marginTop: 0 }}>
          You&apos;re on the list. When Ticket #001 opens for the first cohort, you&apos;ll hear from us.
        </p>
      </div>
    );
  }

  return (
    <form className="waitlist" onSubmit={onSubmit} noValidate>
      <div className="waitlist-row">
        <label htmlFor={id} className="sr-only" style={{ position: "absolute", left: -9999 }}>
          Email address
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={state.kind === "loading"}
        />
        <button className="btn btn-primary" type="submit" disabled={state.kind === "loading"}>
          {state.kind === "loading" ? "Joining…" : SITE.waitlistCta}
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
