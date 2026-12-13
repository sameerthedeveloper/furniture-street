import "server-only";
import { cache } from "react";
import type { AskRow, CmsProvider, FaqRow, ProductRow, SettingsRow, SiteContent } from "./types";
import { rowsToContent } from "./mapping";
import { supabaseProvider } from "./supabase";
import { postgresProvider } from "./postgres";
import { staticProvider } from "./static";
import { staticContent } from "@/lib/shop";

let provider: CmsProvider | null = null;

/**
 * Picks the storage backend from env vars.
 *  CMS_PROVIDER=supabase  -> SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY
 *  CMS_PROVIDER=postgres  -> DATABASE_URL (Amazon RDS, Aurora, or any Postgres) + S3 for images
 * Without CMS_PROVIDER it uses whichever set of vars is present, else the built-in starter content.
 */
export function getProvider(): CmsProvider {
  if (provider) return provider;
  const want = process.env.CMS_PROVIDER;
  const sbUrl = process.env.SUPABASE_URL;
  const sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const dbUrl = process.env.DATABASE_URL;
  if ((want === "supabase" || !want) && sbUrl && sbKey) provider = supabaseProvider(sbUrl, sbKey);
  else if ((want === "postgres" || want === "aws" || !want) && dbUrl) provider = postgresProvider(dbUrl);
  else provider = staticProvider;
  return provider;
}

export async function readAll(p = getProvider()) {
  const [settings, products, faqs, asks] = await Promise.all([
    p.findBy("shop_settings", "id", 1) as Promise<SettingsRow | null>,
    p.list("products", "sort") as Promise<ProductRow[]>,
    p.list("faqs", "sort") as Promise<FaqRow[]>,
    p.list("common_asks", "sort") as Promise<AskRow[]>,
  ]);
  return { settings, products, faqs, asks };
}

/** What the public site shows. Never throws: a database hiccup falls back to the starter content. */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const p = getProvider();
  if (p.kind === "static") return staticContent;
  try {
    const { settings, products, faqs, asks } = await readAll(p);
    return rowsToContent(settings, products, faqs, asks);
  } catch (e) {
    console.error("CMS read failed, showing starter content:", e);
    return staticContent;
  }
});
