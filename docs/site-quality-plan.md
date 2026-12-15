# Triodec site quality plan

**Reference site:** https://triodec-site.vercel.app/  
**Date:** 15 December 2026  
**Status:** Proposed. No site changes have been made for this plan.  
**Audience:** The developer who will implement it, and anyone reviewing the work.

Every statement about what the site does today is about that URL. The Lighthouse run in part 2 was taken there. Open that host when you check a page, a 404, a footer string, or a score. Do not open an older build, quote it, or "fix" it in the same pull request. If https://triodec.com still serves something else, it is out of date. It is not evidence, and it is not a second product to reconcile.

`site.url` in `src/data/site.ts` stays `https://triodec.com`. That is the public host `absoluteUrl()` writes into canonicals, the sitemap, and JSON-LD. Do not point those at the Vercel host. A preview host in a canonical tag splits the index. Re-measure https://triodec.com only after that host serves this deployment.

This document is the build list. Content copy is out of scope. The work is three parts:

1. SEO, marketing, and distribution
2. Lighthouse remediation on the reference site
3. Technical quality, including code reuse

Do part 1 before generating files that quote the phone and the office. Part 2 is a separate release. Part 3 can start after part 2's accessibility fixes are in, and must not be mixed into the sitemap pull request.

The visual design stays. The sales copy stays, including every FAQ question and answer. What changes is a URL we send to a crawler, a fact that lives in more than one file, and a small set of defects that fail an audit without a new layout.

---

## How to use this

- Change a public fact in `src/data/site.ts` only. Footer, contact page, structured data, chat, and `llms.txt` read that file.
- Do not add a page, a service, or a visual redesign.
- Do not loosen the chat rules on price, timeline, team size, or client names.
- Do not change FAQ copy. The questions on `/ai`, each AI service, and `/contact` stay. Their JSON-LD already matches the visible questions.
- When this document says "the site," it means https://triodec-site.vercel.app/.

## Settled facts

The reference site does not show these yet. On 15 December 2026 its footer still showed `+1 (555) 010-2024` and `1500 Broadway, New York, NY 10036`. The visible email was already `solutions@triodec.com`. Structured data and `llms.txt` still say New York, and `llms.txt` still says `hello@triodec.com`. Those are defects on the reference deployment, not findings from another site.

| Fact | Value |
| --- | --- |
| Name on the site | Triodec |
| Email | solutions@triodec.com |
| Phone | +91 87350 69548 |
| Office | Chinar Bungalows, Prahlad Nagar, Ahmedabad, Gujarat 380015 |
| Hours | Mon to Fri, 9:00 to 18:00 IST, unless a person gives different hours |
| Founded | 2022 |

Structured address, once the office is written:

- `streetAddress`: Chinar Bungalows, Prahlad Nagar
- `addressLocality`: Ahmedabad
- `addressRegion`: Gujarat
- `postalCode`: 380015
- `addressCountry`: IN

Do not publish a second email, a New York office, a 555 number, or "25 years." `experienceYears` in `src/data/site.ts` is 25 and is unused. Leave it unrendered. Delete it when `site.ts` is edited for the phone and office.

`publishedPhone()` in `src/lib/seo.ts` omits any number containing `555`. After the phone above is stored, the same helper should emit it. Do not special-case Ahmedabad in the component.

---

## What is already in good shape

Keep these. The work builds on them. The audit lines were measured on https://triodec-site.vercel.app/ with Lighthouse 13.5.0 at 2026-12-15T10:23:13.734Z.

- Pages are server-rendered.
- Each live route has its own document title, meta description, and canonical URL.
- Organization and WebSite JSON-LD are on every page. FAQ JSON-LD is only on AI and contact, and it matches the questions on those pages. Leave that alone.
- `robots.txt` allows crawling and points at the sitemap and at `llms.txt`. The root HTML links `llms.txt`.
- The 555 number is already omitted from Organization JSON-LD. The visible page has not caught up.
- Service pages and the contact FAQ refuse a timeline and a vendor commission. A standard is named only when a project had to meet it.
- The homepage tool row is labeled "Tools we work with."
- The four live case studies do not invent a dollar saving: BMS Portal, Occasion, AR Workflow, F2F.
- Motion respects `prefers-reduced-motion`. The header logo is eager-loaded.
- Contact and chat already have CSRF, security headers, and rate limits. This plan does not reopen that work, and it does not add a strict Content-Security-Policy.
- On that Lighthouse run, SEO scored 100 and Agentic Browsing scored 100. CLS was 0. Canonical, crawlable anchors, `robots.txt`, `llms.txt`, HTTPS, heading order, `html` lang, the main landmark, and image alt all passed. Do not "fix" a passing audit.

