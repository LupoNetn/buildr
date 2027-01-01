// Server-side only: imported solely by src/app/api/waitlist/route.ts.
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Waitlist storage: Postgres (Neon) via DATABASE_URL, server-side only.
 * Schema source of truth: db/migrations/0001_waitlist.sql — the same DDL is
 * applied lazily (idempotently) on first use so a fresh database just works.
 */

type Sql = NeonQueryFunction<false, false>;

let sqlClient: Sql | null = null;
let schemaReady: Promise<void> | null = null;

export function waitlistConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getSql(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  sqlClient ??= neon(url);
  return sqlClient;
}

async function ensureSchema(sql: Sql): Promise<void> {
  schemaReady ??= (async () => {
    await sql`CREATE EXTENSION IF NOT EXISTS citext`;
    await sql`
      CREATE TABLE IF NOT EXISTS waitlist_signups (
        id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        email        citext NOT NULL UNIQUE,
        name         text,
        role         text,
        source       text NOT NULL DEFAULT 'landing',
        created_at   timestamptz NOT NULL DEFAULT now(),
        confirmed_at timestamptz
      )`;
    await sql`
      CREATE INDEX IF NOT EXISTS waitlist_signups_created_at_idx
        ON waitlist_signups (created_at)`;
  })().catch((err) => {
    schemaReady = null; // allow a retry on the next request
    throw err;
  });
  return schemaReady;
}

export type JoinResult = "joined" | "already-joined";

export async function joinWaitlist(input: {
  email: string;
  name?: string | null;
  role?: string | null;
  source?: string;
}): Promise<JoinResult> {
  const sql = getSql();
  await ensureSchema(sql);
  const rows = (await sql`
    INSERT INTO waitlist_signups (email, name, role, source)
    VALUES (${input.email}, ${input.name ?? null}, ${input.role ?? null},
            ${input.source ?? "landing"})
    ON CONFLICT (email) DO NOTHING
    RETURNING id`) as { id: number }[];
  return rows.length > 0 ? "joined" : "already-joined";
}
