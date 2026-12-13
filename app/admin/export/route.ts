import { currentAdmin } from "@/lib/admin/session";
import { buildBundle, bundleToSql } from "@/lib/admin/transfer";
import { cmsEnabled, getProvider } from "@/lib/cms";

export const dynamic = "force-dynamic";

// Signed-in admins only: downloads every piece of site content (not admin accounts).
export async function GET(req: Request) {
  if (!cmsEnabled()) return new Response("Not found.", { status: 404 });
  if (!(await currentAdmin())) return new Response("Sign in first.", { status: 401 });
  const bundle = await buildBundle(getProvider());
  const stamp = bundle.exported_at.slice(0, 10);
  const asSql = new URL(req.url).searchParams.get("format") === "sql";
  const body = asSql ? bundleToSql(bundle) : JSON.stringify(bundle, null, 2);
  return new Response(body, {
    headers: {
      "Content-Type": asSql ? "application/sql; charset=utf-8" : "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="furniture-street-cms-${stamp}.${asSql ? "sql" : "json"}"`,
      "Cache-Control": "no-store",
    },
  });
}
