# Megaton — Database Registry
**Version:** 0.2 | **Date:** 23 December 2026
**Project:** Supabase `lpxzhmdagwhyfdvuzfbc` ("megaton", eu-central-1, Postgres 17)

The record of what exists in the database. Update it in the same commit as any migration.

## 1. Current state (checked 23 December 2026)
| Item | State |
|---|---|
| Application tables | `enquiries` |
| Auth users | 0 |
| Storage buckets | None |
| Migrations | `20261223234229_enquiries` |

### `public.enquiries`
Quotation and site-assessment requests from the public website.

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key, generated |
| `created_at` | timestamptz | Set on insert |
| `type` | `enquiry_type` | `quotation` or `site_assessment` |
| `service_slug` | text, optional | Slug from the service catalogue |
| `full_name` | text | 2–120 characters |
| `phone` | text | 7–24 characters |
| `email` | text, optional | Up to 254 characters |
| `location` | text | 2–160 characters |
| `details` | text | 10–2000 characters |
| `status` | text | `new`, `in_progress` or `closed`; default `new` |

Security: Row Level Security on. Visitors (`anon`, `authenticated`) may insert the visitor-supplied columns only. There is no read, update or delete access through the public API; staff access arrives with roles in phase 2. Contains personal data (name, phone, email).

## 2. Rules
1. Every schema change is a migration file in `supabase/migrations/`; no changes made by hand in the dashboard.
2. Row Level Security is enabled on every table at creation, with policies in the same migration.
3. No duplicate sources: a fact is stored once and read everywhere.
4. Money is stored as integer minor units with a currency code; KES by default.
5. Timestamps are stored in UTC and displayed in East Africa Time.
6. Issued quotations and invoices are immutable; corrections are new records that reference the original.
7. Personal data is collected only where a workflow needs it.

## 3. Proposed tables (not created, except where noted)
| Table | Purpose | Phase |
|---|---|---|
| `divisions` | The five business divisions (in code during phase 1) | 2 |
| `services` | The 17 services: catalogue ID, division, title, summary, overview, scope of work, suitable for, publication status (in code during phase 1) | 2 |
| `media` | Photographs with source, licence and permission | When photographs are supplied |
| `enquiries` | Created. See section 1 | 1 |
| `profiles` | One row per signed-in user, with role | 2 |
| `customers` | Customer records, linked to a profile when the customer has an account | 2 |
| `audit_log` | Actor, time, action and reason for sensitive changes | 2 |
| `notifications` | Messages shown in the portal | 3 |
| `site_assessments` | Scheduled assessments and their findings | 4 |
| `quotations`, `quotation_items` | Quotations and bills of quantities | 4 |
| `projects`, `project_updates` | Jobs and progress entries | 4 |
| `invoices`, `invoice_items`, `payments` | Invoices and records of payments received | 4 |

Column-level detail is written when each phase is approved, not before.

## 4. Change log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-23 | Recorded the empty starting state and the proposed tables. |
| 0.2 | 2026-12-23 | Created `enquiries` with insert-only public access. |
