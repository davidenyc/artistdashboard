create extension if not exists "pgcrypto";

create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  release_link text not null,
  status text not null default 'draft' check (status in ('draft', 'generated', 'scheduled')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  song_id uuid not null references public.songs(id) on delete cascade,
  kind text not null check (kind in ('audio', 'coverArt', 'image', 'video')),
  label text not null,
  file_name text not null,
  file_path text not null,
  mime_type text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.generated_content (
  id uuid primary key default gen_random_uuid(),
  song_id uuid not null references public.songs(id) on delete cascade,
  concept_number integer not null,
  concept_title text not null,
  hook text not null,
  hooks jsonb not null default '[]'::jsonb,
  shot_idea text not null,
  shot_list jsonb not null default '[]'::jsonb,
  captions jsonb not null default '[]'::jsonb,
  hashtags text[] not null default '{}',
  posting_recommendation text not null default 'tiktok' check (posting_recommendation in ('tiktok', 'instagram_reel', 'youtube_short')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  song_id uuid not null references public.songs(id) on delete cascade,
  generated_content_id uuid not null references public.generated_content(id) on delete cascade,
  platform text not null check (platform in ('instagram_reel', 'tiktok', 'youtube_short')),
  scheduled_for timestamptz not null,
  status text not null default 'planned' check (status in ('planned', 'ready', 'posted')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.post_results (
  id uuid primary key default gen_random_uuid(),
  scheduled_post_id uuid not null references public.scheduled_posts(id) on delete cascade,
  views integer not null default 0,
  likes integer not null default 0,
  comments integer not null default 0,
  shares integer not null default 0,
  saves integer not null default 0,
  click_through_rate numeric(5,2) not null default 0,
  watch_time_seconds numeric(8,2) not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_assets_song_id on public.assets(song_id);
create index if not exists idx_generated_content_song_id on public.generated_content(song_id);
create index if not exists idx_scheduled_posts_song_id on public.scheduled_posts(song_id);
create index if not exists idx_post_results_scheduled_post_id on public.post_results(scheduled_post_id);

insert into storage.buckets (id, name, public)
values ('song-assets', 'song-assets', true)
on conflict (id) do nothing;
