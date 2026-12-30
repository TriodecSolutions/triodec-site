# UI review

The pages are clean, readable and consistent with the rest of the site. No redesign is needed. There is one P2 fix and four small P3 improvements.

**How it was checked:** the branch was run locally and opened in Chrome at 320, 375, 768 and 1440 px wide. Firefox, Safari, real phones and screen readers were not tested.

## Results

| Area | Result |
|---|---|
| Layout | Good. One shared layout, aligned with the site header. |
| Responsiveness | Good. No horizontal scrolling at any width tested. |
| Typography | Good. 16px body text with 26px line height. |
| Spacing | Good. Clear gaps between sections and lists. |
| Navigation | Good. Footer links, links between pages and the Contact form link all work. |
| Accessibility | Good, with one contrast fix (U-01). |
| SEO | Good, with missing Twitter tags (U-02). |
| Readability | Good, with slightly long lines on desktop (U-04). |
| Browser errors | None on the legal pages or the Contact page. |

## Findings

### U-01: Footer legal links have slightly low contrast (P2)

- **File:** `src/components/layout/Footer.tsx:143`
- **Existing:** `text-xs text-ink-deep/55`
- **Problem:** The links measure 4.45:1 against the footer background. WCAG AA requires 4.5:1 for text this small.
- **Correction:** Change `text-ink-deep/55` to `text-ink-deep/70` on this row only.

### U-02: Links shared on X show homepage text (P3)

- **File:** `src/lib/legal-head.ts`
- **Existing:** Sets the title, description, canonical and Open Graph tags, but not Twitter tags.
- **Problem:** The pages inherit the homepage's Twitter title and description from `src/routes/__root.tsx:108-109`.
- **Correction:** Add these to the `meta` list:

```ts
{ name: "twitter:title", content: document.metaTitle },
{ name: "twitter:description", content: document.metaDescription },
```

The Contact page has the same gap, which can be fixed separately.

### U-03: Sections cannot be linked directly (P3)

- **File:** `src/components/sections/LegalPage.tsx:159-162`
- **Existing:** Only the Contact form heading in the Privacy Policy has an `id`.
- **Problem:** Support staff cannot link someone to "Your requests and choices". On a 375px phone the Privacy page is about 10,700px tall, including the footer.
- **Correction:** Add an optional `id` to `LegalSection` in `src/data/legal/shared.ts` and put it on the `<h2>` with `scroll-mt-28`. Write the IDs by hand so they stay stable when headings change.
- **Optional:** A plain list of section links under the date on the Privacy page. Avoid sticky sidebars or accordions.

### U-04: Lines are slightly long on desktop (P3)

- **File:** `src/components/sections/LegalPage.tsx:156`
- **Existing:** `max-w-3xl` (768px)
- **Problem:** Lines reach about 90 characters. Around 65 to 80 is easier for long text.
- **Correction:** Use `max-w-2xl` on the body container. Leave the page heading as it is.

### U-05: The date is not machine-readable (P3)

- **File:** `src/components/sections/LegalPage.tsx:144-149`
- **Existing:** Plain text
- **Correction:** Wrap the date in `<time dateTime="2026-12-30">`, using the real release date. Combine this with the label change in P-09.

### Related: Contact form notice position (P-11, P2)

- **File:** `src/components/sections/ContactForm.tsx:452`
- **Existing:** The notice appears below the "Send enquiry" button.
- **Correction:** Move the `ContactDataNotice` line above the row that holds the button. Keep it collapsed by default.

## Details checked

### Headings and HTML

- One `<h1>` per page, followed by `<h2>` and `<h3>` in order.
- Lists use real `<ul>` elements, and page content sits inside `<main>`.
- There are no tables, and none are needed.
- Content is in the HTML sent by the server, so it does not depend on animation.

### Links

| Link | Result |
|---|---|
| Footer to Privacy, Terms and Security | Works, and opens at the top of the page |
| Privacy to Security | Works |
| Terms to Privacy, and Security to Privacy | Works |
| Contact form to `/privacy#contact-form-data` | Works. The heading is not hidden behind the fixed header. |
| Email links | Correct address |

### Contrast

| Text | Measured | Result |
|---|---|---|
| Body text | 5.97:1 | Pass |
| Links in text | 4.81:1 | Pass |
| Footer legal links | 4.45:1 | Just below 4.5:1 |

### SEO

| Page | Title | Description length | Canonical | Indexable |
|---|---|---|---|---|
| Privacy | Privacy Policy \| Triodec | 135 | `https://triodec.com/privacy` | Yes |
| Terms | Terms of Use \| Triodec | 117 | `https://triodec.com/terms` | Yes |
| Security | Security at Triodec | 119 | `https://triodec.com/security` | Yes |

All three are in the sitemap. The canonical domain needs a decision (G-06).

### Code quality

- One shared component renders all three pages, so there is no meaningful duplication. The three short route files are fine as they are.
- The small text formatter for bold and links is enough. A Markdown library is not needed.
- The publication check is more than a static page usually needs, but it is tested and useful. Do not extend it.

## Existing issues outside this PR

Handle these separately:

- The footer's Glassdoor button opens the Glassdoor homepage, not a Triodec profile (`Footer.tsx:109`).
- The site has no "skip to content" link for keyboard users.
- The styles name DM Sans and Space Grotesk, but no web font files load, so visitors without them see a system font.
