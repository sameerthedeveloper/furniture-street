import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/session";
import { logout } from "@/lib/admin/actions";
import { getProvider } from "@/lib/cms";
import { Badge } from "@/components/admin/ui";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = { title: "Furniture Street admin" };
export const dynamic = "force-dynamic";

const PROVIDER_LABEL = { supabase: "Supabase", postgres: "AWS / Postgres", static: "Not connected" } as const;

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await requireAdmin();
  const kind = getProvider().kind;

  return (
    <div className="min-h-dvh bg-mist text-ink">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[72rem] items-center justify-between gap-4 px-5 py-3">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="text-[1.0625rem] font-semibold tracking-tight">Furniture Street</span>
            <span className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-mute">Admin</span>
          </Link>
          <div className="flex items-center gap-3 text-[0.8125rem]">
            <Badge tone={kind === "static" ? "warn" : "neutral"}>{PROVIDER_LABEL[kind]}</Badge>
            <span className="hidden text-soft sm:inline">{me.email}</span>
            <form action={logout}>
              <button type="submit" className="rounded-full px-3 py-1.5 text-ink hover:bg-mist">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[72rem] gap-6 px-5 py-8 md:grid-cols-[13rem_1fr]">
        <AdminNav />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