---

# Constraints

A full content rewrite is out of this plan. These points still bind the three sections below. If a change would violate one, do not make the change.

- Public contact details live in `src/data/site.ts` and nowhere else. The values to write, when a section touches them, are: `solutions@triodec.com`, `+91 87350 69548`, Chinar Bungalows, Prahlad Nagar, Ahmedabad, Gujarat 380015, hours Mon to Fri 9:00 to 18:00 IST unless a person gives different hours. Founded 2022.
- Do not publish a second email, the New York office, a 555 number, `hello@triodec.com`, or "25 years." `experienceYears` is unused. Do not render it.
- Do not invent a price, a timeline, a team size, a client name, or a measured result. The chat rules on those topics stay as they are.
- Do not add pages, services, or a visual redesign. Case studies, industry pages, blog posts, FAQ copy, and homepage section order are unchanged in this plan.
- FAQ JSON-LD and the FAQ component already render the same array on each page that has one. Do not edit the questions. A question that is not on the page is not in the schema.
- Do not restyle motion, type, layout, palette, or imagery to chase a Lighthouse point. The exceptions are named in part 2, and each one keeps the settled look.
- Verify on https://triodec-site.vercel.app/. Do not treat https://triodec.com as the current site until it serves this deployment.

---

# 1. SEO, marketing, and other improvements

**Owner:** Engineering. Design supplies the share image and the photographs.  
**Risk:** Low if the facts are the settled ones. High if a placeholder phone or a 404 URL is left in a file a crawler trusts.

This part does not buy rankings. It makes the reference site the one a search engine, an answer engine, and a person who pastes a link all see the same way. Paths below are routes on https://triodec-site.vercel.app/. The absolute URLs written into files still use `absoluteUrl()`, which points at `https://triodec.com`.

## 1.1 One public URL list

`public/sitemap.xml` and `public/llms.txt` currently advertise:

- `https://triodec.com/careers` (archived, not a route on the reference site)
- three case-study URLs that 404 on the reference site, including one whose slug claims a $750k monthly saving

The live studies are missing:

- `/case-studies/bms-portal`
- `/case-studies/occasion`
- `/case-studies/ar-workflow`
- `/case-studies/f2f`

`llms.txt` says there are three shipped projects.

Add `src/lib/sitemap.ts`. Build the list from:

- Fixed paths: `/`, `/ai`, `/solutions`, `/industries`, `/case-studies`, `/about`, `/blog`, `/contact`
- `aiServices` in `src/data/ai.ts`
- `solutions` in `src/data/solutions.ts`
- `industries` in `src/data/industries.ts`
- `caseStudies` in `src/data/case-studies.ts`
- `posts` in `src/data/posts.ts`

Do not include `/careers` until `src/archive/careers.page.tsx` is a real route with real jobs.

Every `<loc>` uses `absoluteUrl()` from `src/lib/seo.ts`. `<lastmod>` for a post comes from that post's date. Other pages get `lastmod` only when their content changes. Do not stamp the build time on every URL.

Generate `public/sitemap.xml` and `public/llms.txt` from that list before `vite build`. The script lives in `package.json`. `llms.txt` uses `site.email`, `site.phone`, `site.address`, and a one-line excerpt from each content module. It says four products, not three. It does not include prices, timelines, team size, or client names the pages do not state.

Leave `robots.txt` as it is. `Allow: /` already covers the named answer-engine bots. Keep the `Sitemap:` line and the comment that points at `llms.txt`.

Test in `tests/seo-public-files.test.ts`: every generated URL is a known path, `/careers` is absent, the three dead case-study slugs are absent, and the email in `llms.txt` equals `site.email`.

Confirm each path returns 200 on https://triodec-site.vercel.app/ after deploy. Do not confirm them by loading an older host.

## 1.2 One title and one description per URL

TanStack keeps one tag per name. A tag on the root document stays on inner pages unless the page replaces it. `src/routes/__root.tsx` sets the Twitter title to the homepage sentence, so a shared blog post can show the homepage title. The homepage and `/ai` each use two titles. Twitter's card is `summary_large_image` on every page, and most pages have no image.

