# Megaton — Website Design System
**Version:** 0.2 | **Date:** 23 December 2026
**Applies to:** the public website, customer portal and administration dashboard.

This document adapts `COMPANY_PROFILE_DESIGN_SYSTEM.md` (print) to the web. Where the two disagree on brand colour or typeface, the corporate system wins. `ALL_SYSTEMS.md` governs interaction, accessibility and icons. The implemented tokens live in one place: `src/app/globals.css`.

Each item below is marked **Approved** (stated by the owner or the corporate system), **Proposed** (derived here, needs approval) or **Pending** (cannot be done until the owner supplies something).

## 1. Typography
| Role | Typeface | Status |
|---|---|---|
| Headings, figures | Universalis ADF Std Bold | Approved |
| Body, labels, tables | Cantarell Regular | Approved |
| Service titles, emphasis | Cantarell Bold | Approved |

- Font files are self-hosted in `src/fonts/` with their licences (Universalis ADF: GPL v2 or later with font exception; Cantarell: SIL Open Font Licence). No look-alike substitutes and no faux bold.
- Web sizes (Proposed): body 16px, supporting 14px, h1 30–36px, h2 24px, h3 20px. Sentence case headings.
- Tabular numerals for money, quantities and dates in tables.
- The headings in the mockups are drawn in a heavier, rounder face than the real Universalis ADF Std Bold. The brief names Universalis, so the site uses it and looks lighter than the mockups.
- The Universalis ampersand is drawn in an old-style "Et" shape, so headings spell out "and" (owner decision, 23 December 2026). Cards, filters and the footer use Cantarell and keep "&".

## 2. Colour tokens
### Brand (Approved)
| Token | HEX | Web use |
|---|---|---|
| `navy` | #0B263B | Text, headings, dark surfaces |
| `emerald` | #16711E | Primary actions, active navigation, key emphasis |
| `lime` | #84CB3E | Accent lines on navy; never small text on light backgrounds |
| `white` | #FFFFFF | Cards and content surfaces; text on navy and emerald |
| `slate` | #48606B | Secondary text |
| `green-grey` | #C8D8C8 | Borders and separators |
| `footer-navy` | #0C2537 | Footer base |

### Aquatic website theme (Proposed)
The brief asks for a "clean, subtle aquatic colour theme" and a water-wave footer but gives no values. These are sampled from the mockups and need approval.

| Token | HEX | Use |
|---|---|---|
| `aqua-50` | #EAF8FC | Lightest tint, alternating bands |
| `aqua-100` | #D5F1F9 | Page background |
| `aqua-200` | #AEE3F2 | Accent fills (was the header band until 24 December 2026) |
| `wave-light` | #2A9CC4 | Footer wave, upper layer |
| `wave-deep` | #0B5C8A | Footer wave, lower layer |

### Status (Proposed)
Success uses emerald. Warning #8A4B00, error #B42318, information #175CD3, disabled #8A9AA3. Status is always shown with text and an icon, never colour alone.

### Contrast
Navy on aqua-100, navy on white, white on emerald, white on navy and emerald on white all exceed 4.5:1. Lime on white fails and is not used for text.

## 3. Logo
**Approved.** The owner supplied the logo (`public/megaton-logo.svg`) and favicon (`src/app/icon.svg`) on 23 December 2026. Both files are used unmodified: never recolour, redraw, crop or re-typeset them. The header shows the full logo at 36–44px height on the white header band. This logo replaces the different mark drawn in the mockups.

## 4. Layout and spacing
- 4px spacing scale: 4, 8, 12, 16, 24, 32, 48.
- Content width up to 1200px; fluid below. Tested at 320, 360, 390, 768, 1024 and 1440px.
- Radius: 8px controls, 12px cards. Thin borders, no heavy shadows, no gradients apart from the footer wave.
- Minimum 44×44px touch targets.

## 5. Components (Proposed, from the mockups)
- **Header:** logo, Home, Services, Projects, About us, Account, and a call button showing 0708 402 367. On small screens the links collapse into a menu; the call button stays visible.
- **Division filter:** All services plus the five divisions, with a "Find a service" search. Each choice has its own URL.
- **Service card:** photo, service title, one-line summary, chevron. The whole card is one link.
- **Service page:** back link to its division, title, summary, service overview, scope of work, suitable for, one primary action "Request a quotation".
- **Footer:** horizontal water wave across the full width, repeated on every page.
- One primary action per screen. Secondary actions are outlined; tertiary are text links.

## 6. Icons
Lucide outline only, mapped once in a shared registry per `ALL_SYSTEMS.md` section 4. Chevrons for navigation; arrows only for real direction or transfer. No emoji as controls.

## 7. Photography
**Pending.** Authentic, properly licensed engineering photographs only. The mockup photographs are treated as layout references, not publishable assets: their source and licence are unknown. No AI-generated or stock imagery is presented as Megaton work. Where a service has no approved photo, its card and page use a typography-led layout with no image, not a stand-in picture.

## 8. Motion and accessibility
Transitions 150–250ms, disabled under reduced-motion.

**Header (owner request, 24 December 2026):** white background with a soft shadow, fixed to the top while scrolling, so the logo and links stay visible over any section.

**Decorative motion (owner request, 24 December 2026):** the home page uses depth and movement to engage visitors: sections rise into view on scroll, cards tilt towards the mouse, the service carousel turns cards as they pass (coverflow), the hero tiles float and the waves drift. Rules: motion is decoration only and never carries information; all content is readable with it off; everything is disabled under reduced-motion; scroll effects use CSS only and simply do not run in browsers without support; tilt applies to mouse pointers only. Styles live in `src/app/globals.css` (`.reveal`, `.coverflow`, `.tilt`, `.tile-3d`, `.wave-drift`). WCAG 2.2 AA: keyboard access, visible focus, landmarks, accessible names, zoom never disabled.

