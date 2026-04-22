alter table public.generated_content
  add column if not exists hooks jsonb not null default '[]'::jsonb;

alter table public.generated_content
  add column if not exists shot_list jsonb not null default '[]'::jsonb;

alter table public.generated_content
  add column if not exists posting_recommendation text not null default 'tiktok';

alter table public.generated_content
  drop constraint if exists generated_content_posting_recommendation_check;

alter table public.generated_content
  add constraint generated_content_posting_recommendation_check
    check (posting_recommendation in ('tiktok', 'instagram_reel', 'youtube_short'));
