# Megaton — Database Registry
**Version:** 0.1 | **Date:** 23 December 2026
**Project:** Supabase `lpxzhmdagwhyfdvuzfbc` ("megaton", eu-central-1, Postgres 17)

The record of what exists in the database. Update it in the same commit as any migration.

## 1. Current state (checked 23 December 2026)
| Item | State |
|---|---|
| Application tables | None |
| Auth users | 0 |
| Storage buckets | None |
| Migrations | None |

Nothing has been created. The tables below are a proposal only.

## 2. Rules
1. Every schema change is a migration file in `supabase/migrations/`; no changes made by hand in the dashboard.
2. Row Level Security is enabled on every table at creation, with policies in the same migration.
3. No duplicate sources: a fact is stored once and read everywhere.
4. Money is stored as integer minor units with a currency code; KES by default.
5. Timestamps are stored in UTC and displayed in East Africa Time.
6. Issued quotations and invoices are immutable; corrections are new records that reference the original.
7. Personal data is collected only where a workflow needs it.

## 3. Proposed tables (not created)
| Table | Purpose | Phase |
|---|---|---|
| `divisions` | The five business divisions | 1 |
| `services` | The 17 services: catalogue ID, division, title, summary, overview, scope of work, suitable for, publication status | 1 |
| `media` | Photographs with source, licence and permission | 1 |
| `enquiries` | Quotation and site-assessment requests from the public forms | 1 |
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