Add `pageMeta()` in `src/lib/seo.ts`.

Input: `path`, `title`, `description` (about 150–160 characters), `type` (`website` or `article`), optional `image` and `imageAlt`. `imageAlt` is required when `image` is set.

Every page receives the same string for `<title>`, `og:title`, and `twitter:title`, and the same string for the meta description, `og:description`, and `twitter:description`. Also `og:type`, `og:url`, `og:site_name` = Triodec, `og:locale` = `en_US`, and the canonical link. `twitter:card` is `summary_large_image` only when an image is set, otherwise `summary`. When an image exists, set `og:image`, alt, width, height, and the Twitter image tags.

Root head keeps only what is true for every URL: charset, viewport, `og:site_name`, Organization and WebSite JSON-LD, the `llms.txt` alternate, Google verification when `VITE_GOOGLE_SITE_VERIFICATION` matches the expected pattern, and Analytics when `VITE_GA_MEASUREMENT_ID` matches `G-` plus letters and digits. Remove the root title, description, and Twitter page tags.

| File | Title | Description |
| --- | --- | --- |
| `src/routes/index.tsx` | The current long document title | The current meta description. Delete the shorter Open Graph title. |
| `src/routes/ai.index.tsx` | "AI. Chatbots, agents, and automation \| Triodec" | The current meta description. Delete "AI. Triodec". |
| `src/routes/ai.$slug.tsx` | `{service.title} services \| Triodec` | `service.short` |
| `src/routes/solutions.index.tsx` | Current document title | Current meta description |
| `src/routes/solutions.$slug.tsx` | `{solution.title} \| Triodec` | `solution.short` |
| `src/routes/industries.index.tsx` | Current document title | Current meta description |
| `src/routes/industries.$slug.tsx` | `{industry.title} \| Triodec` | `industry.short` |
| `src/routes/case-studies.index.tsx` | Current document title | Current meta description |
| `src/routes/case-studies.$slug.tsx` | `{study.title}. Triodec` | `study.excerpt`, plus the hosted cover once images land |
| `src/routes/about.tsx` | Current document title | Current meta description |
| `src/routes/blog.index.tsx` | Current document title | Current meta description. Delete the second Open Graph pair. |
| `src/routes/blog.$slug.tsx` | `{post.title}. Triodec` | `post.excerpt`, plus the hosted cover |
| `src/routes/contact.tsx` | Current document title | Current meta description |

Until a hosted image exists, the card type is `summary`. Do not point `og:image` at Unsplash.

## 1.3 Structured data

`organizationJsonLd()`:

- `email` is `site.email`.
- `telephone` is the settled phone. The 555 guard stays so a placeholder cannot leak again.
- `address` is the Ahmedabad postal object from `site`.
- `foundingDate` stays `2022`. Use `YYYY-MM-DD` only when the real day is known.
- `logo` becomes an `ImageObject` with an absolute URL, width, and height, after the logo file is hosted.
- `sameAs` stays the LinkedIn URL.
- Do not add `experienceYears`.

Articles, in `src/routes/blog.$slug.tsx`: pass `authorName` only when the byline is a confirmed person. Otherwise the author is the organization, which `articleJsonLd` already does. Add `dateModified` only when a modified date is stored. The image is the hosted cover.

Case studies: one type for all four, `Article` or `CreativeWork`. Excerpt, canonical URL, hosted cover. Do not invent a client name.

FAQ schema stays only where the questions are already visible. Do not edit the FAQ copy, and do not add FAQ blocks to other routes. Breadcrumbs already exist on the AI routes. Add the same visible breadcrumbs and `breadcrumbJsonLd` on solutions, industries, case studies, and blog posts. First crumb is Home. Last crumb is the current page.

Done when Google's Rich Results Test accepts Organization on `/`, Article on one post, FAQ on `/ai` and `/contact`, and Breadcrumb on one nested page, and the visible text matches the JSON-LD. Run the test against https://triodec-site.vercel.app/.

## 1.4 Images, favicon, and the default share card

Covers in `src/data/posts.ts` and `src/data/case-studies.ts` are Unsplash at `w=1400`. `public/` has `robots.txt`, `sitemap.xml`, and `llms.txt`. There is no favicon. On the reference site, `/favicon.ico` 404s and the response is HTML. That console error is the only scored Best Practices failure in part 2. Produce the files here. The acceptance check lives in part 2 so the icon is not built twice.

