import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CmsProvider, RowOf, TableName } from "./types";

const BUCKET = process.env.SUPABASE_MEDIA_BUCKET || "media";

export function supabaseProvider(url: string, serviceKey: string): CmsProvider {
  // Service key stays on the server: every read and write goes through server code.
  const db: SupabaseClient = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const fail = (what: string, e: { message: string } | null) => {
    if (e) throw new Error(`Supabase ${what}: ${e.message}`);
  };

  return {
    kind: "supabase",
    readOnly: false,
    async list<T extends TableName>(table: T, orderBy?: string) {
      let q = db.from(table).select("*");
      if (orderBy) q = q.order(orderBy, { ascending: true });
      const { data, error } = await q;
      fail(`list ${table}`, error);
      return (data ?? []) as RowOf<T>[];
    },
    async findBy<T extends TableName>(table: T, column: string, value: string | number) {
      const { data, error } = await db.from(table).select("*").eq(column, value).maybeSingle();
      fail(`find ${table}`, error);
      return (data ?? null) as RowOf<T> | null;
    },
    async upsert<T extends TableName>(table: T, row: Partial<RowOf<T>>) {
      const { data, error } = await db.from(table).upsert(row as Record<string, unknown>, { onConflict: "id" }).select("*").single();
      fail(`save ${table}`, error);
      return data as RowOf<T>;
    },
    async update(table, id, patch) {
      const { error } = await db.from(table).update(patch as Record<string, unknown>).eq("id", id);
      fail(`update ${table}`, error);
    },
    async remove(table, id) {
      const { error } = await db.from(table).delete().eq("id", id);
      fail(`delete ${table}`, error);
    },
    async uploadMedia(key, bytes, contentType) {
      const { error } = await db.storage.from(BUCKET).upload(key, bytes, { contentType, upsert: false, cacheControl: "31536000" });
      fail("upload", error);
      return db.storage.from(BUCKET).getPublicUrl(key).data.publicUrl;
    },
    mediaHost() {
      return new URL(url).host;
    },
  };
}
