// Shared by the setup scripts. Connects to Postgres from your own computer:
//   SETUP_DATABASE_URL  (preferred; e.g. Supabase's connection string, kept only in .env.local)
//   DATABASE_URL        (Amazon RDS / Aurora, the same value the site uses on AWS)
// SSL follows the site's settings: DATABASE_SSL = verify (default) | no-verify | off, and
// DATABASE_CA_CERT for the certificate bundle (RDS global-bundle.pem, or Supabase's CA).
import pg from "pg";

export function databaseUrl() {
  return process.env.SETUP_DATABASE_URL || process.env.DATABASE_URL || "";
}

export function sslConfig() {
  const mode = (process.env.DATABASE_SSL || "verify").toLowerCase();
  if (mode === "off") return false;
  if (mode === "no-verify") return { rejectUnauthorized: false };
  const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");
  return { rejectUnauthorized: true, ...(ca ? { ca } : {}) };
}

/** Where the connection goes, without the password, for messages. */
export function describe(url) {
  try {
    const u = new URL(url);
    return `${u.hostname}${u.port ? ":" + u.port : ""}${u.pathname}`;
  } catch {
    return "(unreadable connection string)";
  }
}

export async function connect() {
  const url = databaseUrl();
  if (!url) {
    console.error(
      "No database connection string.\n" +
        "Put SETUP_DATABASE_URL (Supabase: Project > Connect > connection string) or DATABASE_URL (AWS RDS) in .env.local.",
    );
    process.exit(1);
  }
  const client = new pg.Client({ connectionString: url, ssl: sslConfig() });
  try {
    await client.connect();
  } catch (e) {
    console.error(`Couldn't connect to ${describe(url)}: ${e.message}`);
    if (/self[- ]signed|certificate/i.test(e.message))
      console.error("Set DATABASE_CA_CERT to the provider's CA bundle, or DATABASE_SSL=no-verify for a one-off setup run.");
    process.exit(1);
  }
  return client;
}
