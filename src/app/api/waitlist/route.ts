import { NextResponse } from "next/server";
import { joinWaitlist, waitlistConfigured } from "@/lib/waitlist";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit. Serverless instances don't share
// memory, so this blunts bursts rather than guaranteeing a hard cap;
// the unique email constraint is the real abuse backstop.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(request: Request): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function optionalText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed.length > 0 ? trimmed : null;
}

export async function POST(request: Request) {
  if (rateLimited(request)) {
    return NextResponse.json(
      { error: "Too many tries in a row. Give it a minute and try again." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error("bad body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Send JSON with an email field." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  // Answer bots with a plain success so they learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true, status: "joined" });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  }

  if (!waitlistConfigured()) {
    // Never fake a signup we didn't capture.
    return NextResponse.json(
      { error: "Waitlist storage is not configured yet (DATABASE_URL is unset)." },
      { status: 503 },
    );
  }

  let status: "joined" | "already-joined";
  try {
    status = await joinWaitlist({
      email,
      name: optionalText(body.name, 120),
      role: optionalText(body.role, 80),
      source: optionalText(body.source, 40) ?? "landing",
    });
  } catch (err) {
    console.error("waitlist signup failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "We couldn't save your signup. Try again in a moment." },
      { status: 502 },
    );
  }

  // Optional side-channel (sheet/automation). The database row above is
  // the record; a webhook failure never fails the signup.
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (webhookUrl && status === "joined") {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "landing", joinedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(5_000),
      });
    } catch {
      console.error("waitlist webhook forward failed (signup already saved)");
    }
  }

  return NextResponse.json({ ok: true, status });
}
