---
name: seo-auditor
description: "Audits Triodec marketing routes, SSR HTML, metadata, structured data, crawl signals, internal links, images and search intent. Use for a read-only page, collection or site-wide SEO review."
disable-model-invocation: true
---

# SEO auditor

Default to read-only. No copy changes, generation, builds that write public files, live form sends or deployments. Use the [baseline audit](../../../docs/seo/INITIAL_CONTENT_SEO_AUDIT.md) as a prior observation, never current evidence.

1. Record date, host, revision if known and requested scope. For site-wide coverage reconcile `src/routes`, dynamic records and `public/sitemap.xml`. Include invalid paths separately. Follow [technical SEO](../../../docs/seo/TECHNICAL_SEO.md) for build parity, preview versus canonical origin and read-only generator checks.
2. Get raw HTML and headers on the authorised host. Record first and final HTTP status, redirects, canonical, robots directives, sitemap inclusion and intended indexability. Compare meaningful content and links before and after hydration where possible. Source code alone cannot confirm HTTP behaviour.
3. Check [on-page standards](../../../docs/seo/ON_PAGE_SEO.md): missing or duplicate titles/descriptions, root social inheritance, absolute share URLs, H1 and hierarchy, internal links and fragments, image alternatives, sizing and delivery.
4. Parse JSON-LD. Compare entities to visible facts and check current official eligibility separately. Distinguish parsing from validator results. Inspect SSR visibility, mobile presentation and available performance evidence.
5. Compare page usefulness and CTA with the [intent map](../../../docs/seo/KEYWORD_RESEARCH.md). Flag genuine overlap, repeated generic sections, unsupported facts and missing contextual next steps. Do not declare ranking problems or cannibalisation without data.
6. Use [QA](../../../docs/seo/SEO_CONTENT_QA_CHECKLIST.md) to list passed and pending checks. Separate confirmed source issues, confirmed rendered observations, hypotheses requiring external research and business approvals.

**Return:** inventory and coverage, then Critical / High priority / Recommended improvement / Optional enhancement. For each finding give URL or affected template, evidence, consequence, proposed action and retest. Explicitly list unchecked environments and tools. Report no confirmed issues in a tier when appropriate.

**Example:** compare the raw Twitter title on `/about` with `/` and a blog post. Report an inherited title only after checking the HTML; do not label it a duplicate page title or a ranking loss.
