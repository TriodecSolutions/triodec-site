# From a relevant problem to an enquiry

A useful enquiry tells Triodec enough to discuss a task, person or decision. An early idea counts. A CTA click, form view or chat opening is not a qualified enquiry. Confirm qualification criteria with the owner before measuring success.

## Match the promise to the next screen

| Situation | Lead with | Next step |
| --- | --- | --- |
| Founder with a first idea | Who should use it and the first action they need | “Discuss your idea” → `/contact` |
| Team struggling with a live system | Which workflow is blocked and what must keep running | “Tell us what needs to change” → `/contact` |
| Sponsor exploring AI | A specific task, data source and human decision | “Discuss an AI workflow” → `/contact` |
| Buyer comparing evidence | One closely matched feature with limitations | “See how AR Workflow handles replies” → `/case-studies/ar-workflow` |
| Reader following a guide | The next decision after completing the guide | Link the relevant service or next guide; do not block the answer |

**Default primary:** “Start a conversation” → `/contact`. **Secondary:** “Browse case studies” → `/case-studies` or a named relevant destination. On the case index itself, avoid a link to the same index. **Form:** “Send enquiry”. Later on `/contact`, `#contact-form` returns to the form. Offer [the site's email](../../src/data/site.ts) as an alternative. Chat can direct visitors to a person; it does not confirm a meeting.

[CTABanner](../../src/components/sections/CTABanner.tsx) currently defaults to “Schedule consultation”, and some hero links offer a booking. These are existing issues, not the standard. Do not promise a calendar slot when the next step is an enquiry. If a call is the aim, use “Request a call” only when that request can be honoured and explain confirmation by email.

## Build a credible case

- **State fit early:** name the reader's situation, the work and one practical benefit. For example, “Bring work orders and stock into one place so the dispatcher can see which parts a job needs.” This is a proposed use, not a measured result.
- **Answer the objection that could stop the reader:** for a replacement concern, explain that existing systems can be assessed first; for AI risk, show the draft/approval distinction; for price, describe scoping before a quote. Do not promise a specific cost, start date, staffing arrangement or support level.
- **Put proof next to the claim:** cite the exact [project](../../src/data/case-studies.ts) task. In AR Workflow, distinguish scheduled reminders from reviewed AI replies. A related project is not proof of every service. Confirm reuse rights and whether a [review](../../src/data/testimonials.ts) is a direct quote, attributed summary or unavailable. Never rewrite a summary into first-person praise.
- **Place actions at decisions:** give ready visitors a visible primary action near the introduction, then an opportunity after meaningful proof or at the end. A short page rarely needs all three. Keep one dominant action per decision. Use descriptive labels instead of “Learn more”, “Submit” or “Click here”.
- **Campaign pages:** align the headline with the referring offer, explain who should and should not enquire, answer one major objection, show evidence and repeat the same primary action. No fake deadlines, countdowns, hidden requirements or coercive defaults.

## Form contract and microcopy

Check [contact](../../src/routes/contact.tsx), [ContactForm](../../src/components/sections/ContactForm.tsx) and [server validation](../../src/lib/submit-contact.ts) together. Example messages below are proposals, not shipped changes.

1. **Before entry:** “Tell us what you want to build or improve. A short description is enough.” Ask for a goal, existing system and known constraint. Do not solicit passwords, private records or confidential files.
2. **Interests:** at least one selection is required. “Choose the closest area, or select ‘Not sure yet’.” Keep the escape option visible; explain disabled send states at the point of choice.
3. **Identity:** first name, last name and email are required. Company and website are optional. Label fields persistently; do not rely on placeholders. Do not add phone or unnecessary qualification fields without a reason.
4. **Budget:** optional for the visitor, default “Not sure yet”. These choices are not project prices, minimum spend or evidence of target markets.
5. **Message:** server accepts 10–4,000 trimmed characters. Explain the constraint before a failed attempt. “Describe what happens now and what you want to change.” Avoid implying a full specification is required.
6. **Privacy:** accurately explain the use of the details to respond to the enquiry. Obtain an approved policy and working URL before linking it; `#` is not disclosure. Do not invent retention, confidentiality or marketing consent terms.
7. **States:** “Sending…” while pending. On failure, preserve entries, identify the field or delivery problem, announce it and give a recovery action or email. On confirmed success, acknowledge the message and expected email response. Do not imply delivery or success before the server confirms it.

The current site states a reply **within one business day**, not completion, quotation or project start. A call or written options may follow. Confirm operational commitments before changing or expanding them; [FAQs](../../src/data/faqs.ts) describe a typical process, not an unconditional SLA.

## Review conversion without guessing

Test on a narrow screen, by keyboard and with assistive technology: visible focus, labels and group instructions, selected states, error association, retry and success announcements. Check that the CTA reaches the stated place and direct email is usable. Use an approved test environment for submissions. Do not send test enquiries to a live inbox.

When authorised evidence exists, compare enquiry quality, completed sends and observed friction by landing page. Record the date range, denominator, traffic mix and limitations. Do not send personal details or message content to analytics. Treat a change as a hypothesis until reviewed; report major messaging changes and any [owner approvals](CONTENT_STRATEGY.md).
