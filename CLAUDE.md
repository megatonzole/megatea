# megatea

## Read first
Before designing, coding, modifying or deploying anything, read `ALL_SYSTEMS.md` in the repository root. It is the mandatory design and interaction constitution for this system. Report conflicts with it instead of silently overriding it.

## Repositories
- Main: `nicsdeep/megatea` (`origin`).
- Mirror: `megatonzole/megatea`. Push only to `origin`. The workflow `.github/workflows/mirror.yml` copies every pushed branch and tag to the mirror and force-updates it to match, so never commit to the mirror directly.

## Services
- Hosting: Vercel team `megatea`.
- Database and auth: Supabase project `lpxzhmdagwhyfdvuzfbc`.

Never commit secrets, tokens or `.env` files.
