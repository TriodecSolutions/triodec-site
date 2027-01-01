import { describe, expect, test } from "bun:test";
import { aiServices } from "../src/data/ai";
import { caseStudies } from "../src/data/case-studies";
import { industries } from "../src/data/industries";
import { posts } from "../src/data/posts";
import { solutionHubFaqs, solutionHubRelated, solutions } from "../src/data/solutions";
import { vendorCategories } from "../src/data/vendors";
import { buildLlmsTxt } from "../src/lib/generate-public-seo";

const known: Record<string, string[]> = {
  "/ai/$slug": aiServices.map((s) => s.slug),
  "/solutions/$slug": solutions.map((s) => s.slug),
  "/industries/$slug": industries.map((s) => s.slug),
  "/blog/$slug": posts.map((p) => p.slug),
  "/case-studies/$slug": caseStudies.map((c) => c.slug),
};

describe("solutions content", () => {
  test("each page has a distinct search title and matching section lengths", () => {
    const titles = solutions.map((solution) => solution.seoTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const solution of solutions) {
      expect(solution.seoTitle).toContain("| Triodec");
      expect(solution.short.length).toBeLessThanOrEqual(90);
      expect(solution.useCases).toHaveLength(solution.deliverables.length);
      expect(solution.process).toHaveLength(4);
      expect(solution.faqs.length).toBeGreaterThanOrEqual(4);
      expect(solution.technical.length).toBeGreaterThanOrEqual(4);
      expect(solution.projects.slugs.length).toBeGreaterThan(0);
    }
  });

  test("related links and proof point at real pages", () => {
    for (const link of solutionHubRelated.links) {
      expect(known[link.to]).toContain(link.slug);
    }
    for (const solution of solutions) {
      for (const link of solution.related.links) {
        expect(known[link.to]).toContain(link.slug);
      }
      for (const slug of solution.projects?.slugs ?? []) {
        expect(caseStudies.map((study) => study.slug)).toContain(slug);
      }
      if (solution.proofNote) {
        expect(caseStudies.map((study) => study.slug)).toContain(solution.proofNote.slug);
      }
    }
  });

  test("keeps service limits and avoids booking promises", () => {
    const text = JSON.stringify([solutions, solutionHubFaqs]);
    expect(text).toContain("not a support SLA");
    expect(text).toContain("Implementation is a separate decision");
    expect(text).toContain("not a managed security desk");
    expect(text).toContain("not evidence of native mobile delivery");
    expect(text).toContain("AWS and Azure");
    expect(text).not.toMatch(
      /Book a 30-minute call|Schedule consultation|HIPAA|SOC 2|ISO 27001|Google Cloud|penetration testing services/i,
    );
    expect(text).toContain("Flutter is not listed here as delivered experience");
    expect(solutions.find((s) => s.slug === "mobile-development")?.projects.lead).toContain(
      "not evidence of native mobile delivery",
    );
    expect(solutions.find((s) => s.slug === "managed-services")?.projects.lead).toContain(
      "not a managed-support result",
    );
    const platforms = JSON.stringify(vendorCategories);
    expect(platforms).toContain("Amazon Web Services");
    expect(platforms).toContain("Microsoft Azure");
    expect(platforms).toContain("Accounts already in use");
    expect(platforms).toContain("System already in use");
    expect(vendorCategories.find((c) => c.id === "cloud")?.vendors).toHaveLength(3);
    expect(vendorCategories.find((c) => c.id === "web")?.vendors).toHaveLength(3);
    expect(platforms).not.toMatch(/Google Cloud|Flutter|RackSpace|Cisco/i);
    expect(solutions.find((s) => s.slug === "cloud-services")?.stack).toEqual([
      "Amazon Web Services",
      "Microsoft Azure",
    ]);
    expect(solutions.find((s) => s.slug === "web-development")?.stack).toEqual([
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "Django",
      "Ruby on Rails",
    ]);
  });

  test("llms.txt describes solutions as service options", () => {
    const llms = buildLlmsTxt();
    expect(llms).toContain("Build, operate and advise");
    expect(llms).toContain("Managed IT support for monitoring");
    expect(llms).toContain("Send an enquiry");
    expect(llms).not.toContain("Book a 30-minute call");
  });
});
