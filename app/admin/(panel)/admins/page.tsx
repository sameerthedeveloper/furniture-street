import { getProvider } from "@/lib/cms";
import type { AdminRow } from "@/lib/cms/types";
import { requireAdmin } from "@/lib/admin/session";
import { addAdmin, changePassword, removeAdmin } from "@/lib/admin/actions";
import { ActionForm, ConfirmButton } from "@/components/admin/ActionForm";
import { Badge, Card, Field, PageTitle } from "@/components/admin/ui";

const when = (s: string | null) =>
  s ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(s)) : "Never";

export default async function Admins() {
  const me = await requireAdmin();
  const rows = (await getProvider().list("admins", "email")) as AdminRow[];

  return (
    <>
      <PageTitle title="Admins" intro="People who can sign in here and change the site." />
      <ul className="overflow-hidden rounded-[20px] border border-line bg-paper">
        {rows.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center gap-3 border-b border-line p-4 last:border-0">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-medium">
                {a.email} {a.id === me.id && <Badge>You</Badge>}
              </p>
              <p className="text-[0.8125rem] text-soft">Last sign in: {when(a.last_login_at)}</p>
            </div>
            {a.id !== me.id && (
              <form action={removeAdmin}>
                <input type="hidden" name="id" value={a.id} />
                <ConfirmButton
                  label="Remove"
                  question={`Remove ${a.email}? They'll be signed out and can't sign in again.`}
                  className="rounded-full px-3 py-1.5 text-[0.875rem] text-[#b00020] hover:bg-mist"
                />
              </form>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Add an admin">
          <ActionForm action={addAdmin} submit="Add admin">
            <div className="space-y-4">
              <Field label="Email" name="email" type="email" required autoComplete="off" />
              <Field label="Starting password" name="password" type="password" required autoComplete="new-password" hint="12+ characters. Share it with them privately; they can change it after signing in." />
            </div>
          </ActionForm>
        </Card>
        <Card title="Change your password">
          <ActionForm action={changePassword} submit="Change password">
            <div className="space-y-4">
              <Field label="Current password" name="current" type="password" required autoComplete="current-password" />
              <Field label="New password" name="next" type="password" required autoComplete="new-password" hint="12+ characters." />
            </div>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
