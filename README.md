# Buildr

Real tickets. Real codebases. No puzzles.

Buildr is a LeetCode alternative: instead of isolated algorithm puzzles, developers are
dropped into a real existing codebase, given a realistic engineering ticket, and graded on
the fix, the regression test they add, and how well they explain the root cause.

Ticket #001 is **PAY-4821: Some customers are being credited twice** — a Go + Postgres
payments service where at-least-once webhooks double-credit wallets. The first cohort
(15–20 developers) runs by hand before any platform gets built. This repo is the marketing
landing page with the waitlist.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

Stack: Next.js (App Router) + TypeScript, plain CSS (`src/app/globals.css`,
`hero.css`, `sections.css`), components in `src/components/`.

Design (v2): an incident board meets an editorial poster — warm near-black ink,
signal orange, paper-toned physical ticket (perforation, stamp, barcode), Anton
poster headlines, IBM Plex Mono ticket labels. Deliberately not the centered-hero /
gradient-headline SaaS template v1 shipped with.

## Waitlist setup

The form posts to `POST /api/waitlist`, which validates the email server-side and
stores it in Postgres (Neon) in the `waitlist_signups` table — see
`db/migrations/0001_waitlist.sql` (the API also applies that DDL idempotently on
first signup, so a fresh database works without a manual step). Duplicate emails
(case-insensitive) get a friendly "already on the list" response, never an error.
A honeypot field and a per-instance rate limit blunt bot bursts.

```bash
cp .env.example .env.local
# then set DATABASE_URL=postgresql://...   (Neon pooled connection string)
```

On Vercel, set `DATABASE_URL` in Project Settings → Environment Variables
(production + preview), then redeploy. It is server-side only; never rename it
with a `NEXT_PUBLIC_` prefix.

Optional: set `WAITLIST_WEBHOOK_URL` to also forward each new signup as JSON
`{ "email", "source", "joinedAt" }` to a sheet/automation. The database row is
the record; webhook failures never fail a signup.

**Until `DATABASE_URL` is set, signups are not captured.** The API returns `503`
and the page tells visitors honestly that the waitlist isn't connected yet.
It never shows a fake success.

Reading the list (Neon console → SQL editor):

```sql
SELECT count(*) FROM waitlist_signups;
SELECT email, source, created_at FROM waitlist_signups ORDER BY created_at;
```

## Brand copy

The product name is **Buildr**. Brand copy (name, tagline, description, CTA text) lives in
exactly one place: `src/lib/site.ts`. The header, hero, comparison table, FAQ, footer, and
page metadata all read from it, so copy stays consistent everywhere.

## Honesty rules for this page

- No fake stats, testimonials, logos, pricing, or user counts.
- The result card is labeled as an example — nobody has run Ticket #001 yet.
- The FAQ says plainly that the product is being built and the first cohort is manual.
