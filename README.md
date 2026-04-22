# 6dsix Content Machine

6dsix Content Machine is a Next.js app for managing song-driven short-form marketing. Upload a song bundle, generate three content concepts with hook lines, caption variants, hashtags, shot lists, posting recommendations, schedule posts, and track placeholder analytics.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- Supabase Auth
- Supabase Postgres
- Supabase Storage

## What is wired in this version

- Single-admin email/password login through Supabase Auth
- Protected app routes that admit only the configured admin email
- Supabase-backed persistence for songs, assets, generated content, scheduled posts, and placeholder analytics rows
- Supabase Storage uploads for audio, cover art, and supporting media
- Per-song content generation details with regenerate support on a song detail page
- Existing dashboard, upload, library, scheduler, and analytics UX preserved

## Supabase assumptions

- The app is intentionally single-admin. Only the Supabase user whose email matches `ADMIN_EMAIL` can access the app.
- Server-side data reads and writes use `SUPABASE_SERVICE_ROLE_KEY` from trusted server code to keep the migration simple and avoid a broad RLS refactor.
- Storage uses a public bucket named `song-assets` by default. You can change that with `SUPABASE_STORAGE_BUCKET`.
- Analytics remain placeholder records in `post_results`. No platform sync is included yet.

## Required environment variables

Copy the example file first:

```bash
cp .env.example .env.local
```

Then set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  You can keep this equal to the publishable/anon key if you want compatibility with older Supabase projects.
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`
- `ADMIN_EMAIL`
- `NEXT_PUBLIC_APP_URL`

## Supabase setup

1. Create a Supabase project.
2. In Supabase SQL Editor, run [supabase/schema.sql](/Users/davideclarkson/Documents/New project/sixdsix-content-machine/supabase/schema.sql).
   If you already ran an older version of the schema, also run [20260422_slice3_content_generation.sql](/Users/davideclarkson/Documents/New project/sixdsix-content-machine/supabase/migrations/20260422_slice3_content_generation.sql).
3. In Supabase Auth, create one email/password user for the admin.
4. Set that same email address as `ADMIN_EMAIL` in `.env.local`.
5. Confirm the storage bucket name matches `SUPABASE_STORAGE_BUCKET`.
6. Fill in the Supabase keys in `.env.local`.

Example `.env.local` shape:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-or-anon-key
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_STORAGE_BUCKET=song-assets
ADMIN_EMAIL=admin@6dsix.com
```

## Local run

1. Install dependencies:

```bash
pnpm install
```

2. Start the app:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000)
4. Sign in with the Supabase Auth admin user you created.

## Database tables

The app persists to:

- `songs`
- `assets`
- `generated_content`
- `scheduled_posts`
- `post_results`

## Scripts

- `pnpm dev`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`

## Verification notes

`lint` and `typecheck` should run normally from this repo. `build` may still be blocked in this environment by the same machine-specific Next.js SWC loader issue previously observed on macOS arm64; if so, the app code and Supabase migration can still be verified through linting and typechecking.
