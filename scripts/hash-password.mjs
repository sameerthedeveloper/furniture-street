#!/usr/bin/env node
// Prints the SQL that adds an admin, for the first sign-in.
// Usage: npm run admin:create -- you@example.com
// It asks for the password without echoing it. Run the printed SQL in the
// Supabase SQL editor (or psql against RDS). The password itself is never printed.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const email = (process.argv[2] || "").trim().toLowerCase();
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error("Usage: npm run admin:create -- you@example.com");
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
const safeEmail = email.replaceAll("'", "''");
console.log(
  "\ninsert into admins (email, password_hash) values ('" + safeEmail + "', '" + stored + "')\n" +
    "on conflict (email) do update set password_hash = excluded.password_hash, failed_attempts = 0, locked_until = null;\n",
);
