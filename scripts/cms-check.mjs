#!/usr/bin/env node
// Checks the CMS settings the site would run with, and that it can reach its database and photo storage.
//   npm run cms:check
// Reads .env.local (or the shell's env, e.g. after `vercel env pull`). Prints only whether each
// setting is present, never its value. Exits 1 if something the chosen backend needs is missing or failing.
import { createClient } from "@supabase/supabase-js";
import { S3Client, HeadBucketCommand } from "@aws-sdk/client-s3";
import pg from "pg";
import { sslConfig } from "./lib/db.mjs";

const env = process.env;
const TABLES = ["shop_settings", "products", "faqs", "common_asks", "admins"];
let problems = 0;
const ok = (m) => console.log(`  ✓ ${m}`);
const bad = (m) => {
  problems++;
  console.log(`  ✗ ${m}`);
};
const note = (m) => console.log(`  · ${m}`);
const set = (k) => Boolean(env[k] && env[k].trim());

const enabled = ["true", "1", "yes"].includes((env.CMS_ENABLED || "").trim().toLowerCase());
const want = env.CMS_PROVIDER || "";
const supa = set("SUPABASE_URL") && set("SUPABASE_SERVICE_ROLE_KEY");
const kind =
  (want === "supabase" || !want) && supa
    ? "supabase"
    : (want === "postgres" || want === "aws" || !want) && set("DATABASE_URL")
      ? "postgres"
      : "none";

console.log("Switch");
enabled ? ok("CMS_ENABLED=true: site reads the database, /admin is live") : note("CMS_ENABLED is off: site shows starter content, /admin is 404");
console.log(`\nBackend: ${kind === "supabase" ? "Supabase" : kind === "postgres" ? "AWS / Postgres" : "none configured"}${want ? ` (CMS_PROVIDER=${want})` : ""}`);
if (want && kind === "none") bad(`CMS_PROVIDER=${want} but its settings are missing`);
else if (enabled && kind === "none") bad("CMS_ENABLED=true but no Supabase or AWS settings, so the site stays on starter content");

console.log("\nAdmin sign-in");
const secretLen = (env.ADMIN_SESSION_SECRET || "").length;
secretLen >= 32 ? ok("ADMIN_SESSION_SECRET set") : (enabled ? bad : note)("ADMIN_SESSION_SECRET missing or under 32 characters");

if (kind === "supabase") {
  console.log("\nSupabase");
  const db = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  for (const t of TABLES) {
    const { count, error } = await db.from(t).select("*", { count: "exact", head: true });
    error ? bad(`${t}: ${error.message}`) : ok(`${t}: ${count} rows`);
  }
  const bucket = env.SUPABASE_MEDIA_BUCKET || "media";
  const { data, error } = await db.storage.getBucket(bucket);
  if (error) bad(`photo bucket "${bucket}": ${error.message}`);
  else data.public ? ok(`photo bucket "${bucket}" is public`) : bad(`photo bucket "${bucket}" isn't public, so photos won't show`);
}

if (kind === "postgres") {
  console.log("\nDatabase (DATABASE_URL)");
  const client = new pg.Client({ connectionString: env.DATABASE_URL, ssl: sslConfig() });
  try {
    await client.connect();
    ok("connected");
    for (const t of TABLES) {
      try {
        ok(`${t}: ${(await client.query(`select count(*)::int as n from "${t}"`)).rows[0].n} rows`);
      } catch (e) {
        bad(`${t}: ${e.message}`);
      }
    }
  } catch (e) {
    bad(`can't connect: ${e.message}`);
  } finally {
    await client.end().catch(() => {});
  }

  console.log("\nPhotos (S3)");
  if (!set("S3_BUCKET")) bad("S3_BUCKET missing, so photo uploads will fail (photo links still work)");
  else {
    const region = env.S3_REGION || "ap-south-1";
    const creds =
      set("S3_ACCESS_KEY_ID") && set("S3_SECRET_ACCESS_KEY")
        ? { credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY } }
        : {};
    if (!creds.credentials) note("S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY not set: relies on the server's own AWS role");
    try {
      await new S3Client({ region, ...creds }).send(new HeadBucketCommand({ Bucket: env.S3_BUCKET }));
      ok(`bucket ${env.S3_BUCKET} reachable in ${region}`);
    } catch (e) {
      // A write-only IAM user can't HeadBucket (403); that's fine for uploads.
      e.$metadata?.httpStatusCode === 403
        ? note(`bucket ${env.S3_BUCKET} exists; this key can't list it (expected for a write-only key)`)
        : bad(`bucket ${env.S3_BUCKET}: ${e.name || e.message}`);
    }
    set("MEDIA_BASE_URL") ? ok("MEDIA_BASE_URL set") : note("MEDIA_BASE_URL empty: photos served from the bucket's own address");
  }
}

console.log(problems ? `\n${problems} problem(s) to fix.` : "\nAll good.");
process.exitCode = problems ? 1 : 0;
