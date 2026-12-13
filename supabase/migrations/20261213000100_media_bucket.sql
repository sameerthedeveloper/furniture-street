-- Supabase only: public bucket for product photos uploaded from the admin panel.
-- On AWS the same job is done by an S3 bucket (see docs/AWS-MIGRATION.md).
-- Uploads happen server-side with the service role, so no write policy is needed for the public.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 4194304, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
