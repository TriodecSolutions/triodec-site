# Legal pages review

Review of the Privacy Policy, Terms of Use and Security pages. Start here, then work through [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md).

This is a content and frontend review. It is not legal advice and does not certify compliance with any law.

## What was reviewed

| | |
|---|---|
| Review date | 30 December 2026 |
| Branch | `legal-pages`, commit `db2ac78` |
| Pull request | [#13 "add legal pages"](https://github.com/TriodecSolutions/triodec-site/pull/13), open |
| Base branch | `main`, commit `e2d4f26` |
| Size | 35 files, +1,719 / −105 |

| Page | Route | Content file |
|---|---|---|
| Privacy Policy | `/privacy` | `src/data/legal/privacy.ts` |
| Terms of Use (the "Terms & Conditions" page) | `/terms` | `src/data/legal/terms.ts` |
| Security | `/security` | `src/data/legal/security.ts` |

The PR also adds a data notice to the Contact form (`src/data/legal/contact-notice.ts`). It was reviewed because it has to agree with the Privacy Policy.

## Result: REQUEST CHANGES

The implementation is good and the writing is mostly clear and honest. Do not merge until both P0 items are closed, because merging publishes the pages.

| Priority | Count |
|---|---|
| P0 Critical | 2 |
| P1 High | 10 |
| P2 Medium | 14 |
| P3 Low | 7 |

The most important findings:

1. **The company name may be incomplete (G-01).** The pages name "Triodec Solutions". Public registry listings show "Triodec Solutions LLP". Confirm against the company's own registration record.
2. **The pages are marked approved without a recorded sign-off (G-02).** The PR's own checklist says no lawyer has reviewed them, and its sign-off table is empty.
3. **Some privacy statements are too general (P-01 to P-05).** Retention, visitor rights, overseas processing, the email provider and legal basis need company facts.
4. **An internal checklist is in a public repository (G-05).** See the warning below.

## What already works well

- No invented certifications, audits, encryption claims or guarantees.
- The cookie and session storage statement matched the site when tested.
- The form fields listed in the policy match the fields the code sends.
- The pages share one layout and match the site's design. No horizontal overflow at 320, 375, 768 or 1440 px.
- All 49 tests pass.

## Documents

| File | Use it for |
|---|---|
| [REVIEW_REPORT.md](./REVIEW_REPORT.md) | Every finding, with file, reason and correction |
| [IMPROVEMENT_PLAN.md](./IMPROVEMENT_PLAN.md) | The checklist to implement |
| [CONTENT_RECOMMENDATIONS.md](./CONTENT_RECOMMENDATIONS.md) | Replacement text |
| [LEGAL_COMPLIANCE_CHECKLIST.md](./LEGAL_COMPLIANCE_CHECKLIST.md) | Which laws may apply, with official references |
| [UI_REVIEW.md](./UI_REVIEW.md) | Layout, accessibility and SEO |

## Instructions for the developer

1. Get the answers listed under "Company answers needed" in the improvement plan. Several tasks cannot be finished without them.
2. Work in priority order: P0, P1, P2, P3.
3. Copy replacement text from the content recommendations. Text in `[SQUARE BRACKETS]` is a placeholder. Never publish one.
4. Shared details such as the company name live in `src/data/legal/shared.ts`. Change them there, not on each page.
5. Update `tests/legal-pages.test.ts` with the content. It currently requires the name "Triodec Solutions" (line 91) and an empty address (line 94), so correct fixes to G-01 and G-03 will fail until those lines change.
6. Update `lastUpdated` on each page you change. Then run `bun test` and `npm run build`.
7. Set the Status column in the plan as you go.

> **Before you commit this folder:** the GitHub repository is public. Anything committed here can be read by anyone, including these findings. Decide on G-05 first.

## Limits of this review

- The PR's Vercel preview needs a login, so pages were checked by running the branch locally.
- Vercel environment variables, provider contracts, the mailbox and company records were not accessible.
- The registered name came from public registry listings, not from the Ministry of Corporate Affairs portal.
- Checked in Chrome only. Firefox, Safari and screen readers were not tested.
