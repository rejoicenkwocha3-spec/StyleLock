-- Run once in Supabase Dashboard > SQL Editor. Auth tables already exist.
create table if not exists public.sl_brand_kits (
  user_id uuid primary key references auth.users on delete cascade,
  brand_name text not null default '',
  voice text not null default '',
  audience text not null default '',
  banned_words text not null default '',
  must_include text not null default '',
  updated_at timestamptz not null default now()
);
create table if not exists public.sl_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  kind text not null,
  prompt text not null,
  output text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.sl_subscriptions (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','pro','scale')),
  status text not null default 'active',
  updated_at timestamptz not null default now()
);
alter table public.sl_brand_kits enable row level security;
alter table public.sl_generations enable row level security;
alter table public.sl_subscriptions enable row level security;
create policy "own brand kit" on public.sl_brand_kits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own generations" on public.sl_generations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Users may read but never write their own plan; only the service role (verified payment) writes it.
create policy "read own subscription" on public.sl_subscriptions for select using (auth.uid() = user_id);
