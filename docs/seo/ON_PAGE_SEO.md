# On-page SEO standards

Before editing, identify the page's [topic and intent](KEYWORD_RESEARCH.md). Review search appearance, the first screen and the action as one promise. An article should deliver the answer; a service page should explain fit and scope; a project should show actual work.

## Search and sharing text

- Give every important indexable URL a unique, accurate title. Lead with the distinguishing topic. Add `| Triodec` where recognition helps, once. Avoid mechanical constructions like “AI Agents services”, vague project initials alone, superlatives and concatenated keywords.
- Write one distinct description summarising the reader's problem, approach and useful detail. Use an invitation if appropriate, not a call to buy on every guide. Check dynamic `short`, `excerpt`, `seoTitle` and `seoDescription` in context; a good card label can be a weak snippet.
- Around 50–60 title characters and 140–160 description characters can help a first edit. These are **not** thresholds, ranking factors or display guarantees. Search engines can truncate or rewrite either. Preserve accuracy and important qualifiers over a length target.
- Set relevant `og:title`, `og:description`, `og:url`, `og:type`, image and image alt; check Twitter card title, description, image and alt. Use the canonical page URL and publicly reachable absolute image URLs. Keep dimensions and alt consistent when overriding a default. A shorter social headline may differ but must describe the same page.
- Compare rendered values across siblings and with the root, including after navigation. An identical site name suffix is fine; duplicate purpose is not. Do not rely on `meta keywords` or keyword density.

**Draft example for `/case-studies/ar-workflow`**, subject to review:

- Title: “AR Workflow: Invoice follow-up for contractors | Triodec”
- Description: “See how contractors schedule invoice reminders in QuickBooks Online workflows and review AI-drafted replies before they go to customers.”
- H1: “Helping contractors follow up on unpaid invoices.” The existing H1 already identifies the task; no change needed just to match the title.

## Visible structure

Use one main H1 as a house convention. [PageHeader](../../src/components/sections/PageHeader.tsx) already supplies it on inner pages; [Hero](../../src/components/sections/Hero.tsx) handles home. H2s identify major decisions; H3s describe parts of them. H4 is appropriate under H3, not directly beneath a section H2. Use CSS for appearance. Read the outline alone to catch unrelated siblings nested under a featured item.

Use the topic naturally in the introduction and headings where useful. Explain unfamiliar terms once. Answer before pitching. Keep meaningful content in HTML, not a text-heavy graphic or client-only control. Follow [page standards](../content/PAGE_CONTENT_STANDARDS.md) for proof and action.

## Images

- Decide what the image contributes. Decorative ambience or a linked thumbnail fully described by adjacent text takes `alt=""`. For an informative screenshot, describe the relevant task, e.g. “Invoice schedule with email, text and voicemail reminders” only when actually visible. Do not repeat the title, stuff keywords or expose private details.
- For a linked image with no text, give the link a meaningful accessible name. For a complex diagram include the explanation in nearby HTML. Check [case covers](../../src/data/case-studies.ts) and blog cover fallbacks on cards as well as detail pages.
- Prefer short descriptive filenames for new assets. Preserve stable URLs. Crop appropriately, compress and choose a suitable modern format where supported. Provide intrinsic width and height or equivalent reserved space, responsive `srcset`/`sizes` when variants exist, and a useful fallback. Do not fabricate CDN transforms.
- Lazy-load offscreen images where appropriate, not the likely largest visible hero. Check mobile transfer size, layout stability, aspect ratio, remote-host availability and usage permission. Test social images independently of visible page images.

## Links, URLs and retirement

Use descriptive, crawlable links in the reading flow. Example: “Review the server migration checklist” is clearer than “Read more”. Link an explanation to its service, an offering to relevant proof, and a project back to an applicable next step. Do not repeat a service directory in every body. Check fragments, self-links, `#` placeholders, redirects and broken internal or external resources. Keep correct existing anchors when editing.

Use stable, lowercase hyphenated paths without unnecessary dates, parameters or keyword repetitions. Respect existing `/ai`, `/solutions`, `/industries`, `/case-studies` and `/blog` paths. Do not rename a working slug solely for cosmetic consistency. Keep `/` at root; omit trailing slashes on other canonical paths.

For an approved move:

1. Record old URL, same-intent destination, rationale, inbound links and owner. Distinguish tracking parameters from parameters that change content.
2. Serve a direct 301 or 308 for a permanent equivalent; use a temporary redirect for a temporary move. Without a replacement, return a helpful 404 or intentional 410, not a redirect to home.
3. Update internal links, navigation, article relationships, canonicals, social URLs, structured data, sitemap source, generated references and the map. Remove redirecting URLs from the sitemap.
4. Verify old response and `Location`, final 200, canonical, content and absence of chains or loops. Monitor available production evidence; do not promise rankings will transfer. See [SSR and routing](TECHNICAL_SEO.md).
