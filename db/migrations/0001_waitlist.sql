-- Buildr waitlist (Neon Postgres). Idempotent: safe to re-run.
-- The API also applies this lazily on first signup (src/lib/waitlist.ts),
-- so running it by hand is only needed for a fresh database you want
-- ready before the first visitor arrives.

CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE IF NOT EXISTS waitlist_signups (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email        citext NOT NULL UNIQUE,   -- case-insensitive uniqueness
  name         text,
  role         text,                     -- optional track/role, if collected later
  source       text NOT NULL DEFAULT 'landing',
  created_at   timestamptz NOT NULL DEFAULT now(),
  confirmed_at timestamptz               -- set when double opt-in ships
);

CREATE INDEX IF NOT EXISTS waitlist_signups_created_at_idx
  ON waitlist_signups (created_at);

-- Useful queries (Neon console -> SQL editor):
--   SELECT count(*) FROM waitlist_signups;
--   SELECT email, source, created_at FROM waitlist_signups ORDER BY created_at;
