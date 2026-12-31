/**
 * Single source of truth for the product name and core copy hooks.
 * Every component reads from this file, so brand copy stays consistent.
 */
export const SITE = {
  name: "Buildr",
  tagline: "Real tickets. Real codebases. No puzzles.",
  description:
    "Buildr drops you into a real codebase with a real engineering ticket. Find the bug, ship the fix, add the test, explain the root cause — and get scored on all of it.",
  waitlistCta: "Join the waitlist",
  cohortNote: "First cohort: 15–20 developers, run by hand. Go first.",
} as const;
