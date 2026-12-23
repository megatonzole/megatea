# Megaton — Company Profile Design System
**Version:** 1.3 | **Date:** 19 December 2026  
**Status:** User-specified typography and palette; layout implementation proposed for approval. Applies to Megaton Water and Energy Solutions Ltd only.

## 1. Purpose and authority

This document governs Megaton’s corporate profile, PDF and editable Word presentation. Use alongside the latest MEGATON_BUSINESS_PROFILE master reference. The brief and supplied navy-green quotation illustration establish the visual direction; do not reproduce its unrelated quotation content or identity. On approval, this system is the permanent visual source of truth. Future revisions must preserve unrelated components and all approved scope exclusions.

## 2. Typography (mandatory)

Install the exact font families before authoring and verify the internal font names and styles. No visually similar font substitutions.

| Component | Exact typeface | Permitted size | Profile default |
|---|---|---:|---:|
| Cover title | Universalis ADF Std Bold | 36–44 pt | 42 pt |
| Main headings | Universalis ADF Std Bold | 24–28 pt | 26 pt |
| Section headings | Universalis ADF Std Bold | 18–22 pt | 19 pt |
| Subheadings | Universalis ADF Std Bold | 13–16 pt | 14 pt |
| Body content | Cantarell Regular | 10–11 pt | 10.5 pt |
| Service titles | Cantarell Bold | 11–13 pt | 12 pt |
| Tables | Cantarell Regular / Bold | 9–10 pt | 9.5 pt |
| Captions and notes | Cantarell Regular | 8–9 pt | 9 pt |
| Statistics and numerical figures | Universalis ADF Std Bold | 24–36 pt | 32 pt |
| Catalogue/sequence indexes | Universalis ADF Std Bold | 14–16 pt | 16 pt |
| Navigation labels/wordmark | Cantarell Bold / Universalis ADF Std Bold | 8–16 pt | 9–16 pt |
| Header/footer | Cantarell Regular / Bold | 8–9 pt | 8–8.5 pt |

Use sentence case for headings, restrained uppercase only for short running labels. Use bold for hierarchy, not heavy decoration. Do not stretch letters or use faux styles. Use actual Bold font faces.

