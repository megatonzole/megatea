# Agent instructions — Megaton Water & Energy Solutions Ltd

Read these before any work, in this order. They are mandatory.

| Document | Governs |
|---|---|
| `ALL_SYSTEMS.md` | Universal design, interaction, security and release rules |
| `MEGATON_BUSINESS_PROFILE.md` | The single source for business facts, services and terminology |
| `COMPANY_PROFILE_DESIGN_SYSTEM.md` | Corporate brand: fonts, colours, print rules |
| `WEBSITE_DESIGN_SYSTEM.md` | Web tokens, components, logo and photography rules |
| `UX_NAVIGATION_DOCTRINE.md` | Site map, navigation and flows |
| `SYSTEM_ARCHITECTURE.md` | Structure, pipeline, phases, open decisions |
| `DATABASE_REGISTRY.md` | What exists in the database |
| `STATUS.md` | Current state and what is waiting on the owner |
| `docs/mockups/` | The approved website mockups |

## Standing rules
1. Do not invent business information: no prices, licences, projects, statistics, testimonials, contact details or claims that are not in the business profile or supplied by the owner.
2. Do not substitute or redesign the fonts, colours or logo. The logo is never redrawn; use only the owner's file.
3. This is a service business. No cart, product catalogue or checkout.
4. Excluded areas stay out of every surface: irrigation, swimming pools, wastewater and sanitation.
5. Authentic, licensed photographs only. No AI-generated or stock images presented as Megaton work.
6. Use the tokens in `src/app/globals.css` and shared components. No one-off colours, fonts or icon choices.
7. Push only to `nicsdeep/megatea`. Do not touch the mirror workflow or the Vercel connection without approval.
8. Work on a branch and get approval on the preview before anything reaches `main`, because `main` deploys to production.
9. Update `STATUS.md` and `DATABASE_REGISTRY.md` in the same change as the work they describe.
10. Never commit secrets or `.env` files.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
