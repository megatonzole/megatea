# megatea — Megaton Water & Energy Solutions Ltd

Read `AGENTS.md` first. It lists the mandatory reference documents and the standing rules.

## Repositories
- Main: `nicsdeep/megatea` (`origin`). Push only here.
- Mirror: `megatonzole/megatea`, updated by `.github/workflows/mirror.yml`. Never commit to it directly.

## Services
- Hosting: Vercel team `megatea`, project `megatea`, built from the mirror. `main` is production.
- Database, authentication and storage: Supabase project `lpxzhmdagwhyfdvuzfbc`.

## Commands
- `npm run dev` — local development
- `npm run lint`, `npm run typecheck`, `npm run build` — the checks CI runs

Never commit secrets, tokens or `.env` files.
