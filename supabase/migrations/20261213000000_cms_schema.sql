-- Furniture Street CMS schema.
-- Plain Postgres (13+): runs on Supabase and, unchanged, on Amazon RDS / Aurora Postgres.
-- Supabase-only parts (row level security for its API roles) are skipped where those roles don't exist.

create table if not exists shop_settings (
  id smallint primary key default 1 check (id = 1),
  name text not null,
  name_ta text,
  phone_display text not null,
  phone_e164 text not null check (phone_e164 ~ '^\+?[0-9]{6,15}$'),
  address_lines text[] not null default '{}',
  address_lines_ta text[],
  open_time text not null check (open_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  close_time text not null check (close_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  hours_label text not null,
  hours_label_ta text,
  rating_score double precision check (rating_score between 0 and 5),
  rating_count integer check (rating_count >= 0),
  rating_count_label text,
  lat double precision,
  lng double precision,
  maps_url text,
  directions_url text,
  map_embed_url text,
  updated_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  line text not null default '',
  ask text not null default '',
  name_ta text,
  line_ta text,
  ask_ta text,
  image_url text not null,
  image_alt text not null default '',
  image_credit text,
  image_credit_url text,
  sort integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_sort_idx on products (sort);

create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  question_ta text,
  answer_ta text,
  sort integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists faqs_sort_idx on faqs (sort);

create table if not exists common_asks (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  label_ta text,
  sort integer not null default 0
);

-- Admin sign-in lives in our own table (not Supabase Auth) so it moves to AWS as a plain table copy.
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email)),
  password_hash text not null,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  last_login_at timestamptz,
  created_at timestamptz not null default now()
);

-- Supabase exposes tables through its API as "anon" and "authenticated".
-- Lock that down: the public may read published content, nobody may read admins,
-- and only the server (service role, which bypasses RLS) writes anything.
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    alter table shop_settings enable row level security;
    alter table products enable row level security;
    alter table faqs enable row level security;
    alter table common_asks enable row level security;
    alter table admins enable row level security;

    drop policy if exists "public read settings" on shop_settings;
    create policy "public read settings" on shop_settings for select to anon, authenticated using (true);
    drop policy if exists "public read visible products" on products;
    create policy "public read visible products" on products for select to anon, authenticated using (visible);
    drop policy if exists "public read visible faqs" on faqs;
    create policy "public read visible faqs" on faqs for select to anon, authenticated using (visible);
    drop policy if exists "public read asks" on common_asks;
    create policy "public read asks" on common_asks for select to anon, authenticated using (true);

    revoke all on admins from anon, authenticated;
  end if;
end
$$;
