-- DealFlow (딜플로우) Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor when connecting production DB

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  company_name text,
  plan text not null default 'free' check (plan in ('free', 'starter', 'pro')),
  created_at timestamptz not null default now()
);

create table if not exists public.price_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  unit_price integer not null default 0,
  unit_label text not null default '건',
  created_at timestamptz not null default now()
);

create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  slug text not null unique,
  title text not null,
  client_name text not null,
  client_email text,
  sender_name text not null default '딜플로우 스튜디오',
  summary text not null,
  timeline text not null,
  status text not null default 'sent' check (status in ('draft', 'sent', 'viewed', 'approved')),
  options jsonb not null default '[]'::jsonb,
  selected_option_id text,
  signature_data_url text,
  approved_by text,
  approved_at timestamptz,
  view_count integer not null default 0,
  last_viewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.deal_views (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references public.deals(id) on delete cascade,
  viewer_ip text,
  user_agent text,
  viewed_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.price_items enable row level security;
alter table public.deals enable row level security;
alter table public.deal_views enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can manage own price_items" on public.price_items
  for all using (auth.uid() = user_id);

create policy "Users can manage own deals" on public.deals
  for all using (auth.uid() = user_id);

create policy "Public can read shared deals by slug" on public.deals
  for select using (true);
