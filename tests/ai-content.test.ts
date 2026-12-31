import { describe, expect, test } from "bun:test";
import { aiServices } from "../src/data/ai";
import { caseStudies } from "../src/data/case-studies";
import { faqs } from "../src/data/faqs";
import { industries } from "../src/data/industries";
import { posts } from "../src/data/posts";
import { solutions } from "../src/data/solutions";
import { buildLlmsTxt } from "../src/lib/generate-public-seo";

const known: Record<string, string[]> = {
  "/ai/$slug": aiServices.map((s) => s.slug),
  "/solutions/$slug": solutions.map((s) => s.slug),
  "/industries/$slug": industries.map((s) => s.slug),
  "/blog/$slug": posts.map((p) => p.slug),
};

describe("AI content", () => {
  test("links point at real pages", () => {
    for (const service of aiServices) {
      for (const link of service.related.links) {
        expect(known[link.to]).toContain(link.slug);
      }
      const targets = service.related.links.map((l) => l.to);
      expect(targets).toContain("/solutions/$slug");
      expect(targets).toContain("/industries/$slug");
      for (const slug of service.projects.slugs) {
        expect(caseStudies.map((c) => c.slug)).toContain(slug);
      }
    }
  });

  test("navigation copy fits and headings are distinct", () => {
    for (const service of aiServices) {
      expect(service.short.length).toBeLessThanOrEqual(90);
      expect(service.process).toHaveLength(5);
      // Both lists sit side by side, so they need the same number of rows.
      expect(service.useCases).toHaveLength(service.deliverables.length);
    }
    const headings = aiServices.flatMap((s) =>
      [
        s.overviewHeading,
        s.capabilitiesHeading,
        s.processHeading,
        s.useCasesHeading,
        s.deliverablesHeading,
        s.technicalHeading,
      ].map((h) => `${h.prefix} ${h.accent}`),
    );
    expect(new Set(headings).size).toBe(headings.length);
  });

  test("avoids unverified promises", () => {
    const text = JSON.stringify([aiServices, faqs]);
    expect(text).not.toMatch(/100%|commission|one-click|weekly|quarterly|on-call|guarantee/i);
  });

  test("service pages use the agreed search titles", () => {
    expect(aiServices.map((service) => service.seoTitle)).toEqual([
      "AI Chatbot Development | Triodec",
      "AI Agent Development | Triodec",
      "AI Integration Services | Triodec",
      "Intelligent Automation Services | Triodec",
      "AI Consulting & Advisory | Triodec",
      "Generative AI Development | Triodec",
    ]);
  });

  test("llms.txt still finds the FAQ answers", () => {
    const llms = buildLlmsTxt();
    for (const label of [
      "First step:",
      "Timing:",
      "Who works it:",
      "Pricing shape:",
      "Cloud and models: Not tied",
    ]) {
      expect(llms).toContain(label);
    }
    expect(llms).toContain("Send an enquiry");
    expect(llms).not.toContain("Book a 30-minute call");
  });
});
