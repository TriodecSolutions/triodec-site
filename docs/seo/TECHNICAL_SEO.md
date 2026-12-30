# Technical SEO for Triodec's SSR routes

Checked 31 December 2026: React 19, `@tanstack/react-start` 1.168.60 and `@tanstack/react-router` 1.170.41, as installed and pinned in [package.json](../../package.json). These are TanStack Router APIs, not React Router DOM or Next.js conventions. Recheck installed types on upgrades. [Audit observations](INITIAL_CONTENT_SEO_AUDIT.md) describe present behaviour; requirements below are acceptance criteria, not claims that fixes have shipped.

## Follow the request

1. [Vite configuration](../../vite.config.ts) uses TanStack Start with [server entry](../../src/server.ts). `VERCEL=1` selects Nitro's Vercel preset; non-Vercel builds use the Cloudflare plugin. A local dev response does not establish deployed behaviour. Preserve HTTP errors when rendering branded error pages.
2. [Router](../../src/router.tsx) uses the generated tree. Define routes under [src/routes](../../src/routes/); do not hand-edit `routeTree.gen.ts`. `index.tsx` is `/`; `ai.index.tsx` declares `/ai/` but the public canonical path is `/ai`. `ai.$slug.tsx` handles `/ai/$slug`. A new data entry in an existing collection normally needs no new route file.
3. [Root shell](../../src/routes/__root.tsx) uses `createRootRouteWithContext`, `head`, `<HeadContent />` in `<head>`, `<Outlet />` inside `<main>` and `<Scripts />` in the body. Keep the English language declaration and root defaults. Do not put a home canonical on every page.
4. Static pages use `createFileRoute` and `head: () => ({ meta, links })`. For details, resolve `params.slug` in `loader`, `throw notFound()` for a missing record and pass serialisable data. The [AI route](../../src/routes/ai.$slug.tsx) strips its icon before returning data. Use `Route.useLoaderData()` for the body and `head: ({ loaderData }) => …` for metadata from **the same record**. Keep a missing-data branch: no fabricated service, article, empty image or parent canonical on an error.
5. Supply the H1, summary, material service details, useful links and enquiry path in the initial response. Do not wait for `useEffect`, a chat answer, viewport animation or an interaction to fetch essential content. Use TanStack `Link` with the route pattern and params (e.g. `to="/ai/$slug"` and `params={{ slug: service.slug }}`). Confirm the HTML contains an anchor with a resolved `href`, not a click-only card.

## Head contract

Follow [blog detail](../../src/routes/blog.$slug.tsx) for the distinction between display title and search-specific `seoTitle`/`seoDescription`. Review [helpers](../../src/lib/seo.ts) before introducing anything new. `pageMeta()` mentioned in an older proposal is not an existing API.

- `meta` entries use `{ title }`, `{ name: "description", content }`, `{ property: "og:title", content }` and `{ name: "twitter:title", content }` as appropriate. Set matching URL, description, type and image fields per [on-page standards](ON_PAGE_SEO.md). Verify actual emitted values, not just the presence of properties in a route file.
- Return `links: [canonicalLink(path)]` for the preferred path. `absoluteUrl(path)` expects a site-relative path. Keep existing verified external HTTPS covers intact; convert local covers to absolute URLs before passing them to social or article fields. Do not pass an absolute external URL through this path helper.
- Root defaults can survive when a child omits a field. Check Twitter descriptions and image alt/dimensions as well as titles. Verify one title, one description and one canonical on each intended page, both direct and after client navigation. Reconcile conflicting duplicates at the owner, not by manipulating `document.head` after hydration.
- The project emits JSON-LD as `meta` entries such as `{ "script:ld+json": serviceJsonLd(input) }`. Use the existing return objects, not double-encoded strings or a second component injecting the same entity.

## Rendering and hydration

Use stable server/client inputs: deterministic heading IDs, valid nesting, consistent date/time-zone handling, serialisable loader values and stable initial selections. Do not render different marketing text based on `window`, random values, client-only dates or initial viewport. Preserve accessible, visible HTML if motion, hydration or network requests fail. Check [Reveal](../../src/components/motion/Reveal.tsx) initial opacity, [FAQ](../../src/components/sections/FAQ.tsx) conditional content, animated counts and tabs. JSON-LD is not a substitute for a visible answer.

Compare raw source, a no-JS load, a hydrated load and client navigation between sibling slugs. Check console hydration warnings, content, keyboard focus, head updates, back navigation and reduced motion. Test a slow mobile connection: initial heading visibility, image space reservation, response latency and third-party scripts. Measure LCP, INP and CLS with field data where available; laboratory diagnostics are not field scores. Evaluate regressions against comparable pages and conditions.

## URL, HTTP and crawl policy

