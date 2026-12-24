# Megaton — UX and Navigation Doctrine
**Version:** 0.2 (site map approved 23 December 2026) | **Date:** 23 December 2026

Rules for how people move through the system. `ALL_SYSTEMS.md` sections 5–8 are the baseline; this document applies them to Megaton.

## 1. Principles
1. One screen, one purpose, one primary action.
2. A visitor reaches any service in at most two clicks from the home page.
3. Every service has its own page and its own address. Nothing important lives only inside a tab, filter or dialog.
4. The same request flow serves quotations and site assessments, so there is one form to learn and one place enquiries arrive.
5. Never show a section that has nothing verified to put in it.
6. This is a service business. No cart, no product catalogue, no checkout, no prices unless the owner supplies them.

## 2. Site map (proposed addresses)
| Page | Address | Primary action |
|---|---|---|
| Home | `/` | Request a quotation |
| Engineering services | `/services` | Open a service |
| Division | `/services/[division]` | Open a service |
| Service | `/services/[division]/[service]` | Request a quotation |
| Projects | `/projects` | Open a project |
| Gallery | `/gallery` | Open a collection |
| Gallery collection | `/gallery/[slug]` | Request a quotation |
| About us | `/about` | Request a quotation |
| Request a quotation | `/request/quotation` | Send request |
| Request a site assessment | `/request/site-assessment` | Send request |
| Sign in | `/sign-in` | Sign in |
| Customer portal | `/account/...` | Depends on page |
| Administration | `/admin/...` | Depends on page |

Top navigation as built in phase 1: Home, Services, About us, Call 0708 402 367. Projects joins when verified projects exist and Account joins when sign-in is built in phase 2; a link is never shown before its page exists. Contact details live in the footer and on the request pages, so there is no separate Contact tab.

## 3. Services structure
Five divisions hold the 17 services. The assignment below is proposed; the business profile lists the divisions and the services but does not map every service to a division.

| Division | Services (catalogue ID) |
|---|---|
| Water & borehole | Borehole drilling and construction (5.1), Hydrogeological surveys and consultancy (5.2), Borehole testing and inspection (5.3), Water pump supply and installation (5.4), Borehole rehabilitation and maintenance (5.6) |
| Solar & renewable | Solar water pumping (5.5), Solar power systems (5.9), Solar water heating (5.11), Solar lighting solutions (5.12) |
| Power & electrical | Power backup and energy storage (5.10), Generators and alternative power (5.13), Electrical engineering services (5.14) |
| Water infrastructure | Water storage and infrastructure (5.7), Water distribution and plumbing (5.8), Water treatment and purification (5.17) |
| Technical services | Smart water and energy systems (5.15), Equipment supply and distribution (5.16) |

The Water & borehole group matches the five services shown in the division mockup.

- The division filter changes the address, so Back and shared links work.
- "Find a service" searches titles and descriptions of the 17 services only. Excluded areas (irrigation, swimming pools, wastewater and sanitation) never appear in navigation, search suggestions or forms.
- Equipment supply is presented as a service page with an enquiry action, not as a product list.

## 4. Request flow
Quotation and site-assessment requests share one short form of six fields (service, what you need, site location, name, phone, optional email). Six fields do not justify multiple steps, so it is a single screen. Errors appear next to the field after sending, entries are kept, and nothing is lost on failure. Starting from a service page pre-selects that service. No account is required to send a request; signing in later links earlier requests made with the same verified contact.

## 5. Back, state and links
- Back returns to the real previous context. A service page's back link goes to its division.
- Filters, search and scroll position are preserved on return.
- Every portal and admin record has a direct address, checked against permissions on the server.

## 6. Portal and administration
One sign-in for everyone; the role decides where it lands. Customers see only their own records. Staff see the admin sidebar. Statuses are always text plus icon. Lists open a record with a chevron; destructive actions ask for confirmation and are logged.

### 6a. Dashboard as built (phase 2)
| Address | Purpose | Who |
|---|---|---|
| `/sign-in` | Staff sign-in | Anyone |
| `/admin` | Counts and open enquiries | Staff |
| `/admin/enquiries`, `/admin/enquiries/[id]` | Inbox and one enquiry | Staff |
| `/admin/customers`, `/new`, `/[id]` | Customer list, add, view and edit | Staff |
| `/admin/services`, `/[id]` | Service list and edit | Administrator |
| `/admin/content` | Home and about wording | Administrator |
| `/admin/users`, `/[id]` | Staff accounts | Administrator |
| `/admin/account` | Change own password | Staff |

Side navigation on desktop, a scrolling row on mobile. Search, status filter and page number live in the address, so Back, reload and shared links keep them. Detail pages have a Back link to their list. Times are shown in East Africa Time.

## 7. Empty and unverified content
- Projects: until the owner supplies verified projects with permission to publish, the Projects page is left out of navigation.
- Service photos: no approved photo means no photo.
- Licences, years of experience, client counts and coverage claims are never shown until verified.

## 8. Change log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-23 | First draft. |
| 0.2 | 2026-12-23 | Approved. Navigation and request form updated to match phase 1 as built. |
| 0.3 | 24 December 2026 | Dashboard addresses added |