For each cover, save a 1600px and an 800px WebP:

- `public/images/blog/<slug>.webp`
- `public/images/case-studies/<slug>.webp`

Point `cover` at the local path. On every content image set `width`, `height`, `alt` (the title), and `srcset`. The blog index featured image and each case-study hero use `fetchpriority="high"` and `loading="eager"`. Everything below that uses `loading="lazy"` and `decoding="async"`. The navbar logo stays eager. After the swap, no `images.unsplash.com` URL remains under `src/` or in `llms.txt`.

Icons, from `src/assets/triodec-logo.svg`: `favicon.ico`, a 32×32 PNG, an apple touch icon at 180×180. `theme-color` is the existing ink `#02124E`. Add `public/og/triodec.png` at 1200×630. `pageMeta()` uses it when the route has no cover.

## 1.5 Marketing

The site has one commercial action: "Book a 30-minute call," which goes to `/contact`. Keep that. Do not add a second offer, a calendar embed, or a price.

What a marketing pass still has to fix, because it changes what a buyer believes:

- **One NAP.** Name, address, phone, and email are the settled facts on the page, in the chat, in JSON-LD, and in `llms.txt`. A buyer who asks the chat and then reads the footer must see the same phone.
- **Proof.** The Clutch profile is the third-party proof already linked from the homepage. Do not fabricate client logos. The tool row stays "Tools we work with."
- **Dead trust links.** Privacy, Terms, and Security point at `#` on the reference site. Remove them until the pages exist. A `#` link on a security company footer is worse than no link.
- **Analytics.** `googleMeasurementId()` already refuses a bad id. Leave it empty until a real `G-` property exists. Do not invent events. When the id is set, the useful events are: contact form submitted, chat opened, case study opened, Clutch link clicked. Name them in one module. Do not spray events through components.
- **The form.** `ContactForm` asks for a budget band (`< $25K` through `$250K+`). That is the visitor's range, not our price. Keep it. The success and error states must name `site.email` as the fallback, which they already do.
- **Answer engines.** `llms.txt` is the short brief. It must not be more confident than the pages. This part generates it so it cannot drift.
- **Internal links.** Do not add a block of keyword links. Existing case-study and service links stay.

What this part will not do: keyword pages, a blog calendar, paid-search landing pages, or a claim that the work will change ranking.

## 1.6 Done when

Checked on https://triodec-site.vercel.app/ after the deploy of this release:

- Every sitemap path returns 200. `/careers` is absent. The four live case studies are present. The `<loc>` values still use `https://triodec.com`.
- `llms.txt` matches `site.email`, the phone, and the Ahmedabad office.
- View source for `/`, `/ai`, one post, and `/contact` shows one title in `<title>`, `og:title`, and `twitter:title`.
- Sharing `/contact` shows the contact title. Sharing a post shows that post's title and a `triodec.com` image, once the files exist.
- Footer has no `href="#"`.

`/favicon.ico` is checked in part 2.

---

# 2. Lighthouse remediation

**Owner:** Engineering. Design signs the caption contrast pairs in 2.3 and nothing else.  
**Risk:** Low if the look stays. High if someone treats the score as a brief to restyle the page.  
**Baseline:** Lighthouse 13.5.0, fetched 2026-12-15T10:23:13.734Z, requested URL https://triodec-site.vercel.app/. Desktop lab, `throttlingMethod: simulate`, `cpuSlowdownMultiplier: 1`. Screen emulation was mobile and `disabled: true`, so this is not a phone run and it is not field data. Re-run on the same URL. Do not compare these numbers to a run against https://triodec.com.

| Category | Score |
| --- | --- |
| Performance | 91 |
| Accessibility | 83 |
| Best Practices | 96 |
| SEO | 100 |
| Agentic Browsing | 100 |

Chrome extensions were injected into that run and must be ignored: Bitwarden (`chrome-extension://nngceckbapebfimnlniiiahkandclblb`, including the autofill overlay) and `chrome-extension://nlipoenfbbikpbjkfpfillcgkoblgpmj`. They inflate unused JavaScript, unminified JavaScript, bootup time, long tasks, and the third-party list. The longest task, about 208ms, is the autofill overlay. First-party long tasks were the document at about 121ms and `assets/index-Co9xOsh6.js` at about 51ms. Third-party network transfer was 0. The acceptance re-run is a clean profile, extensions off, mobile and desktop, on `/` and one inner page, before and after, on the reference URL.

