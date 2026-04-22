# 6dsix Content Machine

6dsix Content Machine is a local MVP for managing music release content workflows. Upload a song bundle, auto-generate short-form post variations, queue scheduled posts, and track placeholder performance in one clean dashboard.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- Supabase-ready environment variables and schema
- Local JSON demo store for fast local MVP iteration

## What v1 includes

- Single-admin authentication flow
- Dashboard overview
- Upload page for audio, cover art, supporting media, song title, and release link
- Generation pipeline with:
  - 3 short-form concepts per song
  - 3 caption tones per concept: mysterious, emotional, high-energy
  - hashtag suggestions
- Content library page
- Scheduler page
- Analytics page with placeholder metrics schema
- Database schema for songs, assets, generated content, scheduled posts, and post results

## Local MVP behavior

This repo is wired for a fast local demo first:

- Auth uses `ADMIN_EMAIL` and `ADMIN_PASSWORD`
- Uploaded files are stored locally in `public/uploads`
- App records persist locally in `data/demo-db.json`
- Demo seed data is auto-created on first load

When you are ready to move beyond local demo mode, use the Supabase schema in [supabase/schema.sql](/Users/davideclarkson/Documents/New project/sixdsix-content-machine/supabase/schema.sql) and provide the Supabase environment variables from `.env.example`.

## Setup

1. Copy the environment example and adjust values as needed.

```bash
cp .env.example .env.local
```

2. Install dependencies.

```bash
pnpm install
```

3. Start the app.

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000)

Default local admin credentials come from `.env.example`:

- Email: `admin@6dsix.com`
- Password: `changeme`

## Scripts

- `pnpm dev` - start the development server
- `pnpm lint` - run ESLint
- `pnpm typecheck` - run TypeScript checks
- `pnpm build` - create a production build

## Supabase handoff notes

The project includes a simple local repository implementation to keep the MVP working immediately. The next production-hardening step is to swap the local demo store calls with Supabase-backed queries and storage uploads while keeping the current page structure and server actions.

Recommended production follow-up:

1. Apply [supabase/schema.sql](/Users/davideclarkson/Documents/New project/sixdsix-content-machine/supabase/schema.sql) to your Supabase project.
2. Replace demo auth with Supabase Auth for the single admin user.
3. Replace local file writes with Supabase Storage uploads.
4. Replace `demo-store.ts` reads/writes with Supabase queries.

## Verification

Before shipping, run:

```bash
pnpm lint
pnpm typecheck
pnpm build
```
