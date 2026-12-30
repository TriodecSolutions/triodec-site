import { describe, expect, test } from "bun:test";
import { aiServices } from "../src/data/ai";
import { caseStudies } from "../src/data/case-studies";
import { industries } from "../src/data/industries";
import { posts, type Post, type PostBlock } from "../src/data/posts";
import { solutions } from "../src/data/solutions";
import { buildSitemapXml } from "../src/lib/generate-public-seo";
import { articleJsonLd } from "../src/lib/seo";

const newArticles = [
  {
    slug: "ai-pilot-to-production-roadmap",
    category: "AI",
    keyword: "AI implementation roadmap",
  },
  {
    slug: "integrating-ai-with-erp-crm-systems",
    category: "AI",
    keyword: "AI integration with ERP and CRM",
  },
  {
    slug: "server-migration-checklist-minimal-downtime",
    category: "Cloud",
    keyword: "server migration checklist",
  },
  {
    slug: "cloud-cost-optimization-guide",
    category: "Cloud",
    keyword: "cloud cost optimization",
  },
  {
    slug: "application-performance-optimization",
    category: "Engineering",
    keyword: "application performance optimization",
  },
  {
    slug: "application-cloud-security-checklist",
    category: "Cyber Security",
    keyword: "application security best practices",
  },
] as const;

const staticPaths = new Set([
  "/",
  "/ai",
  "/solutions",
  "/industries",
  "/case-studies",
  "/about",
  "/blog",
  "/contact",
  "/careers",
]);

function blockText(block: PostBlock): string[] {
  switch (block.type) {
    case "p":
    case "h2":
    case "h3":
    case "quote":
    case "callout":
      return [block.text, block.type === "callout" ? block.title : ""].filter(Boolean);
    case "ul":
    case "ol":
    case "checklist":
      return block.items;
    case "table":
      return [block.caption ?? "", ...block.headers, ...block.rows.flat()];
  }
}

function words(post: Post) {
  return post.body
    .flatMap(blockText)
    .join(" ")
    .replace(/\[[^\]]+\]\([^)]+\)/g, (link) => link.slice(1, link.indexOf("]")))
    .split(/\s+/)
    .filter(Boolean);
}

