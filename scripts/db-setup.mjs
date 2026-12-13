#!/usr/bin/env node
// Creates the CMS tables and starter content on Supabase or Amazon RDS, from your own computer.
//   npm run db:setup              apply every migration not applied yet
//   npm run db:setup -- --dry-run list what would run, change nothing
// Each migration runs in its own transaction and is recorded in cms_meta.migrations, so running
// it again is safe. The Supabase photo-bucket migration is skipped on plain Postgres (RDS), where
// S3 does that job.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { connect, databaseUrl, describe } from "./lib/db.mjs";

const DIR = join(process.cwd(), "supabase", "migrations");
const dry = process.argv.includes("--dry-run");

const files = (await readdir(DIR)).filter((f) => /^\d+_.+\.sql$/.test(f)).sort();
const db = await connect();
console.log(`Database: ${describe(databaseUrl())}${dry ? " (dry run)" : ""}`);

try {
  // Own schema, so Supabase's API never exposes the bookkeeping table.
  if (!dry) {
    await db.query("create schema if not exists cms_meta");
    await db.query(
      "create table if not exists cms_meta.migrations (name text primary key, applied_at timestamptz not null default now())",
    );
  }
  const tracked = (await db.query("select to_regclass('cms_meta.migrations') as t")).rows[0].t;
  const done = new Set(tracked ? (await db.query("select name from cms_meta.migrations")).rows.map((r) => r.name) : []);
  const hasStorage = Boolean((await db.query("select to_regclass('storage.buckets') as t")).rows[0].t);
  const isSupabase = hasStorage && (await db.query("select 1 from pg_roles where rolname = 'anon'")).rowCount > 0;
  console.log(isSupabase ? "Looks like Supabase." : "Plain Postgres (RDS / Aurora / other).");

  let ran = 0;
  for (const f of files) {
    if (done.has(f)) {
      console.log(`  ✓ ${f} (already applied)`);
      continue;
    }
    const sql = await readFile(join(DIR, f), "utf8");
    if (/storage\.buckets/.test(sql) && !hasStorage) {
      console.log(`  – ${f} skipped: Supabase Storage only. Photos go to S3 on AWS.`);
      continue;
    }
    if (dry) {
      console.log(`  • ${f} would run`);
      continue;
    }
    await db.query("begin");
    try {
      await db.query(sql);
      await db.query("insert into cms_meta.migrations (name) values ($1)", [f]);
      await db.query("commit");
      console.log(`  + ${f}`);
      ran++;
    } catch (e) {
      await db.query("rollback");
      throw new Error(`${f} failed and was rolled back: ${e.message}`);
    }
  }

  if (!dry) {
    const count = async (t) => Number((await db.query(`select count(*)::int as n from ${t}`)).rows[0].n);
    console.log(
      `\nDone (${ran} applied). Rows: ${await count("products")} pieces, ${await count("faqs")} questions, ` +
        `${await count("common_asks")} common asks, ${await count("admins")} admins.`,
    );
    if ((await count("admins")) === 0) console.log("Next: npm run admin:create -- you@example.com --apply");
  }
} catch (e) {
  console.error(`\n${e.message}`);
  process.exitCode = 1;
} finally {
  await db.end();
}
