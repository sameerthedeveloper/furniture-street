import { getProvider } from "@/lib/cms";
import { importData } from "@/lib/admin/actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { Badge, Card, Check, PageTitle, btnDark, btnLight } from "@/components/admin/ui";

// Shows only whether each setting is present, never its value.
const has = (k: string) => Boolean(process.env[k]);

const AWS_VARS = [
  { key: "DATABASE_URL", what: "Postgres connection to Amazon RDS or Aurora" },
  { key: "DATABASE_CA_CERT", what: "RDS certificate bundle, so the connection is verified" },
  { key: "S3_BUCKET", what: "S3 bucket for uploaded photos" },
  { key: "S3_REGION", what: "Bucket region, e.g. ap-south-1 (Mumbai)" },
  { key: "S3_ACCESS_KEY_ID", what: "Access key for an IAM user that can only write to that bucket" },
  { key: "S3_SECRET_ACCESS_KEY", what: "Its secret" },
  { key: "MEDIA_BASE_URL", what: "CloudFront (or bucket) address photos are served from" },
];

export default function Migrate() {
  const p = getProvider();
  const onAws = p.kind === "postgres";

  return (
    <>
      <PageTitle
        title="Backup & AWS"
        intro="Download everything the site shows, and move it between Supabase and AWS without retyping anything."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Download a backup">
          <p className="text-[0.9375rem] text-soft">
            Every piece, question and shop detail, from {onAws ? "AWS" : p.kind === "supabase" ? "Supabase" : "the starter content"}.
            Admin accounts aren&apos;t included, so no password data leaves the database.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/admin/export" className={btnDark}>
              Download JSON
            </a>
            <a href="/admin/export?format=sql" className={btnLight}>
              Download SQL
            </a>
          </div>
          <p className="mt-3 text-[0.75rem] text-mute">JSON imports on this page. SQL loads straight into RDS with psql.</p>
        </Card>

        <Card title="Import a backup">
          <p className="text-[0.9375rem] text-soft">
            Loads a JSON backup into the {onAws ? "AWS" : "current"} database. It replaces the furniture, questions, common asks and shop details here with the backup's. Admin accounts stay as they are.
          </p>
          <ActionForm action={importData} submit="Import" className="mt-4">
            <div className="space-y-4">
              <input
                type="file"
                name="bundle"
                accept="application/json,.json"
                required
                className="block w-full text-[0.8125rem] file:mr-3 file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-2 file:text-ink"
              />
              <Check label="Copy uploaded photos into this storage" name="copy_images" defaultChecked />
            </div>
          </ActionForm>
        </Card>
      </div>

      <Card title="Moving to AWS" className="mt-6">
        <ol className="list-decimal space-y-2 pl-5 text-[0.9375rem] leading-snug">
          <li>On this panel (still on Supabase), download the JSON backup.</li>
          <li>
            In AWS (Mumbai region), create an RDS Postgres database and an S3 bucket, ideally behind CloudFront. With RDS in{" "}
            <code className="rounded bg-mist px-1.5 py-0.5 text-[0.8125rem]">.env.local</code>, run{" "}
            <code className="rounded bg-mist px-1.5 py-0.5 text-[0.8125rem]">npm run db:setup</code>.
          </li>
          <li>
            In Vercel, set <code className="rounded bg-mist px-1.5 py-0.5 text-[0.8125rem]">CMS_PROVIDER=postgres</code> and the settings below,
            then redeploy.
          </li>
          <li>
            Add yourself as an admin on RDS with{" "}
            <code className="rounded bg-mist px-1.5 py-0.5 text-[0.8125rem]">npm run admin:create -- you@example.com --apply</code>, sign in,
            and import the backup here with ‘Copy uploaded photos’ ticked.
          </li>
          <li>Check the site, then pause the Supabase project.</li>
        </ol>
        <p className="mt-3 text-[0.75rem] text-mute">Full guide with costs and IAM policy: docs/AWS-MIGRATION.md in the repo.</p>
        <h3 className="mt-6 text-[0.9375rem] font-semibold">AWS settings on this server</h3>
        <ul className="mt-2 divide-y divide-line rounded-xl border border-line">
          {AWS_VARS.map((v) => (
            <li key={v.key} className="flex items-center justify-between gap-4 px-4 py-2.5 text-[0.875rem]">
              <span>
                <code className="font-mono text-[0.8125rem]">{v.key}</code>
                <span className="block text-[0.75rem] text-mute">{v.what}</span>
              </span>
              <Badge tone={has(v.key) ? "dark" : "neutral"}>{has(v.key) ? "Set" : "Not set"}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
