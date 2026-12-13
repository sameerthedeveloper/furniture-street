import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { Field, Notice } from "@/components/admin/ui";
import { login } from "@/lib/admin/actions";
import { currentAdmin, sessionConfigured } from "@/lib/admin/session";
import { getProvider } from "@/lib/cms";

export const metadata: Metadata = { title: "Sign in | Furniture Street admin" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");
  const p = getProvider();
  const ready = !p.readOnly && sessionConfigured();

  return (
    <main className="grid min-h-dvh place-items-center bg-mist px-5 py-16">
      <div className="w-full max-w-sm">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-mute">Furniture Street</p>
        <h1 className="mt-2 text-[2rem] font-semibold tracking-tight">Admin sign in</h1>
        <div className="mt-8 rounded-[24px] bg-paper p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          {!ready && (
            <Notice tone="warn">
              {p.readOnly
                ? "No database is connected yet. Add the Supabase (or AWS) settings to the server, then come back."
                : "ADMIN_SESSION_SECRET isn't set on the server yet."}
            </Notice>
          )}
          <ActionForm action={login} submit="Sign in">
            <div className="space-y-4">
              <Field label="Email" name="email" type="email" autoComplete="username" required />
              <Field label="Password" name="password" type="password" autoComplete="current-password" required />
            </div>
          </ActionForm>
        </div>
        <p className="mt-6 text-center text-[0.75rem] text-mute">
          <a href="/" className="hover:text-ink">
            Back to the site
          </a>
        </p>
      </div>
    </main>
  );
}
