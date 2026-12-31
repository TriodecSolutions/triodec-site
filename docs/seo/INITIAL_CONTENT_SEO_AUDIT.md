# Triodec content and SEO audit

Baseline: 31 December 2026 (IST). Scope: the repository and [reference deployment](https://triodec-site.vercel.app/), following the [site quality plan](../site-quality-plan.md). This is a review, not approval to change copy. Production indexing, traffic, rankings, enquiries and the business truth of claims cannot be inferred from this crawl.

## Method and coverage

Reconciled [route modules](../../src/routes/), [content records](../../src/data/), in-memory [generator](../../src/lib/generate-public-seo.ts) output and [sitemap](../../public/sitemap.xml): eight standalone/index URLs plus 44 details in five collections; 13 page modules and a shared root. All 52 paths below were individually requested with GET on the reference host. Parsed pre-JavaScript HTML, response headers, head elements, JSON-LD, headings, images and anchor destinations. Compared detail descriptions to source `short`, `excerpt` or `seoDescription`; all 44 matched. Sampled copy and interactions in source; no enquiry sent. This establishes a comparable snapshot, not byte-for-byte deployment identity.

**Applies to every row below:** 200, one title and description each (52 distinct of each), one canonical pointing to the matching `https://triodec.com` path, one main H1, one `og:title`, no robots meta or X-Robots-Tag restriction observed. Every path received a main-content link from another page. Root-relative page links resolved within the inventory; the extra `/llms.txt` returned 200. Non-empty same-page fragments in main content matched HTML IDs. No missing `alt` attribute observed; this is not a judgement on alt quality. JSON-LD parsed on all pages with Organization and WebSite. Extra types and shared exceptions are below. No claim of rich-result validity.

[robots.txt](../../public/robots.txt), sitemap and `llms.txt` returned 200. The deployed sitemap and `llms.txt` matched the in-memory generator. `/ai/` returned 307 to `/ai`. `/careers` (archived), `/missing-triodec-page` and `missing-example` under each detail collection returned real 404s. The root is a shell, not a 53rd URL. No evidence of missing page titles, exact duplicate descriptions or soft 404s in these tests.

## Priorities

### Critical

No confirmed site-wide crawl failure or unavailable marketing route in this sample. **Production release gate:** verify which build is on the canonical domain, HTTPS/host redirects, robots, status and canonical destination content there. Do not use a different deployment as evidence about this build. If production blocks intended pages or canonicals lead to unrelated content, resolve before launch.

### High priority

- **P1 — Trust and substantiation.** [About stats](../../src/components/sections/StatsStrip.tsx) declare 98% client satisfaction; no sample, period, survey or calculation found. The [internal tools article](../../src/data/posts.ts) says tools “almost always return it five times over”. Hold both from reuse. Ask for underlying evidence or approval to remove/qualify. Verify [Clutch material](../../src/data/testimonials.ts) against the original wording: a summary in a [blockquote](../../src/components/sections/Testimonials.tsx) could read as a direct quote. Record permissions separately.
- **P2 — Missing policy destinations.** [Footer](../../src/components/layout/Footer.tsx) renders Privacy, Terms and Security as `#` on all 52 pages. The [form](../../src/components/sections/ContactForm.tsx) explains purpose but gives no working privacy link. Obtain approved destinations or remove misleading controls with approval. Verify keyboard navigation and final 200 responses.
- **P3 — Enquiry versus booking.** 19 pages (`/ai` and all AI, solution and industry details) offer “Book a 30-minute call”; [CTA defaults](../../src/components/sections/CTABanner.tsx) say “Schedule consultation”. The [contact route](../../src/routes/contact.tsx) takes a note for an email reply, not a calendar reservation. The generator also calls this booking. Align promises with the destination and confirm the response window, call and written follow-up with operations. Retest each CTA and confirmation state.
- **P4 — Access before hydration.** All 51 inner pages had an H1 ancestor with inline `opacity:0` in HTML. [PageHeader](../../src/components/sections/PageHeader.tsx) wraps the H1 in [Reveal](../../src/components/motion/Reveal.tsx). [FAQ](../../src/components/sections/FAQ.tsx) mounts only the open answer initially. Keep essential text visible by default and available outside interactions. Test with delayed/disabled JS and reduced motion; markup presence alone does not prove visibility or a ranking effect.
- **P5 — Preview controls.** The reference build is publicly reachable with permissive crawl signals. Canonicals are not access control. Confirm deployment policy, restrict non-public previews or apply preview-only noindex where appropriate, then verify that production is unaffected. Actual indexing is unknown.

### Recommended improvement

- **R1 — Sharing.** [Root](../../src/routes/__root.tsx) Twitter title appears on 40 URLs including home: all 39 non-home, non-post URLs reuse it. [Case-study metadata](../../src/routes/case-studies.$slug.tsx) passes root-relative `cover` to OG, Twitter and Article. AR Workflow also inherits the generic OG image alt. Supply absolute page-specific images, matching descriptions/alt and social titles. Check raw tags and share previews after implementation.
- **R2 — Structure and proof.** All 12 AI/solution details jump from H2 to H4 for capabilities and process. Use H3 under the section H2. Both templates repeat the same four project links (BMS, Occasion, AR Workflow, Face to Face), irrespective of service. Select evidence by task and add contextual return links from case studies. Verify headings and destinations in HTML.
- **R3 — Audience and scope.** Home and contact welcome early ideas; About's description excludes them by implication. The AI detail template promises continuity and a small team; contact says the same person “tends to” stay. [FAQs](../../src/data/faqs.ts) name Google Cloud while [chat](../../src/lib/chat-instructions.ts) limits named cloud work to AWS and Azure. Get owner decisions before unifying claims. Neither [draft](../triodec-homepage-content-strategy.md) nor [AI proposal](../triodec-ai-content-strategy.md) is approved copy.
- **R4 — Images.** All 106 main-content image instances lacked a complete width/height attribute pair and none used `srcset`. All 15 distinct site-relative main image URLs, `/logo.png` and `/og/triodec.png` returned 200 with image content types. Blog cards repeat titles as alt; case cards use project names. Review decorative versus informative purpose, adjacent link text, CSS space reservation and responsive delivery. Test actual layout shift and bytes on mobile before claiming performance issues.
- **R5 — Structured data.** Nine URLs emit FAQPage. [Google retired FAQ rich results](https://developers.google.com/search/updates#removing-faq-rich-result). Keep useful answers; recommend retiring unsupported markup absent a verified use. Review repeated organization details, sector-as-Service semantics and case-as-Article fit against visible text. Validate after changes.
- **R6 — Form friction.** Interest selection gates send; “Not sure yet” is available. The [server](../../src/lib/submit-contact.ts) expects 10–4,000 message characters while the textarea only indicates required. Show the constraint before submission, associate errors and group labels, test focus and success announcements in a safe environment. Verify rather than assume abandonment.

### Optional enhancement

- Align the tracked [llms.txt](../../public/llms.txt) introductory service sentence with the generator on the next authorised regeneration (one differing line; deployed copy already matches). This is not an indexing requirement.
- Consider permanent normalisation for stable slash variants; ensure invalid routes avoid fallback hub canonicals and empty entity fields (sample `/ai/missing-example` and `/blog/missing-example`). Preserve 404, which does not require `noindex`. Add sitemap modification dates only if trustworthy.

## URL review ledger

Each group inherits the baseline above and its template notes. Entries identify the reader's task and a specific editorial check or proposed next link, **not** proof that a project delivered a suggested outcome. Topic and intent assignments live in the [keyword map](KEYWORD_RESEARCH.md).

### Standalone and index pages

| URL | Reader and purpose | Observation or next step |
| --- | --- | --- |
| `/` | New and existing product owners choosing a partner | FAQPage. Strong problem-led enquiry and case CTA. Services, problems and technology lists revisit the same work; review repeated invoice examples before shortening. |
| `/ai` | Teams deciding where AI fits | FAQPage + BreadcrumbList. Six choices, but general project FAQs; explain when a simple rule is enough. P3, R1. |
| `/solutions` | IT buyers selecting a service | “Small team” leads ahead of the buyer's job. Keep six distinct paths; confirm staffing claim. |
| `/industries` | Sector buyers checking fit | All six sectors reachable. Explain that examples illustrate workflows, not six verified client lists. |
| `/case-studies` | Buyers comparing evidence | Fourteen cards; secondary “Or browse case studies” links back to this index. Offer a relevant service path instead. |
| `/about` | Buyers checking credibility | “Started in 2022” gives history but little scope. P1, R3. Connect named work to projects. |
| `/blog` | Readers choosing a guide | Descriptive title, broad “Notes from the work” H1. Other article H3s appear under the featured post H2; give peers a real group heading. Article discovery is the main action. |
| `/contact` | Prospects sending context | FAQPage. Email and short-note examples help; team continuity repeats in adjacent fit bullets. “Speak” introduces email. P2, P3, R6. |

### Service details

All emit Service. AI also emits BreadcrumbList and FAQPage. Each has a named service H1, a contact path, a hub link, repeated proof and one main image. Apply P3, R1–R5. AI titles append “services” mechanically (e.g. “AI Agents services”).

| URL | Reader and purpose | Review or next link |
| --- | --- | --- |
| `/ai/ai-chatbots` | Support lead evaluating knowledge answers | Clarify source freshness and handoff, not agent actions. Link agent comparison. |
| `/ai/ai-agents` | Operations lead delegating a bounded task | Make approval conditions concrete; link reliability guide, qualify ongoing Role agents work. |
| `/ai/ai-integrations` | System owner keeping an existing workflow | “Guaranteed loss” is absolute. Verify named tools; link ERP/CRM guide. |
| `/ai/intelligent-automation` | Process owner handling exceptions | Separate rule-based steps from inference. Compare Dacche approvals without claiming AI there. |
| `/ai/ai-consulting` | Sponsor weighing a pilot | Differentiate AI feasibility from general advisory. Link buy/build guide. |
| `/ai/generative-ai-development` | Product lead assessing drafts | Explain review of generated output, not just chat. Link pilot roadmap. |
| `/solutions/managed-services` | IT owner evaluating support | Named engineers and written response terms need scope; distinguish support from enquiry time. |
| `/solutions/it-consulting-advisory` | Buyer comparing technology choices | Separate a written options plan from implementation; link legacy decision guide. |
| `/solutions/cyber-security` | Product team preparing a review | Clarify build controls versus SOC operations. Link application checklist. |
| `/solutions/web-development` | Product owner planning site or app | Separate editable site from transactional portal. Link Indotech or Occasion accordingly. |
| `/solutions/mobile-development` | Product lead choosing app approach | Explain native/shared decision and offline constraints. Do not present web proof as native delivery. |
| `/solutions/cloud-services` | Infrastructure owner moving workloads | Separate migration planning from cost management. Link both specialist guides. |

### Industry details

Service schema; sector-only H1 and title, short summaries, repeated “What the work comes down to” heading. No main images. Each main area links only to contact and the generic case index. Add the software task to search context and link relevant evidence, not assumed industry credentials. Apply P3, R1, R5.

| URL | Reader and purpose | Review or next link |
| --- | --- | --- |
| `/industries/industry-manufacturing` | Plant lead reconciling work orders and stock | “The page stays on that work” is editorial commentary. Link the named BMS analogy. |
| `/industries/transportation-logistics` | Dispatcher managing schedule changes | “This page covers…” repeats the lead. Show a handover and link mobile development if relevant. |
| `/industries/healthcare` | Clinic manager combining booking and billing | Explain access boundaries; no implied compliance. Link portal development. |
| `/industries/banks-insurance` | Reviewer needing payment records | “Pass a review” needs qualification. Link documented access controls. |
| `/industries/consulting-providers` | Engagement lead managing client access | Distinguish a client portal from Triodec's advisory service. Link web development. |
| `/industries/non-profit` | Small team handling sign-ups | Separate event administration from clinic bookings. Label Occasion as an analogy only. |

### Case studies

Article schema. Titles identify the project, H1s describe tasks; consider adding task context to ambiguous names. One main image each except BMS (two). Main links lead to contact and the case index only. R1, R4 and R5 apply. Treat feature labels as deliverables, not KPIs. “Talk to our team” fits the enquiry destination.

| URL | Buyer checking evidence for | Specific check or contextual return path |
| --- | --- | --- |
| `/case-studies/bms-portal` | Contractor job management | Connect inventory to manufacturing as analogous work, not a plant deployment. |
| `/case-studies/occasion` | Class organiser handling bookings | Link web development; distinguish waitlists from conference sessions. |
| `/case-studies/ar-workflow` | Finance lead following up invoices | Link automation; show approval boundaries, not recovery rates. |
| `/case-studies/f2f` | Conference team scheduling sessions | Link web development; distinguish multi-session administration from Occasion. |
| `/case-studies/gms` | Retailer connecting shops and ERP | Link commerce development; avoid presenting regional storefronts as Triodec offices. |
| `/case-studies/aais` | Awareness lead enabling inbox reports | Link application security; no managed detection claim. |
| `/case-studies/dacche` | IT lead reviewing access approvals | Explain Azure AD to SAP handoff; link advisory without implying certification. |
| `/case-studies/cosmo-chemistry` | Industrial supplier presenting a catalogue | Link website work; avoid unsourced traffic outcomes. |
| `/case-studies/indotech` | Inspection firm explaining services | Link web development; distinguish on-site search from ranking claims. |
| `/case-studies/solidus` | Commerce maintainer evaluating extensions | Distinguish contributions from project ownership. Link web development. |
| `/case-studies/gmail-addon` | Team recording contact notes | Contrast internal capture with AAIS reporting; link web integrations where supported. |
| `/case-studies/magento` | Merchant handling alternate contact information | Explain synchronisation without promising anonymity. Link web development. |
| `/case-studies/role-agents` | Engineering lead exploring task coordination | Keep ongoing status visible; link agents without asserting production impact. |
| `/case-studies/linkedin-prospects` | Business team evaluating research assistance | Keep ongoing status; verify data use and avoid lead-volume claims. |

### Articles

BlogPosting + BreadcrumbList; four main images per page including recommendations. Dates and related articles are present. Check author accountability and freshness. All inherit the consultation CTA. First six have contextual service links; last six had no main links to individual service pages. Use the reader's next decision to select one, not a link quota.

| URL | Reader and purpose | Review or next link |
| --- | --- | --- |
| `/blog/ai-pilot-to-production-roadmap` | Sponsor planning rollout | Several AI links; prioritise the readiness decision over a service list. |
| `/blog/integrating-ai-with-erp-crm-systems` | Application owner planning integration | Keep technical examples distinct from proven vendor deliveries. |
| `/blog/server-migration-checklist-minimal-downtime` | Administrator planning cutover | Title says minimal, H1 says without unplanned downtime. Keep risk explicit. |
| `/blog/cloud-cost-optimization-guide` | Cloud owner managing spend | Keep trade-offs and measurement visible, avoid implied savings. |
| `/blog/application-performance-optimization` | Engineer finding bottlenecks | Retain diagnostic sequence and Web Vitals reference; check metric freshness. |
| `/blog/application-cloud-security-checklist` | Product team reviewing controls | Preserve limitations and distinguish guidance from compliance approval. |
| `/blog/the-quiet-cost-of-legacy-it` | Leader assessing replacement | Qualify prescriptive time ranges; link advisory. |
| `/blog/what-good-soc-actually-looks-like` | Buyer evaluating a provider | Verify generalisations; distinguish buying advice from Triodec's actual security scope. |
| `/blog/cloud-migration-without-the-drama` | Sponsor comparing phased moves | Cross-link server checklist, retain programme-level intent. |
| `/blog/designing-agents-that-do-not-hallucinate` | Developer testing reliability | “Stop” suggests elimination; focus on reducing risk. Link agents. |
| `/blog/the-quiet-power-of-internal-tools` | Operations lead assessing value | Substantiate return claims (P1); link BMS as a workflow example. |
| `/blog/buying-vs-building-in-the-age-of-ai` | Buyer comparing options | Distinguish model training from integrating a tool. Link AI consulting. |

## Close-out evidence needed

Use the [QA checklist](SEO_CONTENT_QA_CHECKLIST.md) for production parity, hydration, keyboard/mobile presentation, external images and destinations, cross-page fragments, structured-data validators and performance. These were not established by HTML inspection. Obtain business sign-off via the [claim register](../content/CONTENT_STRATEGY.md). Search Console, analytics, enquiry quality and actual query overlap require authorised data. Re-run the inventory after route or content changes and record date, host, resolved findings and new exceptions; retain this snapshot as the baseline.
