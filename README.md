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
  (phone, address, hours, Google rating), admins, and backup / move to AWS.
- Storage sits behind `lib/cms` (`supabase` or `postgres` provider), picked by env vars.
  With none set, the site shows the starter content in `lib/shop.ts`.
- If the database can't be reached, the site falls back to the starter content instead of failing.
- Saves refresh the home page straight away; it also refreshes itself every 5 minutes.

### Set up on Supabase

1. Apply the migrations in `supabase/migrations/` in order (schema, photo bucket, starter content).
2. In Vercel set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (secret key) and
   `ADMIN_SESSION_SECRET` (32+ random characters, e.g. `openssl rand -base64 48`). Redeploy.
3. Create the first admin: `npm run admin:create -- you@example.com`, then run the printed SQL
   in the Supabase SQL editor. Further admins can be added from the panel.

Security: the secret key only lives on the server. Tables have row level security: the public can
read published content, nobody can read `admins` through the API, and all writes go through
signed-in server actions. Logins lock for 15 minutes after 5 wrong passwords. Uploaded files are
checked by their bytes (JPEG, PNG, WebP, AVIF, 4 MB max).

### Move to AWS

See [docs/AWS-MIGRATION.md](docs/AWS-MIGRATION.md). In short: download the JSON backup in the
panel, create the tables on RDS, switch the env vars, import the backup with photo copying on.

## Before launch

- Replace the Unsplash stock photos with the shop's own product photos (from the admin panel).
- Confirm phone, hours and services with the owner.
- Remove the noindex settings (`app/layout.tsx`, `next.config.ts`, `app/robots.ts`) and the concept note in the footer.
