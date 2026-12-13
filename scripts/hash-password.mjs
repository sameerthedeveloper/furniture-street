#!/usr/bin/env node
// Adds (or resets) an admin for the CMS sign-in.
//   npm run admin:create -- you@example.com           prints SQL to paste in the Supabase SQL editor or psql
//   npm run admin:create -- you@example.com --apply   writes it straight to the database in .env.local
//                                                     (SETUP_DATABASE_URL or DATABASE_URL)
// It asks for the password without echoing it. The password itself is never printed or stored, only its hash.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const apply = process.argv.includes("--apply");
const email = (process.argv.slice(2).find((a) => !a.startsWith("--")) || "").trim().toLowerCase();
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error("Usage: npm run admin:create -- you@example.com [--apply]");
  process.exit(1);
}

function ask(prompt) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    // Hide typed characters, show only the prompt.
    rl._writeToOutput = (s) => {
      if (s.includes(prompt)) rl.output.write(s);
    };
    rl.question(prompt, (v) => {
      rl.close();
      process.stdout.write("\n");
      resolve(v);
    });
  });
}

const pw = await ask("Password (12+ characters): ");
if (pw.length < 12) {
  console.error("Too short.");
  process.exit(1);
}
const again = await ask("Same password again: ");
if (pw !== again) {
  console.error("Passwords don't match.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(pw, salt, 64, { N: 16384, r: 8, p: 1 });
const stored = ["scrypt", 16384, 8, 1, salt.toString("base64"), hash.toString("base64")].join("$");
const upsert =
  "insert into admins (email, password_hash) values ($1, $2) " +
  "on conflict (email) do update set password_hash = excluded.password_hash, failed_attempts = 0, locked_until = null";

if (apply) {
  const { connect } = await import("./lib/db.mjs");
  const db = await connect();
  try {
    await db.query(upsert, [email, stored]);
    console.log(`Admin ${email} is ready. Sign in at /admin/login.`);
  } catch (e) {
    console.error(`Couldn't save the admin: ${e.message}`);
    if (/relation "admins" does not exist/.test(e.message)) console.error("Run npm run db:setup first.");
    process.exitCode = 1;
  } finally {
    await db.end();
  }
} else {
  const lit = (v) => "'" + v.replaceAll("'", "''") + "'";
  console.log("\n" + upsert.replace("$1", () => lit(email)).replace("$2", () => lit(stored)) + ";\n");
}
