# Content and SEO publication check

Copy per important page. Record URL, environment/build, date, [brief](SEO_CONTENT_BRIEF_TEMPLATE.md), reviewer and evidence. Check only verified items; annotate **N/A with reason** or **pending with owner**. A documentation or source review is not a production pass.

## Content

- [ ] Page purpose and reader's next decision are clear.
- [ ] Target audience and knowledge level are defined.
- [ ] Content is accurate, up to date and consistent with approved positioning.
- [ ] [Brand voice](../content/BRAND_VOICE.md), service names and terminology are consistent.
- [ ] The value proposition explains a specific task and benefit.
- [ ] Claims, client permissions, quotes, dates, author, numbers and project status are verified. No public TODOs.
- [ ] Content is original and useful; no filler, swapped service names or unnecessary rewrites.
- [ ] The CTA is clear and significant message changes are explained and approved.

## On-page SEO

- [ ] Page title is unique and names the distinguishing topic.
- [ ] Meta description is relevant, accurate and distinct.
- [ ] One descriptive H1 appears in main content.
- [ ] Heading structure is logical, including cards, steps and related articles.
- [ ] [Search intent](KEYWORD_RESEARCH.md) is addressed; no needless overlap with an existing URL.
- [ ] Keywords are used naturally without density targets.
- [ ] Internal links are relevant, descriptive and preserved where correct. Check incoming links too.
- [ ] Alt text matches the image's purpose; decorative images have empty alt.
- [ ] Canonical URL is correct where applicable; OG and Twitter fields match this page and use absolute image URLs.

## Technical SEO

- [ ] Page is indexable when intended. Preview controls and production directives are verified separately.
- [ ] Raw SSR output includes important content, metadata and real links. Text remains available without animation or JS.
- [ ] Direct load, hydration, sibling navigation and back navigation preserve content and correct head tags.
- [ ] HTTP status is correct, redirects are direct, and invalid routes return actual 404s.
- [ ] Sitemap and robots rules match the intended URL set. Check generated files against source.
- [ ] No broken internal or external links, fragments, assets or placeholder policy destinations.
- [ ] Structured data is accurate if implemented, matches visible facts and passes relevant validation; no unsupported result promises.
- [ ] Mobile presentation is usable: no clipped copy, obscured controls or unusable tables.
- [ ] Performance is acceptable against an agreed baseline. Check image sizing, loading, layout stability and available Web Vitals; record test conditions.

## Conversion

- [ ] Main CTA is easy to find, consistent with its destination and useful at this stage.
- [ ] Contact expectations are clear: an enquiry requests an email response, not an automatic reservation.
- [ ] Trust elements are genuine, attributable, approved and relevant.
- [ ] Form experience is accessible: labels, instructions, focus, keyboard, selected states, error recovery and success announcement.
- [ ] Required and optional fields, budget uncertainty, privacy explanation and direct email are clear.
- [ ] No misleading promises about staffing, response, price, outcome, security, rankings or timing.
- [ ] If testing submission, an approved test environment and recipient are used; no personal information is sent to analytics.

## Sign-off

- Recommendation: hold / ready for approval / approved by authorised reviewer.
- Blocking issue → affected URL → evidence → responsible person → recheck:
- Follow-up: after release, verify [production HTML and status](TECHNICAL_SEO.md), record deployment differences, update the map and review relevant enquiry or search evidence when available.

Hold publication for unsupported material claims, inaccessible essential actions, misleading contact promises, an incorrect production target or unintended indexing controls. Never infer approval from a completed AI review.
