---
name: Legal pages fixes
overview: "Fix the review findings on the legal-pages branch in three stages: changes that need no outside input, changes that need company facts, then legal sign-off and release. PR #13 stays unmerged until the last stage is complete."
todos:
  - id: decide-repo-privacy
    content: "Company: decide how to handle internal legal notes in the public repository before any commit (G-05)"
    status: pending
  - id: send-questions
    content: "Company: answer the 13 questions in IMPROVEMENT_PLAN.md"
    status: pending
  - id: stage1-content
    content: Update Privacy, Terms and Security wording that needs no company facts (P-02, P-08, P-12, T-02, T-04, T-05, S-03)
    status: completed
  - id: stage1-form
    content: Move the Contact form notice above the submit row and add recipients (P-11)
    status: completed
  - id: stage1-ui
    content: Apply layout, contrast, date and SEO fixes (U-01 to U-05, P-09)
    status: completed
  - id: stage1-pr
    content: "Draft the PR #13 description (G-07)"
    status: completed
  - id: stage1-verify
    content: Add tests, run the test suite and build, check pages in the browser, update statuses
    status: completed
  - id: stage2-facts
    content: Add confirmed company facts and update the matching tests (G-01, G-03, G-04, G-06, P-01, P-03 to P-07, P-10, S-01, S-02, T-03)
    status: pending
  - id: stage3-signoff
    content: Get legal review, apply its changes including T-01, and record approvals (G-02)
    status: pending
  - id: stage3-release
    content: Set the release date, complete the pre-merge list, merge, and recheck the live domain
    status: pending
isProject: false
---

# Fix the legal pages review findings

Source: [IMPROVEMENT_PLAN.md](docs/legal-pages-review/IMPROVEMENT_PLAN.md) (33 findings), with replacement text in [CONTENT_RECOMMENDATIONS.md](docs/legal-pages-review/CONTENT_RECOMMENDATIONS.md).

## Approach

- Work on `legal-pages`. Confirming this plan lifts the earlier "do not modify the website" rule for the files listed here.
- **Do not merge [PR #13](https://github.com/TriodecSolutions/triodec-site/pull/13) until Stage 3 is complete.** Merging publishes the pages.
- Keep `approved: true` on the branch and use the merge as the gate. Setting it to `false` would hide the footer links and need test changes that are later undone.
- Draft the wording that needs legal approval now, so the lawyer reviews one near-final version.
- Never put a `[PLACEHOLDER]` in a content file.
- No commit or push unless you ask.

```mermaid
flowchart LR
  stage1["Stage 1: Fix now"] --> stage3["Stage 3: Sign-off and release"]
  answers["Company answers"] --> stage2["Stage 2: Add company facts"]
  stage2 --> stage3
  stage3 --> merge["Merge PR 13"]
```

## Stage 1: Fix now

I can do this in about 5 minutes, including tests, a build and a browser check.

**Privacy** in [privacy.ts](src/data/legal/privacy.ts)
- P-02: full list of rights and a complaints route. Leave out the response time until it is confirmed.
- P-08, P-12: remove the "acknowledge" and "continued use" sentences, remove the repeated update text, and say "under 18".

**Terms** in [terms.ts](src/data/legal/terms.ts)
- T-02: clear automated-copying rule that allows search indexing and `llms.txt` use.
- T-04, T-05: shorter liability and services sections. *Lawyer to approve.*

**Security** in [security.ts](src/data/legal/security.ts)
- S-03: say that reports are welcome but testing needs written permission. *Lawyer to approve.*

**Contact form**
- P-11: move `ContactDataNotice` above the submit row in [ContactForm.tsx](src/components/sections/ContactForm.tsx), and add who receives the data in [contact-notice.ts](src/data/legal/contact-notice.ts).

**Layout and SEO**
- U-01: `text-ink-deep/55` to `text-ink-deep/70` on the legal links row in [Footer.tsx](src/components/layout/Footer.tsx).
- U-02: add Twitter title and description in [legal-head.ts](src/lib/legal-head.ts).
- U-03: add an optional section `id` in [shared.ts](src/data/legal/shared.ts) and render it on each `<h2>`.
- U-04, U-05, P-09: in [LegalPage.tsx](src/components/sections/LegalPage.tsx), use `max-w-2xl` for the body, wrap the date in `<time>`, and label it "Effective and last updated".

**Pull request**
- G-07: I draft a description covering the chat, address, structured data and form changes. You paste it into GitHub.

## Stage 2: Add company facts

Each item starts when its answer arrives. The full list of 13 questions is in the improvement plan.

- **Registered name, entity type, number and office:** G-01, G-03. Also update lines 91 and 94 of [legal-pages.test.ts](tests/legal-pages.test.ts), which currently enforce the old values.
- **Retention periods:** P-01
- **Email provider and processing countries:** P-03, P-04
- **Who handles privacy requests and security incidents, and the response time:** G-04, S-01, P-02
- **EU, UK or California target markets:** P-05
- **Chat on or off at launch:** P-07
- **Marketing to people who enquire:** P-10
- **How security is agreed with customers:** S-02
- **Rights to reviews, client names and images:** T-03
- **Final domain, with or without `www`:** G-06
- **Analytics and Tawk variables blank in Vercel:** P-06. This is a settings check, not a code change.

## Stage 3: Sign-off and release

1. Lawyer reviews Privacy, Terms, the form notice and the Security testing wording. This includes T-01 (courts and acceptance), G-03 and P-05.
2. Record the approver's name and date for every page (G-02).
3. Set `lastUpdated` to the release date.
4. Complete the "Before merging" list in the improvement plan, then merge.
5. Recheck all three pages, the footer links and cookies on the live domain.

## Decide before any commit

G-05: the repository is public. The review folder is still uncommitted, and the existing [approval checklist](docs/legal-page-approval-checklist.md) is already public. Choose between making the repository private and keeping these notes elsewhere. Until then, leave `docs/legal-pages-review/` out of commits.

## Checks after Stages 1 and 2

- `bun test` passes, with tests added for the Twitter tags and the notice position.
- `VERCEL=1 npm run build` passes. Run it in a temporary copy, because the build regenerates public files.
- Pages checked at 320, 375, 768 and 1440 px, with footer contrast above 4.5:1.
- Status column updated in the improvement plan.

## Not included

- S-04 (HTTPS sentence) and the contents list, both optional.
- Cookie banner, analytics, new pages or a redesign.
- The Glassdoor link, skip link and web fonts, which were there before this PR.