The scored losses to fix are accessibility (83) and the favicon console error (the one Best Practices point). Performance work that changes loading behavior is in 2.2 and is finished in part 3. Do not chase an informative audit.

## 2.1 What this part will not change

The settled page is the design. These stay:

- Section order, type scale, spacing, imagery, and the palette.
- Below-fold `Reveal` fades.
- `.text-gradient-brand` (`gradient-shift` on `background-position`, `src/styles.css`) wherever it is used, including the hero, capabilities, operations, and inner pages.
- `.flow-dash` (`stroke-dashoffset` in `src/styles.css`, used by `CapabilitiesGrid.tsx` and `OperationsViz.tsx`).
- DOM size. The run saw 1351 elements, depth 14, max 30 children. That passes. Leave it.

Non-composited animations (14 elements, score still 1, weight 0) are the gradient and the dash. Do not restyle them. Revisit only if the same look can run on the compositor, and not in this release.

`csp-xss`, `trusted-types-xss`, and `origin-isolation` (no COOP) are informative and still score 1. `has-hsts` has no preload and still scores 1. Leave them. Do not add a strict Content-Security-Policy. Do not submit HSTS preload without a staged rollout. `valid-source-maps` fails on `index-Co9xOsh6.js` at weight 0. Generate maps for diagnosis. Do not ship them publicly, and do not block the release on them. Forced reflow was about 170ms and unattributed. Look at it. Do not guess a rewrite.

The single render-blocking stylesheet is expected Tailwind. Do not split CSS in a way that changes paint.

## 2.2 Performance: why 91, and the one loading change

Weights on this run: FCP 10 × 1.0 (simulated ~0.5s; observed FCP ~869ms), LCP 25 × 0.98 (simulated ~0.7s), TBT 30 × 0.79 (204ms, partly extensions), CLS 25 × 1 (0), speed index 10 × 0.81 (~1.5s). The score is about 91. Speed index and total blocking time are the scored losses. TTFB was about 13–26ms. The server is not the problem.

Observed LCP was about 3369ms because the element render delay was about 3344ms. The LCP node is the hero paragraph: `div.container-wide > div.grid > div.relative > p.mt-7` in `src/components/sections/Hero.tsx`. That `motion.p` starts at `opacity: 0` with `y: 8`, delay 0.35s, duration 0.9s. The filmstrip is blank until about 1s. The `h1` fades as well (delay 0.1s, duration 1.1s).

Ship the first-screen hero text at opacity 1: the `h1`, the eyebrow, the paragraph, and the two links. That is load behavior. The settled design is the same text, in the same place, at the same size. Keep `Reveal` below the fold. `PageHeader` wraps inner `h1`s in `Reveal`, so those titles are also invisible in the server HTML. Move the `PageHeader` `h1` outside `Reveal`. `useReducedMotion()` stays.

Do the font and code-split work in part 3, under these rules, not as a second spec:

- The weights in use are Space Grotesk 600, DM Sans 400 and 500, and JetBrains Mono 400 and 500. `src/styles.css` imports Tailwind and `tw-animate-css` before the Google Fonts `@import`, so the built CSS drops the font request. Self-host those five woff2 files in `public/fonts/` with `font-display: swap` at the top of `styles.css`, Latin subset. If that waits, put a `display=swap` stylesheet in the root `links` array for those five weights only, with `preconnect` to the font hosts.
- `src/routes/index.tsx` statically imports every homepage section. Keep `Hero` and `TrustBar` in the first module. `React.lazy` the sections below that, each with a reserved min-height so the layout does not jump. Do not reorder sections.
- Load `FlowField`, `ProblemSolveStack`, `FlowFieldLite`, and `AtmosphereLayer` after the heading is painted. The footer links, email, and phone are plain HTML. Drop the static `framer-motion` import from the footer.
- Start Tawk on the first interaction or an idle callback. Honor `VITE_TAWK_ENABLED`. The chat button can stay in the first paint. Load the panel when it opens.
- Analytics stays behind `googleMeasurementId()`. An empty id emits no script.

