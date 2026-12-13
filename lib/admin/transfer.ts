import "server-only";
import { readAll } from "@/lib/cms";
import { COLUMNS, type AskRow, type CmsProvider, type FaqRow, type ProductRow, type SettingsRow, type TableName } from "@/lib/cms/types";
import { FormError, sniffImage } from "./validate";

// One file that carries every piece of site content from one backend to another
// (Supabase -> AWS, or back). Admin accounts are left out on purpose: password
// hashes shouldn't sit in a download, so admins are added again on the new backend.

export type Bundle = {
  format: "furniture-street-cms";
  version: 1;
  exported_at: string;
  source: string;
  shop_settings: SettingsRow | null;
  products: ProductRow[];
  faqs: FaqRow[];
  common_asks: AskRow[];
};

export async function buildBundle(p: CmsProvider): Promise<Bundle> {
  const { settings, products, faqs, asks } = await readAll(p);
  return {
    format: "furniture-street-cms",
    version: 1,
    exported_at: new Date().toISOString(),
    source: p.kind,
    shop_settings: settings,
    products,
    faqs,
    common_asks: asks,
  };
}

// ---------- SQL dump, for loading straight into RDS with psql ----------

function lit(v: unknown): string {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (v instanceof Date) return `'${v.toISOString()}'`;
  if (Array.isArray(v)) return v.length ? `array[${v.map(lit).join(", ")}]::text[]` : "'{}'::text[]";
  return `'${String(v).replaceAll("'", "''")}'`;
}

function insert(table: TableName, row: Record<string, unknown>) {
  const cols = (COLUMNS[table] as string[]).filter((c) => row[c] !== undefined);
  const sets = cols.filter((c) => c !== "id").map((c) => `"${c}" = excluded."${c}"`);
  return `insert into "${table}" (${cols.map((c) => `"${c}"`).join(", ")}) values (${cols
    .map((c) => lit(row[c]))
    .join(", ")}) on conflict ("id") do update set ${sets.join(", ")};`;
}

export function bundleToSql(b: Bundle) {
  const out = [
    `-- Furniture Street CMS content, exported ${b.exported_at} from ${b.source}.`,
    "-- Run the schema migration first (supabase/migrations/20261213000000_cms_schema.sql), then this file.",
    "begin;",
  ];
  if (b.shop_settings) out.push(insert("shop_settings", b.shop_settings));
  for (const r of b.products) out.push(insert("products", r));
  for (const r of b.faqs) out.push(insert("faqs", r));
  out.push("delete from common_asks;");
  for (const r of b.common_asks) out.push(insert("common_asks", r));
  out.push("commit;", "");
  return out.join("\n");
}

// ---------- import ----------

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function pick<T extends TableName>(table: T, raw: unknown) {
  if (!isObj(raw)) throw new FormError(`The file has a broken ${table} entry.`);
  const row: Record<string, unknown> = {};
  for (const c of COLUMNS[table] as string[]) if (c in raw) row[c] = raw[c];
  if (table !== "shop_settings" && (typeof row.id !== "string" || !uuid.test(row.id))) {
    throw new FormError(`A ${table} entry in the file has no valid id.`);
  }
  return row;
}

export function parseBundle(raw: string): Bundle {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new FormError("That file isn't valid JSON.");
  }
  if (!isObj(data) || data.format !== "furniture-street-cms" || data.version !== 1) {
    throw new FormError("That isn't a Furniture Street CMS export.");
  }
  const arr = (k: string) => {
    const v = data[k];
    if (!Array.isArray(v) || v.length > 500) throw new FormError(`The file's ${k} list is missing or too long.`);
    return v;
  };
  return {
    format: "furniture-street-cms",
    version: 1,
    exported_at: String(data.exported_at ?? ""),
    source: String(data.source ?? ""),
    shop_settings: data.shop_settings ? (pick("shop_settings", data.shop_settings) as SettingsRow) : null,
    products: arr("products").map((r) => pick("products", r) as ProductRow),
    faqs: arr("faqs").map((r) => pick("faqs", r) as FaqRow),
    common_asks: arr("common_asks").map((r) => pick("common_asks", r) as AskRow),
  };
}

// Only images that came from our own media storage get copied. Anything else
// (stock photo links, for example) is left pointing where it was.
const COPYABLE = [/\.supabase\.co$/i, /\.amazonaws\.com$/i, /\.cloudfront\.net$/i];

async function copyImage(p: CmsProvider, src: string) {
  const u = new URL(src);
  if (u.protocol !== "https:" || !COPYABLE.some((r) => r.test(u.hostname))) return src;
  if (u.host === p.mediaHost()) return src;
  const res = await fetch(u, { redirect: "error", signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  const { type, ext } = sniffImage(bytes);
  const name = u.pathname.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") || crypto.randomUUID();
  return p.uploadMedia(`products/${name}.${ext}`, bytes, type);
}

export async function importBundle(p: CmsProvider, b: Bundle, opts: { copyImages: boolean }) {
  const failedCopies: string[] = [];
  let copied = 0;
  if (b.shop_settings) await p.upsert("shop_settings", { ...b.shop_settings, id: 1 });
  // The backup replaces the lists: rows that aren't in it go first. This also clears the starter rows
  // that db:setup adds to a new database, whose ids differ but slugs match.
  if (b.products.length) {
    const keep = new Set(b.products.map((r) => r.id));
    for (const old of (await p.list("products")) as ProductRow[]) if (!keep.has(old.id)) await p.remove("products", old.id);
  }
  if (b.faqs.length) {
    const keep = new Set(b.faqs.map((r) => r.id));
    for (const old of (await p.list("faqs")) as FaqRow[]) if (!keep.has(old.id)) await p.remove("faqs", old.id);
  }
  for (const row of b.products) {
    let image = row.image_url;
    if (opts.copyImages) {
      try {
        const next = await copyImage(p, image);
        if (next !== image) copied++;
        image = next;
      } catch {
        failedCopies.push(row.name);
      }
    }
    await p.upsert("products", { ...row, image_url: image });
  }
  for (const row of b.faqs) await p.upsert("faqs", row);
  if (b.common_asks.length) {
    for (const old of (await p.list("common_asks")) as AskRow[]) await p.remove("common_asks", old.id);
    for (const row of b.common_asks) await p.upsert("common_asks", row);
  }
  let msg = `Imported ${b.products.length} pieces, ${b.faqs.length} questions and the shop details.`;
  if (opts.copyImages) msg += ` Copied ${copied} photos into this storage.`;
  if (failedCopies.length) msg += ` Couldn't copy the photo for: ${failedCopies.join(", ")}; it still points at the old storage.`;
  return msg;
}
