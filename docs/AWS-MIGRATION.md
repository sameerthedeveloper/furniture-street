# Moving the Furniture Street CMS from Supabase to AWS

The site never talks to Supabase directly. Everything goes through `lib/cms`, which has two
storage providers:

| Provider | Database | Photos | Picked when |
| --- | --- | --- | --- |
| `supabase` | Supabase Postgres (via its API) | Supabase Storage, bucket `media` | `CMS_PROVIDER=supabase` |
| `postgres` | Any Postgres: Amazon RDS or Aurora | Amazon S3, optionally behind CloudFront | `CMS_PROVIDER=postgres` |

Both use the same tables (`supabase/migrations/20261213000000_cms_schema.sql`, plain Postgres 13+).
Admin sign-in uses the `admins` table with scrypt hashes, not Supabase Auth, so nothing about
sign-in changes when the database moves.

## What you need on AWS (Mumbai, `ap-south-1`)

1. **RDS for PostgreSQL** (16 or newer). A `db.t4g.micro` with 20 GB is enough for this site.
   Turn on "Require SSL". Note the endpoint, database name, user and password.
2. **S3 bucket**, e.g. `furniture-street-media`. Keep "Block all public access" on and serve it
   through **CloudFront** with Origin Access Control. (Or allow public read on `products/*` only.)
3. **IAM user** for the website with only this policy, and an access key for it:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject"],
         "Resource": "arn:aws:s3:::furniture-street-media/products/*"
       }
     ]
   }
   ```

4. Download the RDS CA bundle (`global-bundle.pem`) from the AWS docs, for `DATABASE_CA_CERT`.

Check current AWS pricing before creating anything: RDS, S3 and CloudFront all bill monthly once
the free tier ends.

## Steps

1. **Back up from Supabase.** Sign in at `/admin`, open *Backup & AWS*, click *Download JSON*.
   (Also download the SQL version if you'd rather load it with psql.)
2. **Create the tables on RDS.** Put `DATABASE_URL` and `DATABASE_CA_CERT` in `.env.local`, then:

   ```bash
   npm run db:setup
   ```

   It applies the migrations in order, skips the Supabase-only photo bucket, and is safe to run again.
3. **Add yourself as an admin on RDS:**

   ```bash
   npm run admin:create -- you@example.com --apply
   ```

   It asks for a password and saves only its hash. `npm run cms:check` then checks RDS and S3.
4. **Point Vercel at AWS.** In Vercel > Settings > Environment Variables set:
   `CMS_PROVIDER=postgres`, `DATABASE_URL`, `DATABASE_CA_CERT`, `S3_BUCKET`, `S3_REGION`,
   `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `MEDIA_BASE_URL` (the CloudFront address).
   Keep `ADMIN_SESSION_SECRET` and `CMS_ENABLED=true`. Redeploy.
5. **Import.** Sign in at `/admin` (now on AWS), open *Backup & AWS*, choose the JSON file, keep
   *Copy uploaded photos into this storage* ticked, and press *Import*. The import replaces the starter rows that setup added. Photos uploaded to
   Supabase are copied into S3 and their links rewritten. Stock photo links are left as they are.
6. **Check the site**, then pause the Supabase project. Keep it until you're sure.

Rolling back is the same in reverse: set `CMS_PROVIDER=supabase` again and redeploy. The JSON
import works in both directions.

## Notes

- Vercel functions open a small connection pool each (`max: 3`). If traffic grows, put
  **RDS Proxy** in front of the database.
- `DATABASE_SSL=no-verify` exists for testing only. Use `verify` with the CA bundle in production.
- Exports never include admin accounts, so no password hashes end up in a download.