Bundle context from the same run, so nobody optimizes the wrong file: `assets/index-Co9xOsh6.js` transferred 227355 bytes (resource ~682KB, about 40% unused, ~91KB first-party waste). `styles-R69jDDjx.css` transferred 23706 bytes (resource ~152KB) and blocked render. HTML was about 21KB. First-party transfer was about 295KB across 12 requests. The chain was HTML (~458ms) then CSS (~535ms). `unminified-javascript` waste was the extensions, not our bundle.

## 2.3 Accessibility: why 83

Four audits score the category, each at weight 7: `color-contrast`, `list`, `listitem`, `target-size`. `label-content-name-mismatch` is weight 0 and still a real bug. Fix all five. No other accessibility audit failed.

**Contrast.** This is the only color change in the plan, and only where the ratio misses WCAG. Darken the existing ink. Do not introduce a hue, and do not change size or weight. Design compares before and after on the caption pairs. If design refuses any pixel change, accessibility stays 83. Say that in the pull request and stop. Do not invent a second palette.

On the reference run:

- `text-ink-deep/55` computed to about `#74729b` on `#fcfdff`, ratio 4.46:1 against a 4.5:1 bar. Seen at 17px on the TrustBar tool names (`TrustBar.tsx`) and at 12px on the footer address, email, phone, copyright, and the Privacy, Terms, Security, and `llms.txt` links (`Footer.tsx`). It is 0.04 short. Move that opacity a step darker inside the same ink.
- `caption-mono text-primary` computed to about `#7c8ea5` on `#ffffff`, ratio 3.34:1 at 11px. Seen on `AIShowcase` ("01 · AI"), `TechStack` ("7 PLATFORMS SHIPPED" is `text-ink-deep/50`, which the run also mapped near 3.34), and Testimonials ("01 / 07").
- `.caption-mono` in `src/styles.css` sets 11px, tracking `0.18em`, uppercase, and `color: rgba(17, 50, 91, 0.55)`. Footer column labels use `caption-mono` with `text-ink-deep/55` and computed to about `#7b8da5` on `#fcfdff`, ratio 3.33:1.

Use a darker step of the existing ink for those small captions. Layout, type scale, and imagery do not move.

**Lists.** `Reveal` in `src/components/motion/Reveal.tsx` accepts `as` and ignores it. It always renders `motion.div` with `initial` opacity 0 and `y` 18. `ExperienceEditorial.tsx` renders `<ul><Reveal><li>`. `ProcessTimeline.tsx` renders `<ol><Reveal><li>`. The list's child is a `div`, so both `list` and `listitem` fail. Render `Reveal` as the `li` (apply `as`), or otherwise make the motion node the list item. Keep the same motion and the same classes. Do not restyle the lists.

**Accessible name.** The reference footer renders a Clutch link whose visible text is "Clutch" and whose `aria-label` is "Reviews on Clutch", and a Glassdoor link whose visible text is "Glassdoor" and whose `aria-label` is "Glassdoor reviews" (`Footer.tsx`, the `SocialLink` `label` prop). The visible words have to be inside the accessible name. Put the visible word in the label, or drop the `aria-label` and add visually hidden text. The logo mark can stay. Nothing on screen changes.

**Target size.** The footer phone link measured 98×13px, with the mailto link as its neighbor. The minimum is 24×24 CSS pixels, with space between the two hits. Keep the type size and the color. Add padding or line-height so the hit area grows inside the existing footer block. Replacing the 555 number with the settled phone is part 1. The hit area is this part, and it applies to the `tel:` link whatever the number is.

## 2.4 Best Practices: the favicon

`/favicon.ico` on the reference site returned 404, and the body was HTML (about 6682 bytes). That is `errors-in-console`, weight 1, and it is why Best Practices is 96 rather than 100. The files are specified in section 1.4: `favicon.ico`, 32×32 PNG, apple touch icon 180×180, from `src/assets/triodec-logo.svg`, plus `theme-color` `#02124E`. This section only owns the check: after deploy, `https://triodec-site.vercel.app/favicon.ico` returns an icon, and a clean Lighthouse run on `/` has no console error for it.

## 2.5 Done when

Re-run Lighthouse 13 on https://triodec-site.vercel.app/, clean profile, extensions disabled, mobile and desktop, on `/` and one inner page. Record the delta against the 15 December 2026 desktop run above. Do not record a run against https://triodec.com until that host serves this deployment.