## 8a. 3D engineering models (owner brief, 24 December 2026)
The site is selectively 3D: models appear only where they explain something. There are twelve. Every one of the 17 service pages shows the model for its system (related services share a model), each division page shows one, and the home and services pages show four in tabs (borehole, pumping, solar power, water treatment).

- **Purpose first:** every model has numbered parts. Each part has a plain-text explanation in the page and, where relevant, a link to its service page. No model is decoration.
- **Text is the source of truth:** all explanations are ordinary page text, readable and indexable with no 3D. Explanations follow the business profile; they state no prices, performance figures or completed projects.
- **Built in code:** models are made of simple shapes in brand colours. No downloaded model files, no photographs, no AI imagery. They are schematic and not to scale.
- **Loaded late:** the 3D code downloads only when a model is about to scroll into view, and draws only while on screen.
- **Lightweight alternative:** a simple numbered drawing is shown instead on low-powered devices, when data saving is on, and where 3D graphics are unavailable. Low-powered devices can opt in to the 3D model.
- **Input:** drag to turn with a mouse; turn buttons work with keyboard and touch. On touch screens a finger on the model scrolls the page. The mouse wheel always scrolls the page. Parts are selected from the list (keyboard accessible) or by clicking the model.
- **Reduced motion:** no automatic turning and no camera easing.
- **Restraint:** flat brand colours; no gradients or glass effects on bands and cards; one model on screen at a time.

## 8b. Layout and horizontal collections (owner brief, 24 December 2026)
These apply to every page from now on.

**Width**
- Page content uses about 95% of the viewport (92% on phones), capped at 1840px. This is the shared `Container`; do not set page widths anywhere else.
- Paragraph text keeps its own maximum line length inside the wide container.
- The page itself must never scroll sideways. Only a card collection scrolls horizontally, inside its own bounds.

**Cards in a collection**
- One size per collection: a 4:3 photograph, the service category, a title (two lines at most), a plain-language description (three lines at most) and one chevron at the bottom right. Heights, text positions and spacing are identical across the row.
- The whole card is the link.
- Desktop shows exactly five complete cards (four between 1024 and 1279 pixels wide). Tablets show about 3.3 and phones about 1.25, so the partly visible next card invites a swipe.
- Depth is limited to a shadow, a small lift on hover, and a slight drift of the photograph inside its frame as the card crosses the row. None of it runs for reduced-motion users.

**Browsing a collection** (`components/ui/card-rail.tsx`, the only horizontal collection component)
- Touch: swipe. Trackpad: horizontal gesture. Mouse: click and drag, with momentum. Keyboard: focus the collection, then Left and Right (Home and End for the ends).
- Cards snap into place.
- No previous/next buttons, no item counters, no page dots, no "View all" links on a collection.
- A drag or swipe never opens a card. Only a deliberate click, tap or Enter does.
- A collection remembers its position for the browser tab, so returning to it does not restart the row.
- Reduced motion: no momentum and no smooth scrolling; positions change at once.

**Category tabs**
- Tabs sit above the collection on one line: a Lucide outline icon and a label each, no counts. The active tab has a pale green background and a green underline.
- Switching tabs replaces the cards in place, with no page reload.
- The selected tab is kept in the page address (`?category=`), so it can be shared and is restored on return.

**One component** (`components/ui/category-rail.tsx`)
- The Gallery and the Services page both use it, so tabs, cards and behaviour cannot drift apart. Any later page with categorised cards uses it too.
- A card with no photograph yet shows its category's outline icon on navy in the same 4:3 frame. Stock or generated pictures are never used to fill the gap.
- A search box above the tabs is optional (Services has one). The search is kept in the address (`?q=`) alongside the category.
- Under a selected category, one text link may lead to that category's own page.

**Navigation bars**
- Tablet and desktop: the top bar. Phones: a fixed bottom bar with the same four destinations (Home, Services, Gallery, About us), each with an icon and a label. There is no hamburger menu.
- The call button stays in the header on every size.

**Detail pages**
- Every card opens its own permanent page, never a popup. Its back link returns to the same category with that card in view.
- Gallery collections group related photographs by engineering activity (`features/gallery/collections.ts`). Each page has: photographs and clips, about the work, how it is carried out, equipment and technology, purpose and benefits, related services, and an enquiry action.
- Text describes what the photographs show and how such work is generally done. No client, place, date, quantity or brand is stated unless the owner supplies it.

## 9. Change log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-23 | First draft from the corporate design system, the brief and three approved mockups. |
| 0.2 | 2026-12-23 | Owner approved the plan; logo and favicon supplied; phase 1 built without photographs. |
| 0.3 | 24 December 2026 | White sticky header; decorative motion rules; content-rich home page |
| 0.4 | 24 December 2026 | 3D engineering models; gradients and glass effects removed from the home page |
| 0.5 | 24 December 2026 | Models on every service and division page; shared content sections on every public page |
| 0.6 | 24 December 2026 | Owner-supplied photographs: stored in `public/photos`, shown through `PhotoGrid` (4:5 tiles, larger view with description and service link) and the Gallery page. Real photographs only, cropped at most; captions describe what is visible and claim nothing else |
| 0.7 | 24 December 2026 | Section 8b: near full-width layout, the shared card rail, category tabs and gallery collection pages |
| 0.8 | 24 December 2026 | Gallery mockup approved by the owner: icon tabs, five complete cards on desktop, card anatomy, remembered positions, phone bottom bar |
| 0.9 | 25 December 2026 | Services page moved onto the shared category tabs and card row |
