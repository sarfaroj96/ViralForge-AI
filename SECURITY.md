# Security Policy

## Reporting a vulnerability

Please do **not** open a public issue for security problems. Contact the
maintainers privately (e.g. via GitHub Security Advisories on this repo)
with a description and reproduction steps. We aim to respond within a few
days.

## Security design notes

- AI provider keys are read only on the server (`GEMINI_API_KEY`,
  `OPENAI_API_KEY`) and are never sent to the browser.
- `.env*` files are gitignored; `.env.example` contains placeholders only.
- `POST /api/generate` validates input with Zod, caps field sizes, applies
  a basic per-IP rate limit, and fences user input as data in AI prompts.
- Supabase tables ship with Row Level Security so users can only access
  their own rows. Never store raw third-party API keys in the database.
- Demo mode keeps data in the browser's localStorage only.
