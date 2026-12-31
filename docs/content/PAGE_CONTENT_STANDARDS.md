# Page structures for Triodec

Choose sections that resolve a real question. These are recommendations, not component requirements. Combine, reorder or omit sections when they duplicate another answer. Define one primary reader, decision and action using the [brief](../seo/SEO_CONTENT_BRIEF_TEMPLATE.md). All example directions are proposals.

## Homepage

The [current page](../../src/routes/index.tsx) draws on [homepage data](../../src/data/homepage.ts). Its job is orientation, not full service documentation. The [shorter draft](../triodec-homepage-content-strategy.md) is not an instruction to restructure it.

1. **Hero:** welcome someone building a product or improving a system.
2. **Value proposition:** specify what Triodec can design, build, connect or improve.
3. **Services:** group by task, with descriptive links to `/solutions`, `/ai` and specific service pages.
4. **Benefits:** explain how the work changes a booking, job, invoice or release.
5. **Differences:** show a real decision, such as keeping an existing system where practical.
6. **Approach:** what to send, what is clarified and how options are discussed.
7. **Proof:** one or two contrasting examples with direct links. Avoid repeating AR Workflow in every section.
8. **Testimonials:** include only independently checked, approved material and attribution.
9. **FAQ:** answer broad buying questions, routing detailed questions to the relevant service.
10. **Final CTA:** invite the goal and obstacle; offer proof for readers not ready to enquire.

## Service hubs and individual services

`/solutions` and `/ai` help readers choose. Compare options by task and provide a clear link to every child. Do not repeat the full child pages or list vendors in place of a decision.

For each [solution](../../src/data/solutions.ts) or [AI service](../../src/data/ai.ts):

1. Name the specific service and job in the H1 or supporting line.
2. Describe who owns the problem and how it happens today.
3. Explain what the service does and when it is a poor fit.
4. Connect benefits to changes the reader could observe.
5. Identify deliverables, inputs, dependencies and exclusions.
6. Describe the decisions, checks and handover that matter for this service.
7. Show relevant approved work. If none fits, explain a method without disguising it as a result.
8. Answer service-specific objections, including what is unknown before scoping.
9. Link an adjacent option or guide and explain why the reader might need it.
10. Ask for the relevant context through `/contact`.

**Substitution test:** replace the service name. If most paragraphs still fit, the page needs better information. A chatbot page should explain source updates, unanswered questions and handoff. An agent page should specify permitted actions, stopping conditions and approvals. A cloud page needs dependencies, rollback and ongoing cost ownership. These are distinct decisions, not interchangeable templates.

## Industry pages and campaign landing pages

- An [industry](../../src/data/industries.ts) page starts with a sector-specific workflow, roles and constraints, then illustrates a decision, suitable services, proof with its limitations, and a focused CTA. A clinic booking example must not become a claim of regulated healthcare delivery. The hub helps visitors select a sector.
- For a landing page, repeat the referring promise accurately, identify fit and exclusions, address one objection, show one piece of proof and offer one primary action. Provide an accessible alternative contact method. Establish unique search purpose and index policy before adding a route. Prefer improving an existing service page over a campaign clone.

## About

Use [About](../../src/routes/about.tsx) to explain who Triodec is, its purpose, verified history, team responsibilities, experience, values and approach. Connect each value to a decision or approved example. Separate a stated mission from an inferred purpose. Verify names, dates, biographies, staffing promises, credentials and any statistic with the owner. A founding year is not accumulated team experience. Close with relevant work or a conversation.

## Contact

Follow the [actual enquiry flow](CONVERSION_COPYWRITING.md). Invite a short description; present form and direct email. Identify required choices and optional details, explain why data is requested and link only an approved working privacy notice. Show how errors are corrected, what success means and what happens next. Never require a phone call or suggest one has been booked. Avoid repeating the same invitation in every section.

## Case studies

The index should help compare projects by problem, sector where confirmed, contribution and status. For each [project](../../src/data/case-studies.ts), collect:

- **Context and permission:** approved project name, user, existing system, Triodec's role and current status. Respect anonymisation.
- **Problem and objective:** initial workflow, constraint and agreed definition of success. Separate an objective from a result.
- **Strategy and work:** options, reason for the choice, implementation, handoff and other contributors. Name only verified integrations.
- **Deliverables:** show the workflow with approved screenshots, redaction and meaningful alt text. Label ongoing work and open-source contributions correctly.
- **Results and evidence:** distinguish shipped behaviour, observed change and measured outcome. A number needs baseline, period, unit, sample, method, source and permission. If these are missing, describe the delivered feature only. Do not invent a testimonial to complete a layout.
- **Next decision:** link the most relevant service and invite a similar problem. Avoid presenting a past outcome as a guarantee.

## Blog and resources

Start from a real buyer question or implementation lesson. Search the [topic map](../seo/KEYWORD_RESEARCH.md) and [clusters](../seo/CONTENT_CLUSTERS.md) for an existing answer before creating another post. The [post collection](../../src/data/posts.ts) combines inline records and longer [article modules](../../src/data/posts/).

1. Define intent, audience expertise and the decision the reader should be able to make. Reject topics that add only another keyword variation.
2. State the answer and limits early. Use a descriptive title, prerequisites, logical steps or comparison, a worked example, exceptions and a practical conclusion. Add a contents list only if it helps navigation.
3. Check primary documentation, versions, dates and permissions. Cite sources beside time-sensitive or quantitative claims. Label illustrative patterns; do not recast them as client outcomes.
4. Show the real author or responsible organisation and accurate dates. Record the reviewer and next review trigger. Do not invent a Person or advance a date for cosmetic freshness.
5. Link the next useful guide, related resource and relevant service where justified. Let a reader complete the task without a sales call. End with a natural next step, then run [publication QA](../seo/SEO_CONTENT_QA_CHECKLIST.md).