- Accessibility is 100, or design has refused the contrast step in writing and the other four failures (`list`, `listitem`, `target-size`, `label-content-name-mismatch`) are gone.
- `/favicon.ico` is an icon. Best Practices is 100 on a clean run, apart from audits this plan explicitly defers (CSP, trusted types, COOP, HSTS preload, public source maps).
- The hero `h1`, eyebrow, paragraph, and two links are opacity 1 in the homepage HTML. Below-fold fades, gradient text, and dash motion still look as they do now.
- A side-by-side of the reference homepage before and after shows the same layout, type, and imagery. The caption ink may be slightly darker. Nothing else moves.

---

# 3. Technical improvements

**Owner:** Engineering.  
**Risk:** Medium where code-splitting can move layout. Low where the change is deleting an unused module or routing a fact through one helper.  
**Quality bar:** The next person can find a public fact in one file and a page title in one helper. A production build on Node 22 passes `bun test`. The default Node on the current machine is 14, and Vite 7 does not start on it. Verify the built pages on https://triodec-site.vercel.app/, not on an older host.

Security work already shipped: CSRF on server functions, response headers, contact and chat rate limits, model-name allowlist, same-site chat links. Do not rework it here. Do not add a strict Content-Security-Policy in this plan. The site loads inline scripts and, optionally, Analytics and Tawk.

## 3.1 First paint and the bundle

Part 2.2 is the spec. Do not write a second one.

Implement, in this release:

- First-screen hero text and inner `PageHeader` titles at opacity 1, as section 2.2 describes. Below-fold `Reveal` stays.
- Self-hosted fonts, or the delayed `display=swap` link, as section 2.2 describes.
- Homepage split: `Hero` and `TrustBar` in the first module, later sections lazy with a reserved min-height, decorative canvases and `AtmosphereLayer` after paint, no static `framer-motion` in the footer, Tawk on interaction or idle.

Done when the homepage HTML on the reference site contains the `h1` at opacity 1, the built CSS has no Google Fonts `@import` after other rules, the below-fold sections are separate chunks, and a clean Lighthouse run on `/` shows a faster largest contentful paint with the same sections still present. Compare to the 15 December 2026 run in part 2, on https://triodec-site.vercel.app/.

## 3.2 One implementation of each repeated idea

These are the copies that will drift. Replace them. Do not add a new abstraction for a single call site.

**Public facts.** `site.ts` is the only writer. `seo.ts` stops hardcoding the street. The chat prompt interpolates `site.email`, `site.phone`, `site.address`, and `site.hours`.

**Document head.** `pageMeta()` from part 1. Routes stop hand-building the same eight meta objects. JSON-LD stays beside it in the route `head`.

**Not-found panels.** `ai.$slug.tsx`, `solutions.$slug.tsx`, `industries.$slug.tsx`, `case-studies.$slug.tsx`, and `blog.$slug.tsx` each inline the same centered "not found" block with a different noun. One component, `NotFoundPanel`, takes the title and the link. The root not-found stays the site-wide one.

**Detail pages.** Solutions, industries, and AI services share the same skeleton: loader finds by slug or `notFound()`, `PageHeader`, a two-column overview, a challenge/solution grid, `CTABanner`. Do not merge them into a generic CMS page. Do extract the repeated header actions (the primary "Book a 30-minute call" button and the secondary back link) so the button class string is not pasted five times. One `BookCallButton` is enough.

**FAQs.** Do not edit them in this plan, and do not add a second FAQ component. The component and the schema helper already share each page's array.

**Primary button class.** `rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90` is copied on every route. It belongs on the button variant, or on `BookCallButton`. Do not introduce a design-system rewrite.

## 3.3 Code that no route imports

Confirmed by search: nothing under `src/routes` or a mounted section imports these. They still ship in the repo, and two of them contain claims we will not publish ("25 years," "99% uptime," "First-year clients").

Delete them, or leave them unwired and say so in the pull request. Do not mount them to "use the work."

Sections:

- `src/components/sections/StoryTimeline.tsx`
- `src/components/sections/BentoGrid.tsx`
- `src/components/sections/ContactPreview.tsx`
- `src/components/sections/FeatureGrid.tsx`
- `src/components/sections/IndustriesMarquee.tsx` and `Marquee.tsx` (only the marquee imports it)
- `src/components/sections/MetricDial.tsx`
- `src/components/sections/MetricsDial.tsx`

Visuals with no importer:

