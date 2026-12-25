# Contributing to ViralForge AI

Thanks for helping creators grow faster — honestly.

## Ground rules

1. **No fake data.** Never present demo/mock numbers as real analytics,
   trend data, or AI output. Label modes: DEMO, AI-GENERATED, REAL DATA.
2. **No scraping / no ToS bypass.** Platform data only via official APIs.
3. **No secrets in code or commits.** Keys go in `.env.local` (gitignored).
4. **No empty buttons.** Every UI control must do something real.

## Workflow

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # must pass
npm test           # smoke tests must pass
npm run build      # production build must pass
```

- Open an issue first for large features.
- Keep PRs focused; describe what changed and how you verified it.
- Match the existing style: TypeScript strict, Tailwind utilities, small
  components in `components/`, pure logic in `lib/`.
- Add or update a smoke test in `scripts/smoke-test.mjs` for generator or
  API-validation changes.

## Good first contributions

- New niche profiles in `lib/generator.ts`
- Hinglish/Hindi template improvements
- Accessibility fixes
- Documentation and translations
