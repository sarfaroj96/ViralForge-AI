-- ViralForge AI — initial schema (Phase 2 cloud storage)
-- Run in Supabase SQL editor or via `supabase db push`.
-- Every table has Row Level Security: users only access their own rows.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text default '',
  niche text default '',
  platform text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.saved_content (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  content_type text not null,
  title text not null,
  content text not null,
  platform text default '',
  tags text[] not null default '{}',
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.competitors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  platform text not null,
  profile_url text default '',
  username text not null,
  display_name text default '',
  niche text default '',
  notes text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.competitor_posts (
  id uuid primary key default gen_random_uuid(),
  competitor_id uuid not null references public.competitors (id) on delete cascade,
  post_url text default '',
  title text not null,
  published_at timestamptz,
  views bigint,
  likes bigint,
  comments bigint,
  metrics_source text not null default 'manual', -- manual | api (never invented)
  content_summary text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.content_calendar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  title text not null,
  content text default '',
  platform text default '',
  status text not null default 'Idea'
    check (status in ('Idea', 'Researching', 'Ready', 'Scheduled', 'Published')),
  scheduled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_generation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  tool_type text not null,
  input_data jsonb not null default '{}',
  output_data jsonb not null default '{}',
  provider text not null default 'demo', -- demo | gemini | openai
  model text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.integrations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  provider text not null,
  integration_status text not null default 'not_connected',
  configuration_metadata jsonb not null default '{}', -- never store raw API keys here
  created_at timestamptz not null default now(),
  unique (user_id, provider)
);

create index if not exists idx_projects_user on public.projects (user_id);
create index if not exists idx_saved_user on public.saved_content (user_id, content_type);
create index if not exists idx_competitors_user on public.competitors (user_id);
create index if not exists idx_competitor_posts_competitor on public.competitor_posts (competitor_id);
create index if not exists idx_calendar_user_date on public.content_calendar (user_id, scheduled_at);
create index if not exists idx_history_user on public.ai_generation_history (user_id, created_at desc);

-- Row Level Security -------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.saved_content enable row level security;
alter table public.competitors enable row level security;
alter table public.competitor_posts enable row level security;
alter table public.content_calendar enable row level security;
alter table public.ai_generation_history enable row level security;
alter table public.integrations enable row level security;

create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "own projects" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own saved content" on public.saved_content
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own competitors" on public.competitors
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own competitor posts" on public.competitor_posts
  for all using (
    exists (select 1 from public.competitors c
            where c.id = competitor_id and c.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.competitors c
            where c.id = competitor_id and c.user_id = auth.uid())
  );

create policy "own calendar" on public.content_calendar
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own history" on public.ai_generation_history
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own integrations" on public.integrations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
