import { describe, expect, test } from "bun:test";
import { caseStudies } from "../src/data/case-studies";
import { industries, industryHubFaqs, industryHubRelated } from "../src/data/industries";
import { posts } from "../src/data/posts";
import { solutions } from "../src/data/solutions";
import { aiServices } from "../src/data/ai";
import { buildLlmsTxt } from "../src/lib/generate-public-seo";

const known: Record<string, string[]> = {
  "/ai/$slug": aiServices.map((s) => s.slug),
  "/solutions/$slug": solutions.map((s) => s.slug),
  "/industries/$slug": industries.map((s) => s.slug),
  "/blog/$slug": posts.map((p) => p.slug),
  "/case-studies/$slug": caseStudies.map((c) => c.slug),
};

describe("industry content", () => {
  test("each page has a distinct search title and matching section lengths", () => {
    const titles = industries.map((industry) => industry.seoTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const industry of industries) {
      expect(industry.seoTitle).toContain("| Triodec");
      expect(industry.useCases).toHaveLength(industry.deliverables.length);
      expect(industry.process).toHaveLength(4);
      expect(industry.faqs.length).toBeGreaterThanOrEqual(4);
      expect(industry.projects.slugs.length).toBeGreaterThan(0);
    }
  });

  test("related links and proof point at real pages", () => {
    for (const link of industryHubRelated.links) {
      expect(known[link.to]).toContain(link.slug);
    }
    for (const industry of industries) {
      for (const link of industry.related.links) {
        expect(known[link.to]).toContain(link.slug);
      }
      for (const slug of industry.projects.slugs) {
        expect(caseStudies.map((study) => study.slug)).toContain(slug);
      }
      if (industry.proofNote) {
        expect(caseStudies.map((study) => study.slug)).toContain(industry.proofNote.slug);
      }
    }
  });

  test("keeps sector limits and avoids booking promises", () => {
    const text = JSON.stringify([industries, industryHubFaqs]);
    expect(text).toContain("not a manufacturing system");
    expect(text).toContain("not a clinic system");
    expect(text).toContain("not a replacement for a core banking platform");
    expect(text).toContain("not a description of Triodec's own advisory service");
    expect(text).not.toMatch(/Book a 30-minute call|Schedule consultation|HIPAA|SOC 2|ISO 27001/i);
    expect(industries.every((industry) => !industry.regulations)).toBe(true);
  });

  test("llms.txt describes industries as sector applications", () => {
    const llms = buildLlmsTxt();
    expect(llms).toContain("Sector workflows and possible software applications");
    expect(llms).toContain("Send an enquiry");
    expect(llms).not.toContain("Book a 30-minute call");
  });
});
