# Megaton — System Architecture
**Version:** 0.1 (proposal for approval) | **Date:** 23 December 2026

Sections 1–3 describe what exists today. Sections 4–8 are proposed and not built.

## 1. What exists today
| Part | State |
|---|---|
| Main repository | `nicsdeep/megatea` |
| Mirror | `megatonzole/megatea`, updated by `.github/workflows/mirror.yml` on every push |
| Hosting | Vercel team `megatea`, project `megatea`, connected to the mirror; `main` deploys to production, other branches to previews |
| Database | Supabase project `lpxzhmdagwhyfdvuzfbc` (eu-central-1), empty |
| Application | Next.js scaffold with design tokens, the two required fonts and one internal reference page |
| Checks | `.github/workflows/ci.yml`: lint, typecheck, build |

## 2. Deployment pipeline (do not change without approval)
Push to `nicsdeep/megatea` → mirror workflow copies the branch to `megatonzole/megatea` → Vercel builds from the mirror. Never commit to the mirror directly. Deploys depend on the `MIRROR_TOKEN` secret staying valid.

## 3. Stack
Next.js (App Router) and TypeScript, Tailwind CSS with tokens in `src/app/globals.css`, Lucide icons, Supabase for database, authentication and storage, Vercel hosting. The installed Next.js version has breaking changes from older releases; read `node_modules/next/dist/docs/` before using an API.

## 4. Proposed application structure
```
src/
  app/
    (public)/          home, services, projects, about, request flows
    (auth)/            sign-in, password reset
    account/           customer portal (signed-in customers)
    admin/             administration (staff roles)
  components/
    ui/                buttons, inputs, cards, dialogs, tables
    layout/            header, footer wave, sidebars
    icons.ts           the single Lucide icon registry
  features/            one folder per domain: services, enquiries, quotations, projects, invoices
  lib/
    supabase/          server and browser clients
    auth/              session and role checks
    validation/        shared schemas used by forms and server
  fonts/
supabase/
  migrations/          every schema change, in order
```
Presentation, domain logic and data access stay separate. A feature folder owns its queries, validation and components; pages compose them.

## 5. Proposed data and content model
- One database is the single source for services, enquiries, customers, quotations, projects and invoices.
- The 17 services and five divisions are stored as records, seeded from `MEGATON_BUSINESS_PROFILE.md`, so the administration dashboard can manage them and the public pages read the same data. Public pages are statically generated and refreshed when a record changes.
- Photographs go in Supabase Storage with a recorded source, licence and permission; a photo without those cannot be published.
- Proposed tables are listed in `DATABASE_REGISTRY.md`.

## 6. Proposed security model
- Supabase Auth for sign-in. Roles: customer, staff, administrator (final list to confirm).
- Row Level Security on every table. Customers read only their own records; staff access is by role. Hiding a button is never the control.
- Service-role keys are used only on the server and never shipped to the browser.
- Audit log for sensitive changes: who, when, what and why.
- Request forms are rate-limited and validated on the server.

## 7. Proposed delivery phases
| Phase | Scope | Needs from the owner first |
|---|---|---|
| 1. Public website | Home, services, division pages, 17 service pages, about, request a quotation, request a site assessment, header, wave footer | Logo file, approved photographs, approved About wording, contact details |
| 2. Administration core | Sign-in, roles, enquiries inbox, service and website content management, customers | Staff roles and who receives enquiries |
| 3. Customer portal | Service requests, quotations view, notifications, account management | Confirmed portal scope |
| 4. Commercial records | Quotations and bills of quantities, projects and progress, invoices and payment records | Quotation terms, tax treatment, numbering, payment methods |
| 5. Reporting | Reports and analytics from real records | Which figures matter |

Each phase ends with a preview deployment for approval before it reaches production. Phases 2–5 are proposed extensions whose scope must be confirmed before they start.

## 8. Open decisions and risks
1. **Test versus production data.** There is one Supabase project. Preview deployments would read and write the production database. Options: Supabase branching or a second project for previews. Needs a decision before phase 2.
2. **Payments.** "Invoices and payments" is planned as records of payments received. Taking payments online needs an approved provider and is not included.
3. **Notifications.** No email or SMS provider is approved yet; enquiries can be stored without one, but nobody is alerted until a channel is chosen.
4. **Hosting plan.** The Vercel team is on Hobby, which is for non-commercial use.
5. **Search engines.** The site is set to no-index until the owner approves publication.
6. **Projects page.** No verified projects are on record, so it cannot be populated yet.

## 9. Testing and release
Lint, typecheck and build run on every push. Unit tests for validation and business rules and end-to-end tests for the request flows are added with the features they cover. Release gate per `ALL_SYSTEMS.md` section 16: tested widths 320 to 1440px, keyboard use, permissions, loading, empty and error states.

## 10. Change log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-23 | First proposal. |
