# Furniture Street — concept website

Concept site for Furniture Street, a furniture showroom in Manali, Chennai.
Built by Sameer as a pitch. Not the shop's official website: every page is `noindex`
(metadata, `X-Robots-Tag` header and `robots.txt`) until the owner approves it.

Stack: Next.js (App Router, TypeScript), Tailwind CSS v4, Motion, with a CMS on Supabase that
can move to AWS (RDS + S3).

```bash
npm install
cp .env.example .env.local   # fill in, or leave empty to run on the starter content
npm run dev
```

## CMS

- Admin panel at `/admin`: furniture (photos, order, hide/show), questions, shop details
  (phone, address, hours, Google rating), admins, and backup / move between Supabase and AWS.
- Storage sits behind `lib/cms`: a `supabase` provider (Supabase database + Storage) or a
  `postgres` provider (Amazon RDS / Aurora + S3). Same tables, same panel.
- **Off by default.** Until `CMS_ENABLED=true`, the site shows the starter content in `lib/shop.ts`
  and every `/admin` address is a 404, whatever else is set. Turn it on only after setup below.
- If the database can't be reached, the site falls back to the starter content instead of failing.
- Saves refresh the home page straight away; it also refreshes itself every 5 minutes.

Scripts (read `.env.local`):

| Command | Does |
| --- | --- |
| `npm run db:setup` | Creates the tables and starter content (safe to run again; `-- --dry-run` to preview) |
| `npm run admin:create -- you@example.com --apply` | Adds or resets an admin (without `--apply` it prints SQL instead) |
| `npm run cms:check` | Checks the settings, database and photo storage; prints no secret values |

### Connect Supabase

1. Create a project. In `.env.local` put `SETUP_DATABASE_URL` (Project > Connect > connection
   string), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (secret key), `ADMIN_SESSION_SECRET`
   (`openssl rand -base64 48`) and `CMS_ENABLED=true`.
   (Or apply `supabase/migrations/` with `supabase db push` / the SQL editor instead of step 2.)
2. `npm run db:setup`, then `npm run admin:create -- you@example.com --apply`, then `npm run cms:check`.
3. In Vercel add `CMS_ENABLED=true`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`,
   `ADMIN_SESSION_SECRET`. Redeploy, sign in at `/admin/login`.

### Connect AWS

1. Create an RDS Postgres database and an S3 bucket (see [docs/AWS-MIGRATION.md](docs/AWS-MIGRATION.md)
   for the IAM policy and CloudFront). In `.env.local` put `DATABASE_URL`, `DATABASE_CA_CERT`, the
   `S3_*` settings, `MEDIA_BASE_URL`, `ADMIN_SESSION_SECRET`, `CMS_PROVIDER=postgres`, `CMS_ENABLED=true`.
2. `npm run db:setup` (skips the Supabase photo bucket), `npm run admin:create -- you@example.com --apply`,
   `npm run cms:check`.
3. Add the same settings in Vercel (not `SETUP_DATABASE_URL`). Redeploy.

Moving from one to the other later: download the JSON backup in the panel, run steps 1 and 2 on
the new backend, switch the Vercel settings, import the backup with photo copying on.

Turning it off again: remove `CMS_ENABLED` (or set it to false) in Vercel and redeploy. Nothing
in the database is touched.

Security: the secret key only lives on the server. On Supabase the tables have row level
security: the public can read published content, nobody can read `admins` through the API, and
all writes go through signed-in server actions. Logins lock for 15 minutes after 5 wrong
passwords. Uploaded files are checked by their bytes (JPEG, PNG, WebP, AVIF, 4 MB max).

## Before launch

- Replace the Unsplash stock photos with the shop's own product photos (from the admin panel).
- Confirm phone, hours and services with the owner.
- Remove the noindex settings (`app/layout.tsx`, `next.config.ts`, `app/robots.ts`) and the concept note in the footer.