- `EraScrubber.tsx`, `HeroShowcase.tsx`, `EngineeringLedger.tsx`, `IntelligentFlow.tsx`, `LiveSystemComposer.tsx`, `OrbitalSystem.tsx`, `RibbonField.tsx`, `SlowAtmosphere.tsx`, `SystemBlueprint.tsx`

`src/components/ui/*` is a generated kit. Do not delete it file by file in this work unless an import check shows a file is unused and nothing else in `ui/` imports it. A blind deletion of `sidebar.tsx` or `chart.tsx` is fine only after that check. It is not the point of the release.

`yearsSinceFounding()` and `experienceYears` in `src/data/site.ts` have no callers. Delete them in the contact-details edit so the next person cannot render "25."

## 3.4 Tests and review

Every pull request in this plan includes tests for the behavior that can lie:

- `tests/public-facts.test.ts` — `site.email`, `site.phone`, `site.address`, and `organizationJsonLd()` match the settled table. The chat prompt contains that phone and does not contain `1500 Broadway` or `555`.
- `tests/seo-public-files.test.ts` — sitemap and `llms.txt`, as in section 1.1.

`bun test` is the runner. Names in tests describe the situation (`publishedPhone`, `archivedCareersUrl`), not `data` or `obj`. Do not add a test that encodes an FAQ wording change. FAQ copy is out of this plan.

Also, on Node 22:

- Production build.
- View source on https://triodec-site.vercel.app/ for `/`, `/ai`, one solution, one case study, one post, and `/contact`.
- Request every sitemap path on that host. Expect 200.
- Rich Results Test, against that host: Organization, one Article, the existing FAQ on `/ai` and `/contact`, one Breadcrumb.
- Lighthouse, as section 2.5 specifies: clean profile, mobile and desktop, `/` and one inner page, compared with the 15 December 2026 run on the same host.
- A share debugger on `/` and one post after the images exist.

## 3.5 What not to refactor

- Do not move the site onto another framework.
- Do not replace Tailwind or the visual system.
- Do not split the data files into a CMS.
- Do not add a strict Content-Security-Policy.
- Do not "clean up" server-function security while editing copy.
- Do not generate `lastmod` from the build clock.
- Do not retarget `site.url` at the Vercel preview host.
- Do not edit FAQ questions or answers.

---

# Delivery

Three releases. A font or code-splitting failure must not ride along with the URL fix. Each release is verified on https://triodec-site.vercel.app/.

| Release | Part | A visitor on the reference site can see |
| --- | --- | --- |
| 1 | Part 1. Contact details in `site.ts`, sitemap and `llms.txt` generated from live routes, `pageMeta()`, Organization address and phone. Icon files may land here; the Lighthouse check waits for release 2. | The phone is +91 87350 69548, the office is Ahmedabad, crawlers are not sent to 404s, and the tab matches the share card. FAQ copy is unchanged. |
| 2 | Part 2, except the font and code-split work. Contrast within the existing ink, lists as real list items, the footer accessible names, a 24px hit area on the phone link, and `/favicon.ico` returning an icon. | The same layout. Captions may be slightly darker if design accepts that. The tab icon loads. Accessibility failures from the 15 December run are gone. |
| 3 | Part 3, which implements section 2.2's loading work: first-screen text at opacity 1, fonts, homepage split, delayed Tawk, then images and removal of modules no route imports. | The same settled design, visible on first paint. Below-fold motion still plays. The share image is a file whose public URL is on `triodec.com`. |

Pull requests name the release. They do not mix release 3 with release 1.

## Out of scope

- The content rewrite: case studies, industry pages, blog posts, homepage order, testimonial copy, FAQ copy, and the about-page statistics. Those wait.
- A visual redesign, including restyling gradient text or dash animations to chase an informative audit.
- New pages or new services.
- Loosening the chat rules on price, timeline, team size, or invented client names.
- A strict Content-Security-Policy, HSTS preload, or public source maps.
- Ranking guarantees.
- Any audit or bug filed against an older build on https://triodec.com.

## Still needs a person, not a guess

- Office hours, if they are not Mon to Fri, 9:00 to 18:00 IST.
- The share image, 1200×630, owned by Triodec.
- Whether Privacy, Terms, and Security pages will exist. Until they do, the footer does not link to `#`.
- Design's yes or no on the caption contrast step in section 2.3. A no leaves accessibility at 83. It does not authorize a redesign.
