---
name: Homepage length review
overview: Shorten the homepage, remove the FAQ, theme the scrollbar, and add a hands-on AI desk where visitors can run an invoice follow-up, reply, and approve a draft.
todos:
  - id: remove-faq-sections
    content: Remove homepage FAQ, JSON-LD, and the overlapping Problems, AI, Tech, Industries, and Why sections
    status: pending
  - id: ai-desk-section
    content: Add a hands-on AI desk where visitors choose a channel, send a sample reply, and approve or hold the draft
    status: pending
  - id: compact-remaining
    content: Compact services, projects, process, and trust, and tighten homepage spacing
    status: pending
  - id: theme-scrollbar
    content: Theme the scrollbar with standard and WebKit styles
    status: pending
  - id: tests-verify
    content: Update homepage tests, run bun test, and verify desktop and mobile in the browser
    status: pending
isProject: false
---

# Homepage review and shorter layout

## Review

The current homepage in [`src/routes/index.tsx`](src/routes/index.tsx) has 12 blocks: Hero, Services, Problems, AI, Tech, Why Triodec, Industries, Projects, Process, Trust, FAQ, CTA. That is too long for a first visit.

The copy is clearer than the old site, but the page now reads like a strategy document:

- Services, Problems, AI, and Tech repeat the same offer in four different lists.
- Industries named-project rows repeat the four featured case studies.
- Why Triodec, Process, and Trust all restate communication, involvement, and after-launch support.
- FAQ belongs on [`src/routes/contact.tsx`](src/routes/contact.tsx), which already has the operational questions. Homepage FAQ adds length without helping a first scan.
- Each `section-breathe` block uses up to 9rem padding on large screens in [`src/styles.css`](src/styles.css), so even useful sections feel stretched.

Scrollbar styling is incomplete. [`src/styles.css`](src/styles.css) only sets WebKit rules, with a faint blue thumb. There is no standard `scrollbar-width` / `scrollbar-color`, so Firefox and some Chromium setups still show a default bar.

Unused visuals such as [`LiveSystemComposer`](src/components/system-visuals/LiveSystemComposer.tsx) should stay unused. That composer invents latency, reliability, and cost numbers, which the strategy forbids.

## Project names

Keep the original public project names. They are already on the live case-study pages, and a named product is stronger proof than a generic “booking app” or “invoice tool.”

Use each name with the work it does, so a first-time visitor does not have to decode the label:

- Business Matrix Solutions: jobs, crew, calendar, stock, estimates, invoices
- Occasion: classes, workshops, events, waitlists, checkout
- AR Workflow: AI follow-up on unpaid invoices, with a person approving the reply
- Face to Face: conference sessions, registration, and payment

Do not invent client names. Do not feature Role agents or LinkedIn prospects as completed homepage proof while those pages are labeled ongoing.

## New homepage sequence

Keep the approved H1, hero copy, CTAs, AI naming, and real project facts. Cut the page to seven blocks:

1. Hero
2. Hands-on AI desk
3. Services, compact
4. Featured projects, tighter
5. How we work
6. Trust and reviews
7. Final CTA

```mermaid
flowchart TD
  hero[Hero]
  aiDesk[AIDesk]
  services[CompactServices]
  projects[FeaturedProjects]
  process[HowWeWork]
  trust[TrustAndReviews]
  cta[FinalCTA]
  hero --> aiDesk --> services --> projects --> process --> trust --> cta
```

## Remove from the homepage

- FAQ UI and homepage `FAQPage` JSON-LD in [`src/routes/index.tsx`](src/routes/index.tsx). Keep FAQ on Contact and AI pages.
- [`ProblemsGrid`](src/components/sections/ProblemsGrid.tsx) as a full section.
- [`AIShowcase`](src/components/sections/AIShowcase.tsx) as a six-card section. The new AI desk replaces it.
- [`TechStack`](src/components/sections/TechStack.tsx) catalog. Keep a short stack line on the relevant service cards.
- [`HomeIndustries`](src/components/sections/HomeIndustries.tsx). Named work already lives in projects; sector pages stay in the nav and footer.
- [`ExperienceEditorial`](src/components/sections/ExperienceEditorial.tsx) as a long Why section. Keep three short working habits inside Trust.

