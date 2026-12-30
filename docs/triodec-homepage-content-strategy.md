# Triodec homepage content strategy and copy: compact direction

**Status:** Draft 2, for human approval. Not published. Replaces the 12-section draft of 22 December 2026.  
**Scope:** Content strategy and homepage copy only. This document changes no component, style, metadata, or live page, and it does not build an AI tool.  
**Sources:** The live site at [triodec-site.vercel.app](https://triodec-site.vercel.app/), the project working tree, public Clutch reviews, and public pages from other firms, all read on 22 and 23 December 2026.  
**Naming decision:** Public copy uses **AI**.

## How to read the labels

| Label | Meaning |
| --- | --- |
| **Verified** | Visible on the live site, in the project's case-study data, or in a public Clutch review. |
| **Proposed** | Recommended homepage language, ready to use after approval. |
| **Future** | Needs something Triodec has not built. Nothing labelled Future may be described to a visitor as available. |
| **Confirm** | A promise or fact someone at Triodec must confirm before it is published. |

## What changed from draft 1

- The page goes from 12 sections to 7, and from close to 4,000 words of copy to about 1,300, counted the same way in both drafts (copy plus its labels).
- FAQ, Problems, Technology, Industries, and the separate Trust section leave the homepage. Part 1 shows where each one's content goes.
- The six-topic AI services list is replaced by one AI experience that has nothing to do with client projects.
- The H1 changes. The SEO title and meta description stay.
- The longer copy from draft 1 still exists in `src/data/homepage.ts` in the working tree. It is useful source material for service pages and should not be deleted on the strength of this document.

---

# Part 1: Revised audit

## Where the homepage stands today

- **Verified.** The live homepage is still the older version. Its title reads "Software, cloud, and super intelligent for teams that already have a business."
- **Verified.** The working tree holds an uncommitted 12-section homepage built from draft 1: Hero, Services, Problems, AI, Technology, Why Triodec, Industries, Projects, Process, Trust, FAQ, and a final CTA.

Draft 1 fixed the right problems. It welcomed people with an idea, restored "AI" as the public term, and removed invented figures. It then tried to answer every question on one page, and the result reads like a brochure.

## What still holds

- The plain voice, short sentences, and absence of superlatives.
- Real projects described by what they do, with no invented results.
- Public Clutch reviews, quoted in their original words.
- No timeline or price before the approach is clear.
- An opening that welcomes a new idea as well as a running business.
- AI as a visible capability, in proportion to the rest of the offer.

## What the 12-section page gets wrong

**It repeats itself.** Verified in the working tree:

- AR Workflow, or its invoice example, appears in five sections: Services, AI, Why Triodec, Industries, and Projects.
- Support after launch is described four times: Services, Why Triodec, Process, and FAQ.
- The founding year appears three times: the hero eyebrow, the Trust heading, and the Trust facts.
- Services, Problems, AI, and Technology describe the same offer as four different lists.

**It explains where it should point.** Eight problem paragraphs, seven technology categories, and twelve FAQ answers are reference material. A first-time visitor scans, and a reader who wants detail is better served by a service page.

**Its AI section is a catalogue.** Six cards name chatbots, agents, automation, and integrations. The `/ai` page already does that job, and every other software company's homepage does it too.

## Section by section

| Draft 1 section | Decision | Where the content goes |
| --- | --- | --- |
| Hero | Keep, shorten | New H1. The capability line under the CTAs is removed, because Services follows directly. |
| Services, six cards | Consolidate | Four groups, one or two sentences each, with links to service pages. |
| Problems, eight items | Remove | The situations are folded into the service sentences. The long form suits service pages. |
| AI, six topics | Replace | One AI experience. The services list stays on `/ai`. |
| Technology, seven categories | Remove | One evidence line in Why Triodec. Detail stays in case studies and service pages. |
| Why Triodec, six points | Keep, cut to four | Each point is paired with public evidence, which also replaces the Trust section. |
| Industries | Remove | `/industries`, the navigation, and the footer already cover it. |
| Projects, four long entries | Keep, cut to three | Three lines each: needed, built, enables. |
| Process, seven steps | Keep, cut to four | What happens after a visitor writes in. |
| Trust and reviews | Merge | Quotes move into Why Triodec as evidence. |
| FAQ, twelve questions | Remove | Part 7 shows where each answer now lives. |
| Final CTA | Keep, shorten | One headline, two sentences. |

## The test for every section

The homepage has to answer three questions quickly:

1. What is Triodec?
2. How can Triodec help me?
3. What makes Triodec worth exploring?

A section stays only if it says something no other section says. Anything that repeats a benefit, or exists because other software companies have it, goes.

---

# Part 2: Brand positioning

## Positioning statement

**Proposed.** Triodec is a software engineering company. We help people turn an idea, a product requirement, or an operational problem into working software, and we keep improving it after launch.

## Short description

**Proposed.** Triodec designs, builds, and improves custom software, web and mobile apps, and practical AI, along with the cloud and integrations behind them.

## Value proposition

**Proposed.** You do not need a brief to start. Describe what you want to build, improve, or automate, and we help you work out what is worth doing before we build it.

## The thread through the page

One idea now connects the sections: **a rough description is enough to start.** It appears in the hero, becomes tangible in the AI section, is the first step of How we work, and closes the page. It rests on an existing practice. The live contact page already says "A short note is enough," and the footer promises "a short note back" with options, tradeoffs, and a first step.

## Differentiators the public record supports

1. **The first thing you get is a written note.** Options, tradeoffs, and what we would do first. (Confirm as standard practice.)
2. **New products and live systems.** Face to Face was designed and built from the start. My Business Portal, Occasion, and AR Workflow are products already in use that Triodec improved.
3. **A willingness to say "don't build it."** The contact page promises "an honest take on whether we should do it," and the AI consulting page says "We tell you when off-the-shelf wins." (Confirm.)
4. **AI with a person on the risky step.** In AR Workflow, AI drafts the reply to a customer and the team approves it before it sends.
5. **Communication that clients bring up themselves.** Several Clutch reviews mention updates and responsiveness.

## What Triodec is not positioned as

A website-only agency, an AI company, an outsourcing vendor, an enterprise-only provider, a startup-only studio, or a company that serves one country.

## Audiences

Founders with an idea, owners without a technical team, small and medium-sized businesses, product managers, developers, CTOs, and teams inside larger companies. The copy never asks a visitor to be one of these. It asks what they are trying to do.

## Global and inclusive wording

The Ahmedabad address, phone number, and hours stay in the footer and on the contact page as company facts. Homepage copy does not use "worldwide," "global," or a country as a selling line, and it does not assume a business size.

## Voice

Professional, direct, and approachable. Say the business situation first and the technical work second. Keep a technical term when a technical reader needs it, and let the sentence beside it explain the term.

Conversations stay in ordinary spoken sentences. Do not use a colon (`:`) or a dash (`-`, `–`, or `—`) in a reply, a first note, or any line meant to be read as talk. Those marks make the sentence look drafted rather than said, so the reply will not look organic. Use a new sentence, a comma, or a full stop instead.

---

# Part 3: Revised homepage architecture

Seven sections, in this order.

| # | Section | The one thing only this section does | Visitor question |
| --- | --- | --- | --- |
| 1 | Hero | Names what Triodec is and who can start. | What is Triodec? |
| 2 | What we do | Groups the offer into four kinds of work. | How can it help me? |
| 3 | AI experience: First Note | Shows how Triodec thinks about a rough problem. | What makes it interesting? |
| 4 | Selected work | Shows three real products. | Has it done this before? |
| 5 | Why Triodec | Pairs each claim with something public. | Can I trust it? |
| 6 | How we work | Shows what happens after a message is sent. | What happens if I write? |
| 7 | Final CTA | Invites the message. | How do I start? |

```mermaid
flowchart LR
  hero[Hero] --> services[WhatWeDo]
  services --> firstNote[FirstNote]
  firstNote --> work[SelectedWork]
  work --> why[WhyTriodec]
  why --> process[HowWeWork]
  process --> cta[FinalCTA]
```

**Why this order.** The first three sections answer the three core questions in sequence. The next three supply proof, trust, and the practical next step. The AI section sits third so a visitor meets the full offer before meeting AI.

**Why no separate Trust section.** A block of company facts adds little. A claim followed by a client's own words does more, so the reviews move into Why Triodec.

**What links out.** Service detail goes to `/solutions` and `/ai`. Sector pages go to `/industries`. Operational questions go to `/contact`. Technology detail goes to the case studies.

---

# Part 4: Hero

## Five directions

**Direction 1: The offer, stated plainly.** This was draft 1's choice, and it is the H1 in the working tree.

> Custom software for the product you need and the systems you already run.
>
> Triodec designs and builds applications, websites, mobile apps, and practical AI.

**Direction 2: Three verbs.**

> Custom software for what you need to build, improve, or automate.
>
> Start with an idea, a product already in use, or a problem you can only describe in a sentence.

**Direction 3: The starting point.**

> Bring an idea, a product, or a problem. We build the software.
>
> A software engineering company for new products, live systems, and practical AI.

**Direction 4: One sentence.**

> Tell us in a sentence. We'll help you work out the software.
>
> Triodec turns a rough description into a plan, and the plan into a working product.

**Direction 5: The outcome.**

> From a rough idea to software people use every day.
>
> Custom applications, web and mobile products, and AI that takes on real work.

## Evaluation

| Direction | Says what Triodec is | Welcomes every starting point | Carries a search phrase | Distinctive |
| --- | --- | --- | --- | --- |
| 1. The offer | Yes | New and existing. Automation is not named. | Yes | Moderate. Thirteen words. |
| 2. Three verbs | Yes | Yes. Build, improve, and automate cover idea, live system, and AI. | Yes | Good. The verbs return in Services. |
| 3. The starting point | Mostly | Yes | No | Warm, with the company description left to the second line. |
| 4. One sentence | Not in the first second | Yes | No | High, and it spends the idea the AI section needs. |
| 5. The outcome | Partly | Leans toward new products | Weak | Pleasant and common. |

## Recommendation: Direction 2

It names the work with a phrase people search for, and it is two words shorter than the current H1. Each verb is a door for a different visitor: "build" for an idea or a new product, "improve" for a system already running, "automate" for AI and repetitive work. The same three verbs head the service groups, so the hero sets up the section that follows it.

Direction 4 is the most distinctive line here. It belongs in the AI section and the closing CTA, where it can be explained. In the hero it would delay the answer to "what is Triodec?" and drop the search phrase.

Direction 1 remains a sound fallback if the team prefers not to change an H1 that is already built.

---

# Part 5: The AI section

## What the research showed

**Instant project estimators are already common.** Several agencies offer "describe your idea, get a plan" tools, including [Nexcode](https://nexcodeit.com/project-brief-generator/), [Code Particle](https://codeparticle.com/project-scoper), [SketchXFlow](https://sketchxflow.com/ai-project-scoping), and [Let's Build My App](https://letsbuildmyapp.com/scope). They return a feature list, a technology stack, a timeline, and usually a price. A thought-to-plan experience that does the same would be neither original nor consistent with Triodec's own rule.

**Triodec already refuses to guess.** Verified: the site chat's instructions forbid a price, a timeline, or a team size, and the contact FAQ declines to commit to a timeline before the approach is discussed. An honest Triodec tool has to keep that rule, and keeping it is what sets the tool apart.

**Jargon translators and decision challengers exist as standalone products.** Examples are the [CIOPages Jargon Translator](https://www.ciopages.com/apps/jargon-translator) and the [Trade-off Analyzer](https://tradeoffanalyzer.com/). Those ideas are better as ingredients than as the whole concept.

**A blank text box stops most people.** Nielsen Norman Group calls this the [articulation barrier](https://www.nngroup.com/articles/ai-articulation-barrier/) and recommends [prompt suggestions](https://www.nngroup.com/articles/prompt-suggestions/) to get past it. The experience should ask for one sentence and offer ready-made sentences.

**Questions combined with guidance work better than either alone.** In a lab study with 80 participants, [assistants that asked questions and also gave guidance](https://arxiv.org/html/2312.06024v3) produced more reflective reasoning than assistants that only advised or only asked. The output should offer options and ask questions.

**The site has a chat, and it does something different.** Verified in the working tree: the chat answers service questions and, when a visitor describes a project, replies with one line ("We can do something like…") and the enquiry link. It does not produce the note proposed below.

## Five concepts

### Concept 1: First Note

1. **Main idea.** A visitor types one rough sentence. AI returns a short note: the problem restated, three ways to approach it, the questions that decide between them, and one step for this week.
2. **Value.** A vague thought becomes something a person can act on or discuss. One of the three options never involves new software.
3. **Who it helps.** Owners, founders, product managers, and technical leads. Anyone who has a problem and no brief.
4. **Why it differs.** It sells nothing and lists no services. It also refuses the price, timeline, and technology list that other tools lead with.
5. **Brand fit.** It is an AI draft of the note Triodec already promises after a first call.
6. **Future potential.** A standalone page, a note that can be shared or attached to an enquiry, and a tool the team could use to prepare for a first call.
7. **Origin.** A development of "From Thought to Possibility."

### Concept 2: Both Ways

1. **Main idea.** Paste a sentence you do not understand from a proposal, a developer update, or a vendor quote, and read it in plain words. It also works in reverse, turning a business request into a precise requirement.
2. **Value.** People on both sides of a project understand each other sooner.
3. **Who it helps.** Owners reading technical documents, and developers reading business requests.
4. **Why it differs.** It is about communication between people and mentions no service.
5. **Brand fit.** Clutch reviewers praise Triodec's communication.
6. **Future potential.** A browser tool or a feature inside project notes.
7. **Weakness.** General AI assistants and existing translators already do this. It needs text to paste, it risks misreading another company's proposal, and it does not lead toward a conversation about a project.

### Concept 3: Workday Map

1. **Main idea.** A visitor describes an ordinary working day in a few steps. Each step comes back marked: keep with a person, software can carry it, AI can help with a person checking, or leave alone.
2. **Value.** It shows where technology would help and where it would not.
3. **Who it helps.** Owners and operations managers of a running business.
4. **Why it differs.** The "leave alone" label is unusual on a software company's site.
5. **Brand fit.** Triodec's first call starts from how the work happens today.
6. **Future potential.** A workshop tool and a printable map.
7. **Weakness.** It asks for the most typing of the five, and it gives little to a founder who has an idea and no workday yet.

### Concept 4: The Other Side

1. **Main idea.** A visitor states a decision they are leaning toward, such as "we should build our own app." The experience gives the strongest case against it, what would have to be true for it to work, and the cheapest way to find out.
2. **Value.** A second opinion before money is committed.
3. **Who it helps.** CTOs and founders who have already formed a plan.
4. **Why it differs.** A software vendor arguing against building is memorable.
5. **Brand fit.** The contact page promises an honest take on whether Triodec should do the work.
6. **Future potential.** A decision record a team can keep.
7. **Weakness.** It needs a decision to exist already, which excludes most first-time visitors. Adversarial advice without context can also be wrong in a way that costs trust.

### Concept 5: Questions First

1. **Main idea.** The visitor describes an idea, and the AI gives no answer. It returns the five questions an experienced engineer would ask, each with the reason it matters.
2. **Value.** The visitor finds out what they have not yet thought about.
3. **Who it helps.** Everyone, and idea-stage founders most of all.
4. **Why it differs.** An AI that asks instead of answering is honest about what a sentence can support.
5. **Brand fit.** Understanding comes before building in Triodec's process.
6. **Future potential.** A preparation sheet for a first call.
7. **Weakness.** It can feel like homework. The visitor leaves with questions and no sense of what is possible.

## Comparison

| Criterion | First Note | Both Ways | Workday Map | The Other Side | Questions First |
| --- | --- | --- | --- | --- | --- |
| Works for an idea and for a running business | Strong | Strong | Weak | Fair | Strong |
| Works for technical and non-technical visitors | Strong | Strong | Fair | Fair | Strong |
| Effort to start | One sentence | Needs text to paste | A described day | One sentence | One sentence |
| Risk of a misleading answer | Moderate, reduced by the rules below | Higher | Moderate | Higher | Low |
| Different from what already exists | Fair as a category, strong in what it refuses | Weak | Fair | Fair | Strong |
| Tied to how Triodec works | Strong | Fair | Strong | Strong | Strong |
| Has a role before anything is built | Strong | Weak | Fair | Fair | Fair |
| Leads to a conversation | Strong | Weak | Strong | Fair | Fair |

## Recommendation: First Note, with two borrowed parts

First Note is the strongest, and it agrees with the stated preference for "From Thought to Possibility." It takes the least effort, it serves the widest range of visitors, and it is the only concept with a role on the page before any tool exists.

It is stronger with two parts borrowed from the others:

- **From Questions First:** the note includes the questions worth answering first, so it guides and asks in the same response.
- **From The Other Side:** one of the three options never involves new software.

Both Ways becomes a later addition: a control that re-reads the same note in technical terms.

**Why it earns homepage space.**

- Every other section tells the visitor something about Triodec. This one shows how Triodec thinks, using the visitor's own problem or one close to it.
- It answers the third core question, which services, projects, and reviews cannot answer on their own.
- It is honest in a category full of instant estimates, and that honesty is the part people will remember.
- It gives the rest of the page its thread: a rough description is enough to start.

**What it must not become.** A lead-capture form, a chatbot, an estimator, or a second services list.

## Rules the experience must follow

These rules apply to the illustration now and to any future build.

1. It never states a price, a timeline, a team size, or a named technology.
2. One of the three options never involves new software.
3. It restates the problem first. If the sentence is too unclear to restate, it asks one question and does not guess.
4. The note is shown without asking for an email address.
5. It is labelled as drafted by AI and as a starting point.
6. It does not mention client projects or claim Triodec has done similar work.
7. The note fits on one screen, at about 150 words.
8. It says plainly what happens to the text a visitor types.
9. The note and any reply use ordinary spoken sentences. Do not use a colon (`:`) or a dash (`-`, `–`, or `—`). Those marks make the reply look drafted rather than said, so it will not look organic. Use a new sentence, a comma, or a full stop instead.

## The concept's role before anything is built

- **It threads the page.** The hero, How we work, and the final CTA all rest on "a sentence is enough."
- **It shows the first step.** The example note is the kind of note a person at Triodec writes after a first call.
- **It is a brief for a later build.** The section copy, the rules above, and the example sentences are enough to start that work when it is scheduled.

The section's complete copy is in Part 6, section 3.

---

# Part 6: Complete homepage copy

All copy in this part is **Proposed**, except where a line is marked otherwise.

## Section 1: Hero

**Eyebrow:** Triodec · Software engineering company

**H1:** Custom software for what you need to build, improve, or automate.

**Supporting text:**  
Triodec designs and builds web and mobile applications, practical AI, and the cloud and integrations behind them. Start with an idea, a product already in use, or a problem you can only describe in a sentence.

**Primary CTA:** Start a conversation → `/contact`  
**Secondary CTA:** See selected work → `/case-studies`

## Section 2: What we do

**Eyebrow:** What we do

**H2:** What we can take on.

**Supporting text:**  
Most projects touch more than one of these. Start with whichever is closest.

### H3: Build: custom software, web and mobile apps

A customer portal, an internal tool, a booking or billing system, an app for iOS and Android. We design it, build it, and release it, whether it starts from a sketch or a full specification.

Links: Web development → `/solutions/web-development` · Mobile development → `/solutions/mobile-development`

### H3: Improve: existing systems, integrations, cloud, and DevOps

Add features to a live product, fix what keeps breaking, and connect the tools that sit apart, such as accounts, payments, CRM, and identity. We also make hosting and releases dependable.

Links: Cloud services → `/solutions/cloud-services` · All solutions → `/solutions`

### H3: Automate: AI and intelligent automation

Hand a defined piece of work to software: answering from your own documents, drafting a reply, moving a case from one tool to the next. A person stays on the decisions that need judgement.

Link: AI services → `/ai`

### H3: Plan: technology consulting and ongoing support

Get a clear recommendation before you commit: what to build, what to buy, and what to leave alone. Once a product is live, agree who looks after it and how.

Links: IT consulting → `/solutions/it-consulting-advisory` · Managed services → `/solutions/managed-services`

*Editor note, not for the page:* Publish the Managed services link only if that offer is confirmed.

## Section 3: AI experience, First Note

This section has two states. **State A** can be published before any tool exists. **State B** is **Future** and replaces State A only when the tool is live.

### State A: publishable now

**Section heading:** Thinking out loud

**H2:** Start with one rough sentence.

**Supporting text:**  
Most projects don't begin as a brief. They begin as something said at the end of a long week: "we keep losing orders," or "there should be an app for this." We are turning our first step into a small AI tool: a sentence goes in, and a first note you can act on comes out.

**What the note gives you:**

- **Your problem, said back plainly.** If it has been misunderstood, you see that straight away.
- **Three ways to approach it.** One of them never involves new software.
- **What to find out first.** The few questions that decide which way is right.
- **One step for this week.** Something you can do before you talk to anyone.

**One line under the list:**  
No price, no timeline, no list of technologies. Those depend on details a sentence cannot carry.

**Example card label:**  
Example. Written by our team to show what a first note looks like.

**Example card content:**

> **The sentence**  
> "We keep losing orders between email and the spreadsheet."
>
> **What we heard**  
> Orders arrive by email and are copied into a spreadsheet by hand. Some are missed or entered late, and nobody notices until a customer asks.
>
> **Three ways to approach it**  
> 1. **Change the routine, not the software.** Send every order to one shared inbox and check it against the sheet at a fixed time each day. It costs nothing, and it depends on one person never being away.  
> 2. **Use what you already have.** Replace the email with an order form that fills the sheet directly. It is quick to set up, and customers have to change how they order.  
> 3. **Build a small order system.** Orders, stock, and status on one record the office and the customer can both see. It fits your process, and it is worth the work only if lost orders cost enough.
>
> **Worth knowing first**  
> How many orders arrive in a week, and how many go wrong? Do customers need to see the status, or only your team?
>
> **One step for this week**  
> Count the missed orders for five working days. That number tells you which of the three is worth it.

**Status line:**  
The AI version is not on this page yet. Until it is, send us your sentence. A person reads it and replies within one business day.

**Primary CTA:** Send us your sentence → `/contact`  
**Secondary link:** See how we use AI in client work → `/ai`

*Editor note, not for the page:* Publish "We are turning our first step into a small AI tool" and the status line only once Triodec has committed to building it. Set a date to review both, so they do not stay on the page for a tool that never arrives.

### State B: when the tool exists (Future)

The section heading, H2, value list, and "no price" line stay the same. The following replace the rest.

**Supporting text:**  
Most projects don't begin as a brief. They begin as something said at the end of a long week. Type yours, and AI drafts a first note you can act on.

**Input label:** What are you trying to sort out?  
**Placeholder:** One or two sentences is enough.

**Starter sentences, under the label "Or start from one of these":**

- We keep losing orders between email and the spreadsheet.
- I have an idea for an app, and I don't know where to start.
- Our system works, but every change takes weeks.
- Everyone says we should use AI. I'm not sure what for.

**Notice beside the input:**  
Your sentence is sent to an AI model to draft the note. Leave out names, passwords, and confidential figures.

**Button:** Draft the first note  
**While waiting:** Drafting your note…  
**Result label:** First note · drafted by AI from your sentence  
**Line under the result:** This draft has not seen your business. Treat it as a starting point, and correct anything it got wrong.

**Actions under the result:** Send this to Triodec · Try another sentence

**If the sentence is unclear:** One more detail would help: [a single question].  
**If the sentence is outside the tool's purpose:** This tool works on questions about software, data, and how work gets done. For anything else, write to us.  
**If the note cannot be drafted:** The note could not be drafted just now. You can send your sentence to us directly.

*Editor note, not for the page:* The notice beside the input must be extended with a true statement about storage once the build decides what is kept. The existing site chat emails transcripts to the team, so the same question applies there.

### The same note for other visitors

These condensed examples show the range. They are source material for State B and for testing, and they do not all belong on the page.

| Visitor's sentence | No new software | A small step | A larger build | First question |
| --- | --- | --- | --- | --- |
| "We keep losing orders between email and the spreadsheet." | One shared inbox, checked against the sheet daily | An order form that fills the sheet | A small order system with status for customers | How many orders go wrong in a week? |
| "I have an idea for an app for local tutors, and I don't know where to start." | Run it by hand for ten tutors with a form and a group chat | A booking page with payment, and no app yet | A mobile app once people are paying | Who pays: the tutor or the parent? |
| "Our system works, but every change takes weeks." | Measure where the weeks go: review, testing, release, or the code | Automate the release and add tests around the parts that change most | Rework the one module that blocks most changes | Which three changes took longest last quarter, and why? |

### Where this could go later (Future)

- A page of its own, so the note can be bookmarked and shared.
- "Send this to Triodec," which attaches the note to an enquiry so the first call starts further along.
- A "technical reading" control that shows the same note in engineering terms. This is the Both Ways concept, added as a feature.

## Section 4: Selected work

**Eyebrow:** Selected work

**H2:** Three public projects, three kinds of work.

### H3: Face to Face

**A new product, designed and built from the start.**

- **Needed:** Conference registration covering sessions, speakers, add-ons, and payment, for more than one organization on the same system.
- **Built:** Triodec designed and built the platform, from the interface through to deployment.
- **Enables:** Each organization plans its program in its own admin panel. Attendees book and pay in one flow.

Link: Read the Face to Face case study → `/case-studies/f2f`

### H3: Business Matrix Solutions

**A live product, extended.**

- **Needed:** Contractors kept the job, the schedule, the parts list, and the invoice in separate places.
- **Built:** We built and improved My Business Portal, so jobs, crew, calendar, stock, estimates, and invoices share one record.
- **Enables:** The office and the person on site work from the same job, on a desktop, a tablet, or a phone.

Link: Read the Business Matrix Solutions case study → `/case-studies/bms-portal`

### H3: AR Workflow

**AI inside a billing workflow.**

- **Needed:** Follow-up on unpaid invoices slipped whenever the office was busy.
- **Built:** We brought the product onto a single Rails platform, so follow-up, payment, and QuickBooks sync run in one codebase.
- **Enables:** AI sends the routine reminders, a person approves each reply to a customer, and payments sync back to QuickBooks.

Link: Read the AR Workflow case study → `/case-studies/ar-workflow`

**Closing line:**  
More public work: Occasion for class and event booking, GMS for regional electronics stores tied to an ERP, Dacche for access requests from Azure AD to SAP, and AAIS for reporting a suspicious email from Gmail or Outlook.

**CTA:** All case studies → `/case-studies`

*Editor note, not for the page:* Draft 1 featured four projects. Occasion moves to the closing line because it shows the same kind of work as Business Matrix Solutions. Role agents and LinkedIn prospects stay off the homepage while they are labelled ongoing.

## Section 5: Why Triodec

**Eyebrow:** Why Triodec

**H2:** Reasons you can check.

**Supporting text:**  
We would rather point to something public than describe ourselves.

### H3: You hear from us.

> "…they were in constant communication with the client."  
> Director, Dacche, on Clutch

### H3: We work on what you already have.

> "Triodec Solutions has successfully addressed a significant number of bugs in the project's codebase."  
> Fabian, CTO, Business Services Company, on Clutch

### H3: We stay past the first release.

> "Triodec Solutions has delivered dozens of new features and fixed over 100 bugs."  
> CEO, E-Commerce Company, on Clutch

### H3: The technology follows the problem.

Our public projects include Rails and Django applications, connections to QuickBooks, Azure AD, SAP, and Square or Stripe, and add-ins for Gmail and Outlook. We choose the tools for the product and for the team that will live with it.

**Line under the four points:**  
Triodec started in 2022. Our client reviews are public on Clutch.

**CTA:** Read the reviews on Clutch → `https://clutch.co/profile/triodec-solutions`  
**Secondary link:** About Triodec → `/about`

*Editor note, not for the page:* The three quotes are excerpts from longer Clutch reviews. Keep the wording exact and keep the ellipsis where a sentence is cut.

## Section 6: How we work

**Eyebrow:** How we work

**H2:** What happens after you write to us.

1. **You write.** A sentence or a full brief. We reply within one business day.
2. **We talk.** Usually a 30-minute call about how things work today and what is in the way.
3. **You get a short note.** A couple of options, the tradeoffs, and what we would do first. It is yours to keep either way.
4. **We build in stages.** You review working software as it takes shape, and we test it before each release. After launch, the product can move to your team, stay with us, or both.

**Line under the steps:**  
We share a timeline once the approach is clear, not before.

## Section 7: Final CTA

**Eyebrow:** Start a conversation

**H2:** One sentence is enough to start.

**Supporting text:**  
Tell us what you want to build, improve, or automate. If you are still working out what you need, say that. We reply within one business day.

**Primary CTA:** Start a conversation → `/contact`  
**Secondary line:** Or write to `solutions@triodec.com`

---

# Part 7: SEO and search visibility

No ranking or placement is promised. The aim is a page that states its subject clearly and gives a search system enough plain facts to summarize.

## Title and descriptions

- **SEO title, unchanged:** Triodec | Custom software, web and mobile apps, and AI
- **Meta description, unchanged:** Triodec designs and builds custom software, web and mobile apps, and practical AI. We also work on cloud, integrations, and existing business systems.
- **OG title:** Same as the SEO title.
- **OG description, unchanged:** Software engineering for a new product, a live system, or a process that needs to work better.

The title, description, and new H1 agree with each other. The live site's default title still says "super intelligent" and still needs replacing.

## Heading hierarchy

- **H1:** Custom software for what you need to build, improve, or automate.
- **H2:** What we can take on.
  - **H3:** Build: custom software, web and mobile apps
  - **H3:** Improve: existing systems, integrations, cloud, and DevOps
  - **H3:** Automate: AI and intelligent automation
  - **H3:** Plan: technology consulting and ongoing support
- **H2:** Start with one rough sentence.
- **H2:** Three public projects, three kinds of work.
  - **H3:** Face to Face
  - **H3:** Business Matrix Solutions
  - **H3:** AR Workflow
- **H2:** Reasons you can check.
  - **H3:** You hear from us.
  - **H3:** We work on what you already have.
  - **H3:** We stay past the first release.
  - **H3:** The technology follows the problem.
- **H2:** What happens after you write to us.
- **H2:** One sentence is enough to start.

There is one H1. The four service H3s carry the service terms, so the shorter H2s do not have to.

## Keywords

- **Primary:** custom software development.
- **On the page, in natural use:** web and mobile apps, AI and intelligent automation, cloud and DevOps, integrations, existing systems, technology consulting, ongoing support.
- **Left to deeper pages:** individual technologies, industries, AI service types, pricing models.

## Where the FAQ answers now live

The homepage FAQ is removed, and no FAQ is kept only for search.

| Former question | Answered by |
| --- | --- |
| What does Triodec do? | Hero and What we do |
| What types of software can you develop? | The Build group and Selected work |
| Can I approach Triodec with only an idea? | Hero, First Note, and the final CTA |
| Do you work with startups and established businesses? | Hero and Selected work |
| Can you work with our existing software? | The Improve group and Why Triodec |
| Do you provide AI development? | The Automate group, linking to `/ai` |
| Can you integrate different business applications? | The Improve group and Why Triodec |
| How does a project start? | How we work |
| Can we get technical advice before committing? | The Plan group |
| Can you support the software after launch? | The Plan group and How we work |
| How do you charge? | The FAQ on `/contact` |
| How can I start? | The final CTA |

**For the later implementation pass:** the homepage's `FAQPage` structured data must be removed together with the visible FAQ. Structured data has to match what a visitor can see. The FAQ and its structured data stay on `/contact` and `/ai`.

## Deeper content belongs on these pages

- `/solutions/web-development` and `/solutions/mobile-development` for build detail.
- `/solutions/cloud-services` for cloud and DevOps.
- `/solutions/it-consulting-advisory` and `/solutions/managed-services` for advice and support.
- `/ai` and its service pages for chatbots, agents, integrations, and automation.
- `/case-studies/...` for technology and project detail.
- `/industries/...` for sector language.

The eight problem descriptions from draft 1 would each make a good opening for one of these pages.

## Links and alt text

- Every link names its destination: "AI services," "Read the Face to Face case study," "Read the reviews on Clutch."
- Image alt text stays as recommended in draft 1: describe the picture, and add no keywords.

## The AI section and search

- The example note is ordinary visible text. In State A it is indexable as written.
- In State B, the section should still show the example before a visitor types, so the page never depends on an interaction to have content.
- The section is not a place for keyword copy. Its job is to be read and remembered.

## Technical items still open from draft 1

- Whether `triodec.com` serves this deployment. Canonicals, the sitemap, and `llms.txt` point there.
- Footer links for Privacy, Terms, and Security, which point at `#`.
- The Glassdoor footer link, which points at the Glassdoor home page.
- Cloud naming: the contact FAQ names Google Cloud, and the cloud service page names AWS and Azure.
- The `keywords` meta on inner pages.

---

# Part 8: Verification checklist

## Verified facts used in this copy

| Fact | Source |
| --- | --- |
| Founded in 2022 | Site data |
| `solutions@triodec.com`, and a reply within one business day | Site data and contact page |
| Face to Face was designed and built by Triodec, from the interface through to deployment, for more than one organization | Case-study data |
| My Business Portal keeps jobs, crew, calendar, stock, estimates, and invoices on one record, on a desktop, tablet, or phone | Case-study data |
| AR Workflow was consolidated onto a single Rails platform. AI sends routine reminders, the team approves replies, and payments sync to QuickBooks | Case-study data |
| Occasion takes payment through Square or Stripe. GMS is a Rails platform tied to an ERP. AAIS is a Django application with Gmail and Outlook add-ins. Dacche connects Azure AD and SAP | Case-study data |
| The three Clutch excerpts in Why Triodec | Testimonial data, taken from Clutch |
| The footer promises a reply, a 30-minute call, and "a short note back" with options, tradeoffs, and a first step | Working tree footer |
| The site chat declines to give a price, a timeline, or a team size | Working tree chat instructions |

## Proposed, awaiting approval

- The new H1 and hero copy.
- Seven sections in the order given in Part 3.
- Four service groups named Build, Improve, Automate, and Plan.
- First Note as the AI concept, with State A copy for now.
- Three featured projects, with Occasion moved to the closing line.
- Reviews placed inside Why Triodec, and no separate Trust section.
- Four steps in How we work.
- Removal of the homepage FAQ.

## Future: needs implementation, and must not be described as available

- The interactive First Note tool, including the input, the starter sentences, and the AI-drafted note.
- "Send this to Triodec," which attaches a note to an enquiry.
- The technical-reading control.
- A standalone First Note page.

Decisions the build will need, recorded here so they are not forgotten:

- A commitment to build, which the supporting text and status line in State A depend on.
- What is stored from a visitor's sentence, and for how long.
- Limits against misuse, and what the tool declines to answer.
- A fixed set of test sentences, checked against the rules in Part 5 before release.
- Who at Triodec owns the quality of the notes after launch.

## Confirm before publishing

**Process promises**

- A reply within one business day.
- "Usually a 30-minute call."
- The short note: a couple of options, the tradeoffs, and a first step.
- "It is yours to keep either way."
- "We test it before each release."
- After launch, the product can move in-house, stay with Triodec, or both.

**Projects**

- Public use of each product name: Face to Face, Business Matrix Solutions, My Business Portal, AR Workflow, Occasion, GMS, Dacche, AAIS.
- That each featured product is still in use. The case studies say "In production."
- Triodec's part in AR Workflow. The copy credits Triodec with the platform consolidation and describes the AI follow-up as what the product does. Adjust it if Triodec also built the AI features.

**Services**

- Managed services as a current offer.
- That "all solutions" is the right destination for integration work, which has no page of its own.

**Reviews**

- Each Clutch excerpt against the live Clutch profile on the day of publication.
- "Dozens of new features and over 100 bugs" appears only as a client's quote. It is not to be restated as a company statistic.

## Inconsistencies this draft creates or exposes

- **Contact page fit list.** It names "an AI idea with no data, no users, and no question to answer" as a poor fit. That can stand, but it should read as a comment on AI projects and not as a barrier to early ideas.
- **Contact form.** It asks for a budget band. "One sentence is enough" is honest only if a visitor can send a message without knowing a budget.
- **Site chat.** Its instructions describe the company well. Its one-line approach reply should not be confused with First Note.
- **`llms.txt` and About.** Both should describe Triodec the way the new hero does.
- **Working tree.** The homepage and its test file follow draft 1: the old H1, four featured projects, and a homepage FAQ. They will need to change when this copy is implemented.

## Do not add

Client counts, the About page's 98% figure, ratings, awards, certifications, savings, response-time statistics, "worldwide," or "global." No accuracy or speed figure for the AI tool.

---

# Part 9: Final review by visitor

| Visitor | What they grasp in the first screen | What speaks to them further down | What is still missing, and where it lives |
| --- | --- | --- | --- |
| Non-technical business owner | A software company that will work on something they need built, improved, or automated. | The example note is about lost orders and uses no jargon. How we work shows four plain steps. | "DevOps" in one heading. It is kept for search, and the sentence under it explains it. |
| Founder with an idea | An idea is a valid starting point, stated in the hero. | "Start with one rough sentence," and Face to Face as a product built from nothing. | Cost and timeline. Deliberately absent, with the reason given on the page. |
| Product manager | A team for new work and for work on a live product. | The Improve group, the e-commerce review about features and fixes, and staged delivery with review. | Team shape and tools. These belong in the first conversation. |
| Developer or CTO | Custom software, with cloud, integrations, and DevOps named. | Rails, Django, QuickBooks, Azure AD, and SAP in one line, plus a CTO's review of work on an existing codebase. | Architecture detail. It lives in the case studies. |
| Enterprise team member | Existing systems and integrations are treated as normal work. | Identity and ERP integrations, a person approving AI output, and written options before a build. | Compliance and procurement language. Not claimed, because nothing public supports it yet. |

## Checks against the brief

| Requirement | Result |
| --- | --- |
| Six to eight meaningful sections | Seven. |
| No homepage FAQ | Removed, with each answer accounted for. |
| No separate problems, technology, or industry sections | Removed or folded in. |
| AI messaging not repeated | One AI section. AI appears elsewhere only as a service link and as one project's description. |
| AI section is not a services list | It names no chatbot, agent, model, or integration. |
| AI concept independent of client projects | Yes. The example is invented and labelled as an example. |
| No claim that unbuilt functionality exists | State A says the AI version is not on the page yet. State B is held until it is built. |
| Useful to technical and non-technical visitors | Three example notes cover an owner, a founder, and a technical lead. |
| Works internationally | No country, region, or business size in the copy. |
| Search-friendly without padding | One H1, service terms in the H3s, descriptive links, and an unchanged title and description. |
| No manufactured results | None. Reviews are quoted, and projects are described by function. |

## Known weaknesses

- **State A is weaker than the real thing.** Until the tool exists, the AI section is an illustration with a promise attached. If the tool is delayed for long, the status line should be removed, and the section can stand as an example of how Triodec thinks.
- **The H1 changes again.** Direction 1 is an acceptable fallback if stability matters more than the gain from the three verbs.
- **Occasion loses its featured place.** If the team wants four projects, it returns as a fourth entry in the same three-line form.

---

## Recommended next step

1. Review Part 6 line by line, and settle the Confirm items in Part 8.
2. Decide whether Triodec commits to building First Note. That decision controls two sentences in Section 3.
3. Open a separate implementation task. The two earlier implementation plans for this homepage predate this direction, so neither should be built as written.
