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

## Waitlist setup (required before launch)

The form posts to `POST /api/waitlist`. The route validates the email server-side, then
forwards it as JSON to the URL in the `WAITLIST_WEBHOOK_URL` environment variable:

```json
{ "email": "dev@example.com", "source": "landing", "joinedAt": "2026-12-31T00:00:00.000Z" }
```

Point it at anything that accepts a JSON POST — a form service, a Google Sheets / Airtable
automation webhook, a small serverless function, or your own API that writes to a database.

```bash
cp .env.example .env.local
# then set WAITLIST_WEBHOOK_URL=https://...
```

On Vercel, set the same variable in Project Settings → Environment Variables.

**Until the variable is set, signups are not captured.** The API returns `503` and the page
tells visitors honestly that the waitlist isn't connected yet. It never shows a fake success.

## Brand copy

The product name is **Buildr**. Brand copy (name, tagline, description, CTA text) lives in
exactly one place: `src/lib/site.ts`. The header, hero, comparison table, FAQ, footer, and
page metadata all read from it, so copy stays consistent everywhere.

## Honesty rules for this page

- No fake stats, testimonials, logos, pricing, or user counts.
- The result card is labeled as an example — nobody has run Ticket #001 yet.
- The FAQ says plainly that the product is being built and the first cohort is manual.