Leave the unused section files in place unless they become dead after the homepage change. Do not rewrite inner pages in this pass.

## Innovative section: hands-on AI desk

Add [`src/components/sections/AIDesk.tsx`](src/components/sections/AIDesk.tsx).

A stepper is not enough. The signature section should feel like using the product. The visitor runs a labeled example of AR Workflow, the public completed AI project.

The desk has three working parts:

- Invoice: a sample unpaid invoice, clearly marked as an example, not a real customer
- Conversation: follow-up, customer reply, AI draft, and the approval step
- System view: invoice record, channel, payment, QuickBooks sync, draft, and hold for a person

Visitor actions:

1. Choose the follow-up channel: email, text, or voicemail.
2. Send the routine reminder.
3. Reply as the customer, either with a short typed note or with one of these example replies: “I’ll pay Friday,” “This amount looks wrong,” “Please call me.”
4. Watch AI draft the next message from that reply.
5. Approve the draft, hold it, or send the case to a person.
6. If the reply is a dispute, a missed promise, or a request for a call, the desk flags it instead of sending on its own.

Two lenses stay available while this happens:

- Business: what the office and the customer see
- Engineering: the record, the draft, the approval, and the QuickBooks sync

The example replies and drafts are scripted from the AR Workflow case study. A typed reply is classified only into those same paths: payment promise, dispute, call request, or unclear. Unclear goes to a person. This is a product demonstration, not a live model, and the section says so. No invented accuracy scores, latency, savings, or fake production console.

The section links to `/case-studies/ar-workflow` and `/ai`.

This is meant to impress every visitor type: an owner can approve or hold a reply, a founder can see AI doing a real task, a product manager can see the exception path, and a CTO can switch to the system view.

Honor reduced motion. On small screens, stack the invoice, conversation, and system view. Keep AI in proportion: the rest of the homepage still covers custom software, apps, cloud, and existing systems.

## Compact the remaining sections

- [`CapabilitiesGrid`](src/components/sections/CapabilitiesGrid.tsx): keep the six services, shorten each card to title, one sentence, and link. Drop the decorative traces.
- [`HomeProjects`](src/components/sections/HomeProjects.tsx): keep the four public project names, but use one featured card plus three shorter rows instead of four full challenge/solution writeups. Lead with the work, then the name.
- [`ProcessTimeline`](src/components/sections/ProcessTimeline.tsx): keep the seven steps, reduce vertical padding.
- [`Testimonials`](src/components/sections/Testimonials.tsx): keep company facts and Clutch quotes; add three short Why lines: start from the problem, new builds and live products, the person you speak with stays involved.
- Tighten homepage section padding so the shorter sequence does not still feel endless.

## Scrollbar

Update [`src/styles.css`](src/styles.css):

- Add `scrollbar-width: thin` and `scrollbar-color` using brand blue on the surface track.
- Restyle the WebKit thumb to a stronger navy/primary color, 8px, rounded, with a clearer hover state.
- Keep the track close to the page background so the bar matches the light theme.

## Tests and verification

Update [`tests/homepage-content.test.ts`](tests/homepage-content.test.ts):

- Homepage route no longer includes FAQ or `faqJsonLd`.
- Homepage still has the approved H1, four featured public project names, and AI naming.
- AI desk source uses AR Workflow facts only, labels the invoice as an example, and has no invented metrics.

Then run `bun test`, lint the changed files, and verify in the browser: desktop and mobile homepage, AI desk channel choice, customer reply, draft approval or hold, lens switching, FAQ absent on home and still present on Contact, themed scrollbar, and CTAs to Contact and Case Studies.