function linksIn(post: Post) {
  const found: { label: string; href: string }[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  for (const text of post.body.flatMap(blockText)) {
    for (const match of text.matchAll(pattern)) {
      found.push({ label: match[1], href: match[2] });
    }
  }
  return found;
}

describe("new blog articles", () => {
  test("publishes six distinct articles, two of them about AI", () => {
    const slugs = posts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const article of newArticles) {
      expect(slugs).toContain(article.slug);
    }
    const aiCount = newArticles.filter((article) => article.category === "AI").length;
    expect(aiCount).toBeGreaterThanOrEqual(2);
  });

  test("keeps the earlier articles available", () => {
    expect(posts.map((post) => post.slug)).toEqual(
      expect.arrayContaining([
        "the-quiet-cost-of-legacy-it",
        "what-good-soc-actually-looks-like",
        "cloud-migration-without-the-drama",
        "designing-agents-that-do-not-hallucinate",
        "the-quiet-power-of-internal-tools",
        "buying-vs-building-in-the-age-of-ai",
      ]),
    );
  });

  test("gives each new article unique metadata, a checklist, and enough substance", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const expected of newArticles) {
      const post = posts.find((candidate) => candidate.slug === expected.slug);
      expect(post).toBeDefined();
      if (!post) continue;

      expect(post.category).toBe(expected.category);
      expect(post.seoTitle?.toLowerCase()).toContain(
        expected.keyword.toLowerCase().split(" ")[0] === "ai"
          ? "ai"
          : expected.keyword.split(" ")[0].toLowerCase(),
      );
      expect(post.seoTitle && post.seoTitle.length).toBeLessThanOrEqual(70);
      expect(post.seoDescription && post.seoDescription.length).toBeGreaterThanOrEqual(120);
      expect(post.seoDescription && post.seoDescription.length).toBeLessThanOrEqual(170);
      expect(post.seoDescription?.toLowerCase()).toContain(
        expected.keyword.split(" ").slice(0, 2).join(" ").toLowerCase(),
      );
      expect(titles.has(post.seoTitle ?? "")).toBe(false);
      expect(descriptions.has(post.seoDescription ?? "")).toBe(false);
      titles.add(post.seoTitle ?? "");
      descriptions.add(post.seoDescription ?? "");

      expect(post.coverAlt && post.coverAlt.length).toBeGreaterThan(10);
      expect(post.body.some((block) => block.type === "h2")).toBe(true);
      expect(post.body.filter((block) => block.type === "h2").length).toBeGreaterThanOrEqual(4);
      expect(
        post.body.some(
          (block) => block.type === "h2" && block.text === "Frequently asked questions",
        ),
      ).toBe(true);
      const questionCount = post.body.filter((block) => block.type === "h3").length;
      expect(questionCount).toBeGreaterThanOrEqual(4);
      expect(post.body.some((block) => block.type === "checklist" || block.type === "ol")).toBe(
        true,
      );
      expect(words(post).length).toBeGreaterThanOrEqual(1200);
      expect(post.related?.length).toBeGreaterThanOrEqual(2);
    }
  });

  test("points internal links at real pages and external links at https", () => {
    const known = new Set<string>([
      ...staticPaths,
      ...aiServices.map((service) => `/ai/${service.slug}`),
      ...solutions.map((solution) => `/solutions/${solution.slug}`),
      ...posts.map((post) => `/blog/${post.slug}`),
    ]);

    for (const expected of newArticles) {
      const post = posts.find((candidate) => candidate.slug === expected.slug);
      if (!post) continue;
      const links = linksIn(post);
      expect(links.length).toBeGreaterThanOrEqual(3);
      for (const link of links) {
        expect(link.label.trim().length).toBeGreaterThan(0);
        if (link.href.startsWith("/")) {
          const path = link.href.split("?")[0].split("#")[0];
          expect(known.has(path), `${post.slug} links to unknown path ${path}`).toBe(true);
        } else {
          expect(
            link.href.startsWith("https://"),
            `${post.slug} has a non-https link ${link.href}`,
          ).toBe(true);
        }
      }
      const serviceLink = links.some(
        (link) => link.href.startsWith("/ai/") || link.href.startsWith("/solutions/"),
      );
      const contactLink = links.some((link) => link.href === "/contact");
      expect(serviceLink).toBe(true);
      expect(contactLink).toBe(true);
    }
  });

  test("includes every article in the generated sitemap", () => {
    // Assert on the builder output, not the committed public/sitemap.xml,
    // so a broken generator fails here even if a stale file is committed.
    const sitemap = buildSitemapXml();
    for (const post of posts) {
      expect(sitemap).toContain(`https://triodec.com/blog/${post.slug}`);
    }
    for (const service of aiServices) {
      expect(sitemap).toContain(`https://triodec.com/ai/${service.slug}`);
    }
    for (const solution of solutions) {
      expect(sitemap).toContain(`https://triodec.com/solutions/${solution.slug}`);
    }
    for (const industry of industries) {
      expect(sitemap).toContain(`https://triodec.com/industries/${industry.slug}`);
    }
    for (const study of caseStudies) {
      expect(sitemap).toContain(`https://triodec.com/case-studies/${study.slug}`);
    }
    expect(sitemap).not.toContain("https://triodec.com/careers");
  });

  test("builds blog posting structured data without a personal byline or FAQ schema", () => {
    const post = posts.find((candidate) => candidate.slug === "ai-pilot-to-production-roadmap");
    expect(post).toBeDefined();
    if (!post) return;
    const structured = articleJsonLd({
      title: post.title,
      description: post.seoDescription ?? post.excerpt,
      url: `https://triodec.com/blog/${post.slug}`,
      image: post.cover,
      datePublished: post.date,
      section: post.category,
      type: "BlogPosting",
    });
    expect(structured["@type"]).toBe("BlogPosting");
    expect(structured.headline).toBe(post.title);
    expect(structured.author).toMatchObject({ "@type": "Organization", name: "Triodec" });
    expect(JSON.stringify(structured)).not.toContain("Priya Nair");
    expect(JSON.stringify(structured)).not.toContain("FAQPage");
  });
});