Font acquisition references: [Debian Universalis ADF package](https://packages.debian.org/stable/fonts/fonts-adf-universalis) and [Cantarell font source](https://github.com/google/fonts/tree/main/ofl/cantarell). The supplied Word uses embedded original font data; PDF must contain embedded actual faces. A receiving Word application may still require local installation for editing depending on platform support for the CFF OpenType font. Do not convert fonts or mislabel substitutes to bypass this requirement. Markdown is text-only and does not embed font binaries.

## 3. Exact colour tokens

| Token | HEX | Application |
|---|---|---|
| Deep navy | #0B263B | Primary identity, headings, body and dark backgrounds |
| Emerald green | #16711E | Highlights, table headers, key information |
| Lime green | #84CB3E | Accent lines and branding |
| Pure white | #FFFFFF | Main background; text on dark/emerald surfaces |
| Muted slate | #48606B | Secondary text, captions |
| Soft green-grey | #C8D8C8 | Borders, separators |
| Footer navy | #0C2537 | Footer background |
| Footer lime | #84CC3F | Footer accent ribbon |

Navy and white dominate. Use emerald for meaningful emphasis, and lime sparingly on navy or as a divider. Do not use lime for small text on white. Avoid gradients, random accent colours, heavy shadows and overly rounded cards.

## 4. Format, grid and spacing

- A4 portrait: 210 × 297 mm. Profile uses 0.72 in (18.3 mm) side margins, 0.75 in (19.1 mm) top and 0.74 in (18.8 mm) bottom.
- Running header and footer text sit 8 pt from the page edges, within a full-width S-wave ribbon. White pages retain the 6.83 in shared body content width, and running text aligns to that grid. Keep the entire wave within 49 pt of the page edge; preserve the existing body margins.
- Standard body line spacing 1.08; paragraphs 5–6 pt after; main headings 4–6 pt after; section headings 5 pt after. Compact tables, with 3.75–5.5 pt vertical and 5.6–6.25 pt horizontal padding; use consistent row borders and top-align long content where appropriate.
- Use whitespace intentionally. Keep headings with their next content. A table must fit its grid, wrap long labels and repeat header rows when split. Keep captions with their corresponding table or image.
- Use editorial page grouping rather than rigid page count. Avoid orphan headings, blank pages, cramped tables and repeated content. Do not reduce body type below 10 pt to force a page break.

## 5. Brand components

- Cover: navy block with lime Megaton text mark and profile title, white main company title, one concise positioning statement, optional verified or proposed tagline, prominent scope figures (five divisions, seventeen categories) and version/status.
- The wordmark in this profile is typeset company text, not an approved logo. Never invent or redraw an official logo. When supplied, use the owner-approved original transparent asset, preserve aspect ratio and clear space, and confirm placement.
- Header and footer: full-width, smooth linked cubic S-wave silhouettes flowing in opposite horizontal directions. The header uses solid deep navy with a continuous 3.2 pt lime-green edge. The footer reverses the horizontal curve and uses footer navy fading gently into muted slate toward the right; its lime edge fades into the footer fill toward the right. Maintain adequate contrast for white company text, profile/version and live page number. Repeat these complementary curves on every page, with no unrelated artwork or extra text. Use a high-resolution anchored graphic behind editable running text and keep it outside body content.
- Section recipe: small emerald label (optional), navy heading, muted supporting line when useful, lime divider. Avoid redundant labels and excessive numbering.
- Service catalogue: stable master service ID, Cantarell Bold title, full description with soft green-grey separators. Numbers refer to catalogue IDs, not service priority.
- Tables: emerald header, white text, minimal rules, navy body; left-align prose, right-align comparable numeric values.
- Process: ordered sequence of meaningful stages, clear action and outcome. No fake benchmarks or decorative statistics. Use counts only when supported by the master reference.

## 6. Photography, illustrations and charts

Use authentic, high-quality photos from verified projects with owner permission. Regional illustrative imagery must be explicitly labelled representative, with rights checked; never present AI images or stock photos as evidence of Megaton construction, employees, equipment or project history. Use a consistent photographic crop with natural color and credible engineering context. Prefer clear imagery of borehole work, pumps, solar systems, power backup and water infrastructure. Include verified source-water purification equipment and water treatment systems where relevant. Avoid excluded services and generic stock-office photography. When project evidence is unavailable, use a polished typography-led editorial design (as in v1.2) rather than fabricate imagery. Technical diagrams and charts must be purposeful and factually grounded. No manufactured performance metrics, certification logos or client testimonials.

## 7. Content and structure

The corporate profile may consolidate related sections into logical pages: cover; company overview, vision/mission/values and divisions; grouped service catalogue; customer sectors; project delivery and commercial approach; compliance/quality and scope; explicitly marked internal planning appendix. Maintain all 17 current categories and avoid reintroducing the following excluded areas without owner approval: irrigation and agricultural solutions, swimming pools, wastewater and sanitation. Keep legal identity, licensing, operating coverage, smart technology and future plans qualified until independently verified. Never use the internal appendix as an approved public marketing claim.

## 8. Export and verification

- PDF: readable, selectable text, all actual fonts embedded; verify using a font inspection utility and check each final page.
- Word: editable native headings, paragraphs, tables, and page fields; embed permitted full font resources; validate document opens and fonts are referenced correctly. Retain a separate Markdown master for content and this design system for rules.
- Inspect every page individually at presentation size and confirm no clipping, overlapping elements, unintended blank pages, illegible text, broken glyphs, or misplaced page numbers. Verify source facts, qualifications, and exclusion boundaries.
- If exact fonts are not available, stop and obtain them; never silently substitute. If a recipient application cannot render embedded fonts, advise installing these exact fonts.
- Update version/date when modifying approved content. Changes to palette, typefaces, branding components, spacing grid or scope require explicit approval. Use one shared source rather than divergent manual copies.

## 9. Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-19 | Recorded user-provided fonts and palette; documented the A4 corporate profile layout, imagery rules and verification requirements. |
| 1.1 | 2026-12-19 | Updated business-scope references to 17 service categories including water treatment; no visual design changes. |
| 1.2 | 2026-12-19 | Approved request: horizontal S-wave header and footer treatment, with unchanged body layout, palette and typography. |
| 1.3 | 2026-12-19 | Reversed the footer wave horizontally and introduced a controlled navy-to-slate fade and fading lime edge; header and body unchanged. |