- [site.url](../../src/data/site.ts) is `https://triodec.com`. Use HTTPS apex, root `/`, no other trailing slash, lowercase hyphenated slugs and no tracking parameters in canonical, sitemap, OG URL or entity URL. A canonical identifies the preferred equivalent, not a redirect, privacy mechanism or permission to duplicate pages.
- Use the [reference build](https://triodec-site.vercel.app/) for this implementation until production serves the same deployment. Never change canonicals to the preview hostname. Check production separately at cutover: HTTP, HTTPS, www, apex, slash variants and campaign queries. Content and redirect destinations must agree with the intended domain.
- **Published main page:** 200 with meaningful HTML, indexable by design, self-canonical on production. **Removed/unknown:** true 404 with useful links or intentional 410. `notFoundComponent` is presentation, not proof of status. Preserve 5xx on server failures. Do not return 200 for a missing record or redirect errors to home.
- **Moved:** use host-level redirects for domain policy, or TanStack `redirect` from `beforeLoad`/`loader` for an actual route move. For an approved permanent move to the solutions hub, the API shape is `throw redirect({ to: "/solutions", statusCode: 308 })`. Import from `@tanstack/react-router`. `statusCode` defaults to 307; do not use deprecated `code`. Only redirect to an equivalent page; verify a single hop with a raw request. Update links and generated sources.
- **Draft or private preview:** prefer access control. If a public staging URL must stay out of results, set preview-only `X-Robots-Tag: noindex` or a server-rendered robots meta directive and verify production does not inherit it. A route-specific public exclusion can use `{ name: "robots", content: "noindex" }` in `head`. Exclude it from the sitemap. Crawlers must be able to fetch a page to see [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing); `robots.txt` disallow alone is not removal or access control.
- [robots.txt](../../public/robots.txt) is maintained separately and currently allows crawling and names the apex sitemap. Check resource access and relevant user-agent groups. Do not infer indexing from `Allow` or from `llms.txt`.
- [Generator](../../src/lib/generate-public-seo.ts) contains the explicit standalone paths and maps the five collections. Include only preferred, public 200 URLs; exclude drafts, archives, server functions, redirects and errors. Escape XML where necessary. [Google ignores priority and changefreq](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap); use `lastmod` only for trustworthy substantive change dates.
- [Generation script](../../scripts/generate-public-seo.ts) overwrites `public/sitemap.xml` and `public/llms.txt`. `npm run generate:seo` and `npm run build` via `prebuild` write them; `build:dev` does not run that same hook. Change the source first and inspect generated diffs in an authorised implementation. In a read-only audit compare `buildSitemapXml()` and `buildLlmsTxt()` in memory. `llms.txt` is a supplementary summary, not a ranking signal to optimise for.

## Structured data decisions

First match the visible subject and verified facts, then check [Schema.org](https://schema.org/) vocabulary and [Google's feature gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) and [policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Vocabulary validity, eligibility and actual display are different. None guarantees a result.

| Type | Triodec decision |
| --- | --- |
| [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), WebSite | Root currently emits both. Keep one consistent identity, URL, accessible logo and verified profiles; prefer authoritative home/about details. Review contact facts against visible information. Reference the same entity as provider/publisher, not multiple inconsistent businesses. |
| LocalBusiness, ProfessionalService | Do not introduce them. No local target; [ProfessionalService](https://schema.org/ProfessionalService) as a general local type is deprecated. See [local eligibility](LOCAL_SEO.md). |
| [Service](https://schema.org/Service) | Describe an actual visible offering with provider, specific name, description and canonical URL. An industry label alone is not a service. Reassess the industry template. No invented offers, territories, pricing or generic rich-result promise. |
| [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) | Reflect a real, visible navigation path, ordered from 1, consistent labels and absolute URLs. Check AI and blog breadcrumbs against their HTML. |
| [Article / BlogPosting](https://developers.google.com/search/docs/appearance/structured-data/article) | Use BlogPosting for authored posts. Use Article for genuinely editorial case studies only. Align headline, visible author, publisher, absolute representative image and accurate dates. Do not invent a publication date for a project or stamp each build as an update. |
| Person | Only a real, approved, visible author or team member. Use a verified profile if available. The current blog helper defaults to an organisation; do not manufacture a person for eligibility. |
| FAQPage | [Google has removed FAQ rich results](https://developers.google.com/search/updates#removing-faq-rich-result). Do not add this markup for Google. Review legacy emissions separately. Keep useful visible answers. Reconsider only with current documented eligibility for an intended search feature and exact visible Q&A parity. |

Do not invent addresses, credentials, star ratings, reviews or affiliations. Parse every JSON-LD block in the returned HTML; compare entity values to visible text, URLs and evidence. Test vocabulary in [Schema Markup Validator](https://validator.schema.org/) and supported features in [Rich Results Test](https://search.google.com/test/rich-results). Use public pages or sanitised inputs only. A parser pass is not an eligibility test; record unsupported types separately from errors.

## International scope

English only (`lang="en"`). Remote does not imply language variants. No locale routes or hreflang now. If equivalent translations are approved, provide stable locale-specific URLs, native-reviewed text and metadata, a language switcher, correct document language and self-canonical translated pages. Use reciprocal, self-inclusive absolute [hreflang links](https://developers.google.com/search/docs/specialty/international/localized-versions) with valid language/optional region codes and `x-default` only for a real fallback. Never canonicalise every translation to English or create thin geographic clones.

## Release check

Use a GET, not only a HEAD request or hydrated inspector. For example, with `BASE` set to the reference deployment or **verified** production origin:

```sh
curl -sS -i "$BASE/ai/ai-agents"
curl -sS -i "$BASE/ai/missing-example"
curl -sS -i "$BASE/ai/"
curl -sS -i "$BASE/robots.txt"
curl -sS -i "$BASE/sitemap.xml"
```

Record host, build/date, first status, redirect target, final status, HTML title, description, canonical, social fields, robots headers/meta, main text, links, images and parsed entities. Check changed URLs, sibling templates and an invalid slug per collection; for a full audit compare every `<loc>` path with route data. Run `bun test tests/blog-posts.test.ts tests/homepage-content.test.ts` for relevant existing regressions, not as a substitute for HTTP checks. Verify separately in production and, when authorised, Search Console URL Inspection. Mark missing access or observations pending in the [checklist](SEO_CONTENT_QA_CHECKLIST.md).
