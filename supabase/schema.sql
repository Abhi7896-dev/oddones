-- ============================================================================
-- ODD ON≡ — Complete End-to-End Supabase Schema & Row-Level Security (RLS)
-- Run this entire script in your Supabase SQL Editor (Dashboard -> SQL Editor)
-- ============================================================================

-- 1. PRODUCTS TABLE (Originals, Specials, Locking, Tags, Clicks)
create table if not exists public.products (
  id text primary key,
  name text not null,
  subtitle text default '',
  category text not null check (category in ('originals', 'specials')),
  garment_type text not null default 'hoodie',
  collection text default 'cycle-iv',
  price numeric not null default 0,
  price_inr numeric not null default 0,
  price_eur numeric default 0,
  price_gbp numeric default 0,
  edition text default 'DROP 001',
  badge text default 'ACTIVE',
  show_tag boolean default true,
  is_locked boolean default false,
  click_count integer default 0,
  mill text default 'Mumbai, India',
  fabric text default '',
  weight text default '',
  cut text default '',
  description text default '',
  primary_image text not null,
  secondary_image text,
  detail_image text,
  swatches jsonb default '[]'::jsonb,
  sizes jsonb default '[]'::jsonb,
  sartorial_details jsonb default '[]'::jsonb,
  allocation_total integer default 10,
  allocation_remaining integer default 10,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products add column if not exists show_tag boolean default true;
alter table public.products add column if not exists is_locked boolean default false;
alter table public.products add column if not exists click_count integer default 0;

-- 2. UPCOMING DROPS (Coming Soon Page)
create table if not exists public.upcoming_drops (
  id text primary key,
  code text not null default 'CYCLE V · 01',
  line text not null default 'Odd Ones Specials',
  title text not null,
  window_label text not null default 'Winter 2026',
  material text default '',
  allocation text default 'Limited Run',
  image text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 3. SITE SETTINGS (CMS Copy, Hero, Posters, Membership Tiers)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- 4. INTEREST SUBMISSIONS (Pre-order & Specials "Show Interest" leads)
create table if not exists public.interest_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  category text not null,
  product_name text,
  size text,
  swatch text,
  message text,
  source text default 'landing',
  status text default 'new',
  created_at timestamptz default now()
);

-- 5. ORDERS (Cash on Delivery Only + Tracking)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_ref text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text not null,
  address text not null,
  landmark text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'India',
  instructions text,
  items jsonb not null default '[]'::jsonb,
  total_amount numeric not null default 0,
  currency text not null default 'INR',
  payment_method text not null default 'COD',
  status text not null default 'Confirmed (COD)',
  tracking_number text,
  carrier text default 'Blue Dart Express',
  current_location text default 'Mumbai Dispatch Hub',
  eta text default '2–4 Business Days',
  created_at timestamptz default now()
);

alter table public.orders add column if not exists tracking_number text;
alter table public.orders add column if not exists carrier text default 'Blue Dart Express';
alter table public.orders add column if not exists current_location text default 'Mumbai Dispatch Hub';
alter table public.orders add column if not exists eta text default '2–4 Business Days';

-- 6. SUPPORT MESSAGES
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  name text not null,
  email text,
  phone text,
  message text not null,
  status text default 'open',
  created_at timestamptz default now()
);

-- 7. PROFILES (Active Logged-In Users & Membership Tier)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  tier_code text default 'PRIVE',
  measurements jsonb default '{"neck":16.5,"chest":42,"shoulder":19,"sleeve":34.5,"waist":33,"inseam":32}'::jsonb,
  last_seen_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles add column if not exists tier_code text default 'PRIVE';
alter table public.profiles add column if not exists last_seen_at timestamptz default now();

-- 8. ANALYTICS EVENTS (Product Clicks, Page Views, Logins)
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  target_id text,
  target_label text,
  user_id uuid references auth.users(id) on delete set null,
  meta jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- Enable RLS on all public tables
alter table public.products enable row level security;
alter table public.upcoming_drops enable row level security;
alter table public.site_settings enable row level security;
alter table public.interest_submissions enable row level security;
alter table public.orders enable row level security;
alter table public.support_messages enable row level security;
alter table public.profiles enable row level security;
alter table public.analytics_events enable row level security;

create or replace function public.is_odd_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- PRODUCTS POLICIES
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products for select
  to anon, authenticated
  using (is_active = true or public.is_odd_admin());

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (public.is_odd_admin());

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (public.is_odd_admin());

-- UPCOMING DROPS POLICIES
drop policy if exists "Public can view upcoming drops" on public.upcoming_drops;
create policy "Public can view upcoming drops"
  on public.upcoming_drops for select
  to anon, authenticated
  using (is_active = true or public.is_odd_admin());

drop policy if exists "Admins manage upcoming drops" on public.upcoming_drops;
create policy "Admins manage upcoming drops"
  on public.upcoming_drops for all
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

-- SITE SETTINGS POLICIES
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins manage site settings" on public.site_settings;
create policy "Admins manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

-- INTEREST SUBMISSIONS POLICIES
drop policy if exists "Anyone can submit interest" on public.interest_submissions;
create policy "Anyone can submit interest"
  on public.interest_submissions for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can view interest submissions" on public.interest_submissions;
create policy "Admins can view interest submissions"
  on public.interest_submissions for select
  to authenticated
  using (public.is_odd_admin());

drop policy if exists "Admins can update interest submissions" on public.interest_submissions;
create policy "Admins can update interest submissions"
  on public.interest_submissions for update
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

-- ORDERS POLICIES
drop policy if exists "Anyone can create COD order" on public.orders;
create policy "Anyone can create COD order"
  on public.orders for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Public can track order by ref" on public.orders;
create policy "Public can track order by ref"
  on public.orders for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders"
  on public.orders for update
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

-- SUPPORT MESSAGES POLICIES
drop policy if exists "Anyone can send support message" on public.support_messages;
create policy "Anyone can send support message"
  on public.support_messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can view support messages" on public.support_messages;
create policy "Admins can view support messages"
  on public.support_messages for select
  to authenticated
  using (public.is_odd_admin());

drop policy if exists "Admins can update support messages" on public.support_messages;
create policy "Admins can update support messages"
  on public.support_messages for update
  to authenticated
  using (public.is_odd_admin())
  with check (public.is_odd_admin());

-- PROFILES POLICIES
drop policy if exists "Users view own profile or admin views all" on public.profiles;
create policy "Users view own profile or admin views all"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or public.is_odd_admin());

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Users or admin can update profile" on public.profiles;
create policy "Users or admin can update profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id or public.is_odd_admin())
  with check ((select auth.uid()) = id or public.is_odd_admin());

-- ANALYTICS EVENTS POLICIES
drop policy if exists "Anyone can log analytics events" on public.analytics_events;
create policy "Anyone can log analytics events"
  on public.analytics_events for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read analytics events" on public.analytics_events;
create policy "Admins can read analytics events"
  on public.analytics_events for select
  to authenticated
  using (public.is_odd_admin());

create or replace function public.increment_product_click(p_id text)
returns void
language plpgsql
security definer
as $$
begin
  update public.products
  set click_count = coalesce(click_count, 0) + 1
  where id = p_id;
end;
$$;
