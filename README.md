# ViralForge AI

**Discover Trends. Create Viral Content. Grow Faster.**

ViralForge AI is an AI-powered social media research and content creation
platform for creators, page owners, influencers, affiliate marketers and
small businesses. Discover content ideas, analyze competitors, generate AI
video prompts, and create platform-ready captions and hashtags — from one
dashboard.

> **Honesty first:** ViralForge never fakes analytics. Every result is
> clearly labeled **DEMO / LOCAL GENERATOR** (built-in engine, works offline),
> **AI-GENERATED** (real Gemini/OpenAI response via your server-side key), or
> **REAL DATA** (official platform APIs — Phase 2). No invented view counts,
> no fake trend data, no fake checkout.

## Screenshots

_Screenshots will be added after the first public deployment. The landing
page itself contains live, interactive demo widgets — run the app to see them._

## Features

- **Landing page** — hero, live interactive dashboard preview, features,
  platforms, workflow, pricing (architecture only), FAQ, SEO metadata.
- **Viral Finder** — niche/keyword/platform idea discovery with hooks and
  content structures (20 niches, 7 platforms).
- **AI Prompt Studio** — flagship scene-by-scene video prompt packages for
  Google Veo, OpenAI Sora, Kling, Runway and generic generators: concept,
  hook, timing, camera, lighting, sound, dialogue, final + negative prompt,
  caption, hashtags, variations, shorten/expand, export.
- **Viral Video Analyzer** — analyzes the title/transcript/description you
  provide (it honestly cannot "watch" a URL in demo mode).
- **Competitor Analyzer** — manual tracking, observed-post metrics, pattern
  report and a 7-day original strategy. No scraping.
- **Caption & Hook Lab** — 10 captions, 10 hooks, 5 CTAs; Hindi/Hinglish
  supported.
- **Hashtag Generator** — broad / niche / long-tail / community groups,
  selectable sets, no invented volumes.
- **Trend Explorer** — keyword expansion and angle brainstorming, clearly
  labeled as not-live-data.
- **Script Generator** — timestamped scripts with voiceover + visuals.
- **Thumbnail Studio** — concepts, main text, palettes, AI image prompts
  (prompt-only, no fake images).
- **Content Calendar** — CRUD, status workflow, filters, 7/15/30-day plan
  generator, export.
- **Projects, Saved Content, History** — search/filter/copy/duplicate/export.
- **Auth (demo)** — local session, clearly labeled; Supabase Auth-ready.
- **API** — `POST /api/generate` (Zod-validated, rate-limited, provider
  abstraction) and `GET /api/health`.

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4, lucide-react icons
- Zod for API input validation
- Supabase PostgreSQL + Auth + Row Level Security (schema included)
- Gemini / OpenAI via server-side fetch (no SDK lock-in)
- Local persistence (localStorage) in demo mode

## Getting started

Requirements: Node.js 20+ and npm.

```bash
git clone <your-repo-url>
cd viralforge-ai
npm install
npm run dev
```

Open http://localhost:3000 — everything works immediately in demo mode,
no API keys needed.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm test` | Smoke tests for the generator + API validation |

## Environment variables

Copy `.env.example` to `.env.local`. All variables are optional in demo mode.

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Enables live Gemini generation (server-side only) |
| `GEMINI_MODEL` | Defaults to `gemini-2.0-flash` |
| `OPENAI_API_KEY` | Enables live OpenAI generation (server-side only) |
| `OPENAI_MODEL` | Defaults to `gpt-4o-mini` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (RLS-protected) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only, never expose |
| `YOUTUBE_API_KEY` | Phase 2 real trend data |

**Never** put AI keys in `NEXT_PUBLIC_*` variables or commit `.env.local`.

## AI provider setup

1. Get a key from Google AI Studio or OpenAI.
2. Add it to `.env.local` (locally) or your host's environment settings.
3. Restart/redeploy. `/api/generate` now returns `mode: "ai"`; without a key
   it returns `mode: "demo"` from the local generator. If a provider call
   fails, the API falls back to demo **and says so** in a `warning` field.

## Supabase setup

1. Create a project at supabase.com.
2. Run `supabase/migrations/0001_init.sql` in the SQL editor (or
   `supabase db push`). It creates all tables, indexes and own-row RLS
   policies.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Install `@supabase/supabase-js` and wire `lib/supabase.ts` (Phase 2 task)
   to swap local persistence for cloud storage + real auth.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it in Vercel (framework preset: Next.js — no extra config).
3. Add environment variables in Project → Settings → Environment Variables.
4. Deploy. `npm run build` must pass locally first.

## Project structure

```
app/                  Routes: landing, auth, dashboard tools, api/
components/           UI primitives, landing preview, auth form
lib/                  generator.ts (demo engine), store.ts (local data),
                      validation.ts (Zod), supabase.ts (stub)
supabase/migrations/  SQL schema + RLS
scripts/              smoke tests
.github/              issue + PR templates
```

## Roadmap

- **Phase 1 (this release):** full tool suite in honest demo mode, local
  persistence, provider-ready API, Supabase schema.
- **Phase 2:** Supabase Auth + cloud sync, YouTube Data API real trends,
  image generation module, drag-and-drop calendar.
- **Phase 3:** billing (Stripe / Indian gateways), team workspaces,
  official publishing APIs.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Security reports:
[SECURITY.md](SECURITY.md).

## Privacy notes

Demo mode stores data only in your browser. AI keys stay server-side.
Competitor metrics are only what you type in. Nothing is scraped and no
platform terms are bypassed.

## License

[MIT](LICENSE)
