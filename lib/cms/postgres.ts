import "server-only";
import { Pool, type PoolConfig } from "pg";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { COLUMNS, type CmsProvider, type RowOf, type TableName } from "./types";

// Any Postgres works here: Amazon RDS / Aurora on AWS, or Supabase's own database.
// Images go to S3 and are served from MEDIA_BASE_URL (CloudFront, or the bucket's own URL).

let pool: Pool | null = null;

function getPool(connectionString: string) {
  if (pool) return pool;
  const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");
  const mode = process.env.DATABASE_SSL ?? "verify";
  const ssl: PoolConfig["ssl"] =
    mode === "off" ? false : mode === "no-verify" ? { rejectUnauthorized: false } : { rejectUnauthorized: true, ...(ca ? { ca } : {}) };
  // Serverless functions each hold their own pool, so keep it small.
  pool = new Pool({ connectionString, ssl, max: 3, idleTimeoutMillis: 10_000 });
  return pool;
}

const ident = (table: TableName, col: string) => {
  if (!(COLUMNS[table] as string[]).includes(col)) throw new Error(`Unknown column ${table}.${col}`);
  return `"${col}"`;
};
const tbl = (table: TableName) => {
  if (!(table in COLUMNS)) throw new Error(`Unknown table ${table}`);
  return `"${table}"`;
};

export function postgresProvider(connectionString: string): CmsProvider {
  // node-postgres returns timestamps as Date objects; Supabase returns ISO strings. Match Supabase.
  const plain = (row: Record<string, unknown>) => {
    for (const k in row) if (row[k] instanceof Date) row[k] = (row[k] as Date).toISOString();
    return row;
  };
  const q = async <R>(sql: string, params: unknown[] = []) =>
    (await getPool(connectionString).query(sql, params)).rows.map(plain) as R[];

  const bucket = process.env.S3_BUCKET;
  const region = process.env.S3_REGION || "ap-south-1";
  const base = (process.env.MEDIA_BASE_URL || (bucket ? `https://${bucket}.s3.${region}.amazonaws.com` : "")).replace(/\/$/, "");
  const s3 =
    bucket &&
    new S3Client({
      region,
      ...(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
        ? { credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY } }
        : {}),
    });

  return {
    kind: "postgres",
    readOnly: false,
    async list<T extends TableName>(table: T, orderBy?: string) {
      const order = orderBy ? ` order by ${ident(table, orderBy)} asc` : "";
      return q<RowOf<T>>(`select * from ${tbl(table)}${order}`);
    },
    async findBy<T extends TableName>(table: T, column: string, value: string | number) {
      const rows = await q<RowOf<T>>(`select * from ${tbl(table)} where ${ident(table, column)} = $1 limit 1`, [value]);
      return rows[0] ?? null;
    },
    async upsert<T extends TableName>(table: T, row: Partial<RowOf<T>>) {
      const cols = Object.keys(row).filter((k) => (row as Record<string, unknown>)[k] !== undefined);
      const names = cols.map((c) => ident(table, c));
      const values = cols.map((c) => (row as Record<string, unknown>)[c]);
      const sets = cols.filter((c) => c !== "id").map((c) => `${ident(table, c)} = excluded.${ident(table, c)}`);
      const conflict = cols.includes("id")
        ? ` on conflict ("id") do ${sets.length ? `update set ${sets.join(", ")}` : "nothing"}`
        : "";
      const rows = await q<RowOf<T>>(
        `insert into ${tbl(table)} (${names.join(", ")}) values (${cols.map((_, i) => `$${i + 1}`).join(", ")})${conflict} returning *`,
        values,
      );
      return rows[0];
    },
    async update(table, id, patch) {
      const data = patch as Record<string, unknown>;
      const cols = Object.keys(data).filter((k) => k !== "id" && data[k] !== undefined);
      if (!cols.length) return;
      const sets = cols.map((c, i) => ident(table, c) + " = $" + (i + 2));
      await q(`update ${tbl(table)} set ${sets.join(", ")} where "id" = $1`, [id, ...cols.map((c) => data[c])]);
    },
    async remove(table, id) {
      await q(`delete from ${tbl(table)} where "id" = $1`, [id]);
    },
    async uploadMedia(key, bytes, contentType) {
      if (!s3 || !bucket || !base) throw new Error("Image uploads need S3_BUCKET (and MEDIA_BASE_URL or S3_REGION) set.");
      await s3.send(
        new PutObjectCommand({ Bucket: bucket, Key: key, Body: bytes, ContentType: contentType, CacheControl: "public, max-age=31536000, immutable" }),
      );
      return `${base}/${key}`;
    },
    mediaHost() {
      return base ? new URL(base).host : null;
    },
  };
}
