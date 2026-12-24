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

## 1a. Phase 2 tables (migration `20261224000000_admin_core`)

**State: written and tested on a local scratch database. Not yet applied to the Megaton database.** Update this line when it is applied.

Every table has Row Level Security on. "Staff" means a signed-in user whose profile is active; "administrator" is staff with the administrator role. Visitors are anonymous.

| Table | Purpose | Visitors | Staff | Administrator |
|---|---|---|---|---|
| `profiles` | One row per signed-in user: email, name, role (`administrator` or `staff`), active flag. Created automatically when a user is added | None | Read | Read; change role and active |
| `customers` | Customer records: name, organisation, phone, email, location, notes, who created it | None | Read, add, edit | Same as staff |
| `enquiries` (extended) | Gains `customer_id` and `updated_at` | Insert only (unchanged) | Read; change status and customer link only | Same as staff |
| `enquiry_notes` | Internal notes on an enquiry, with author | None | Read; add own notes | Same as staff |
| `divisions` | The five divisions: slug, label, title, summary, order | Read | Read | Read |
| `services` | The 17 services: catalogue ID, slug, division, title, summary, overview, scope, suitable for, note, published flag, order | Read published only | Read all | Edit wording and published flag |
| `site_content` | Editable website wording, one row per block (6 blocks) | Read | Read | Edit the wording |
| `audit_log` | Who changed what and when (old and new row), written by triggers on `profiles`, `customers`, `enquiries`, `services`, `site_content` | None | None | Read |

Nothing can be deleted through the application. Catalogue IDs, slugs and divisions of services are fixed; changing them needs a migration.

## 3. Proposed tables (not created, except where noted)
| Table | Purpose | Phase |
|---|---|---|
| `media` | Photographs with source, licence and permission | When photographs are supplied |
| `enquiries` | Created. See section 1 | 1 |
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
| 0.3 | 24 December 2026 | Phase 2 tables documented (migration written, awaiting approval to apply). First migration file renamed to match the version recorded in the database |
