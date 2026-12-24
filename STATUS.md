# Megaton — Project Status
**Last updated:** 23 December 2026

## Where things stand
The owner approved the plan on 23 December 2026. Phase 1, the public website, is built without photographs on the branch `claude/phase-1-public-website` and is waiting for review on its preview before it goes to `main` (production).

## Phase 1: built
- Home, engineering services, five division pages, 17 service pages, about us.
- Request a quotation and request a site assessment, stored in the `enquiries` table.
- Header with the owner's logo, favicon, wave footer, service search, not-found page.
- Text-led service cards and pages; no photographs.
- Unit tests for the catalogue and form validation; lint, typecheck, tests and build on every push.

## Phase 2 (administration core): live
Merged to `main` on 24 December 2026 with the owner's approval; production deploy ready.

## Home page redesign: live
Merged to `main` on 24 December 2026 with the owner's approval.

## 3D engineering models: live
Merged to `main` on 24 December 2026 with the owner's approval.

## Fuller pages and more models: live
Merged to `main` on 24 December 2026 with the owner's approval. Wikimedia Commons refused this session's requests, so no internet photographs were added.

## Owner's photographs and gallery: live
Merged to `main` on 24 December 2026 with the owner's approval. The owner confirmed on the same day that all the photographs and clips are Megaton's own.

## Photographs, round 2: live
Merged to `main` on 24 December 2026 with the owner's approval. 27 photographs, 5 clips.

## Gallery revamp and wider layout: on branch `claude/gallery-revamp`, awaiting owner approval
- Shared layout is now about 95% of the viewport on every page (`Container`).
- `/gallery` is a tabbed, swipeable collection of 11 engineering activities; each opens a permanent page at `/gallery/[slug]`.
- New shared `CardRail` (swipe, drag, trackpad, keyboard; no arrows or counters). The home page service carousel uses it too.
- Rules recorded in `WEBSITE_DESIGN_SYSTEM.md` section 8b.
- **Owner to confirm:** the written descriptions on the 11 collection pages (how the work is carried out, equipment, benefits). They are general descriptions, not records of specific jobs.
- Not done from the owner's mockup: the phone bottom navigation bar (it would change every page; the brief said not to redesign other pages yet), and mockup cards whose pictures were not real photographs.

## Phase 2 detail
Branch `claude/phase-2-admin-core`. Scope approved by the owner: one database, email and password sign-in, two roles (Administrator, Staff), enquiries inbox, customers, service management, website content.

Written:
- Staff sign-in at `/sign-in`; dashboard at `/admin` with enquiries (search, status filter, notes, status changes, link or create customer), customers (search, add, edit, enquiry history), services (edit wording, show or hide), website content (home and about wording), users (add, role, deactivate, set password) and password change.
- Services, divisions and the home and about wording now come from the database, so dashboard edits appear on the website when saved.
- Staff see enquiries and customers. Only administrators see services, website content and users. The database enforces the same rules.
- Wording that mentions irrigation, swimming pools or wastewater and sanitation is refused (business profile section 6).

Checked so far: lint, typecheck and unit tests pass. The migration was run on a throwaway local database and the access rules were tested there as visitor, staff, deactivated user and administrator.

Migration `20261224001259_admin_core` was applied to the Megaton database on 24 December 2026 with the owner's approval. After that: production build passes; public pages load from the database at 360 and 1440 wide with no overflow or page errors; signed-out visits to `/admin` go to `/sign-in`; a wrong password shows an error and keeps the email.

**Signed-in browser test (24 December 2026, local production build against the Megaton database, temporary test accounts since deleted):** 38 of 40 checks passed. Covered: sign-in (mouse and keyboard only), navigation by role, enquiries (search, empty state, status filter, notes, status change), customers (create from enquiry, link by phone, add, edit, validation, search), services (edit shows on website, excluded wording refused, hide and restore), website wording (edit shows on home page), users (add, own-account lock, set password, deactivate ends an open session, promote), password change, sign-out, staff blocked from administrator pages, no sideways overflow at 360 wide.

The two that did not pass: an unknown or hidden service address, and an unknown enquiry address, show the "Page not found" page but answer with code 200 instead of 404. Visitors see the right thing; fix before launch for search engines.

Fixed during testing: signed-in pages now always render per request; the two service page routes no longer fail when regenerated after a dashboard edit.

**Not tested:** the dashboard on the Vercel preview by me (login-protected), screen readers, real phones, pagination beyond one page.

**Still to do:**
1. `SUPABASE_SECRET_KEY` is on Vercel for Production only. Add Preview too if users should be managed from previews.
2. Owner approval of the preview, then merge to `main`.
3. Who is told when a new enquiry arrives (email, SMS or WhatsApp) is still undecided; today staff must open the dashboard.

## Tested (23 December 2026, local production build)
- All pages at 320, 390, 768 and 1440px: load, no sideways overflow.
- Search, empty search result, division filtering, mobile menu, skip link.
- Form: pre-selected service, field errors with entries kept, successful submission reaching the database. The test row was deleted afterwards.
- Public API cannot read enquiries and rejects invalid rows.

## Not tested
- Screen readers and real phones.
- The form on the Vercel preview itself (previews are behind Vercel login).

## Before public launch
- [ ] Owner confirms the home and about wording (taken from the business profile's suggested description, vision, mission and values, which the profile marks as proposed).
- [ ] Owner confirms each service page, especially Smart water & energy systems (profile: "live capabilities require verification") and Equipment supply (profile: "stock, brands and warranties require verification").
- [ ] Decide who is alerted when an enquiry arrives, and how. Today nobody is: enquiries are only visible in the Supabase dashboard.
- [ ] Rate limiting on the request forms.
- [ ] Privacy notice for the personal data the forms collect.
- [ ] Remove the no-index setting.
- [ ] Vercel plan suitable for commercial use; custom domain.
- Make unknown and hidden addresses answer with code 404, not 200.

## Needed from the owner
- [ ] Licensed photographs, with source and permission, per service
- [ ] Contact details beyond the telephone number: email, address, hours, WhatsApp
- [ ] Verified projects, if a Projects page is wanted
- [ ] Confirmed scope for the customer portal and administration dashboard (phases 2–5)
- [ ] Decision on test versus production database

## Open design points
- Projects and Account are not in the navigation until their pages exist.

## Not started
Sign-in, administration, customer portal, quotations, projects, invoices, reports.
