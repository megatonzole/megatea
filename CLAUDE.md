# megatea

## Read first
Before designing, coding, modifying or deploying anything, read `ALL_SYSTEMS.md` in the repository root. It is the mandatory design and interaction constitution for this system. Report conflicts with it instead of silently overriding it.

## Repositories
- Main: `nicsdeep/megatea` (`origin`).
- Mirror: `megatonzole/megatea`. Every branch pushed to `origin` is pushed to the mirror as well, with the same branch name. The mirror never receives work that is not on `origin`.

To push to both with one command, add the mirror as a second push URL once per clone:

    git remote set-url --add --push origin https://github.com/nicsdeep/megatea
    git remote set-url --add --push origin https://github.com/megatonzole/megatea

## Services
- Hosting: Vercel team `megatea`.
- Database and auth: Supabase project `lpxzhmdagwhyfdvuzfbc`.

Never commit secrets, tokens or `.env` files.
