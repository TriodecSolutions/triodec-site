import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { aiServices } from "../src/data/ai";
import { caseStudies } from "../src/data/case-studies";
import {
  homepageFaqs,
  homepageNamedIndustries,
  homepageProjects,
  homepageSeo,
  homepageServices,
} from "../src/data/homepage";
import { site } from "../src/data/site";
import { buildLlmsTxt } from "../src/lib/generate-public-seo";

const homepageSourceFiles = [
  "src/routes/index.tsx",
  "src/components/sections/Hero.tsx",
  "src/components/sections/CapabilitiesGrid.tsx",
  "src/components/sections/ProblemsGrid.tsx",
  "src/components/sections/AIShowcase.tsx",
  "src/components/sections/TechStack.tsx",
  "src/components/sections/ExperienceEditorial.tsx",
  "src/components/sections/HomeIndustries.tsx",
  "src/components/sections/HomeProjects.tsx",
  "src/components/sections/ProcessTimeline.tsx",
  "src/components/sections/Testimonials.tsx",
  "src/data/homepage.ts",
];

function readSource(path: string) {
  return readFileSync(path, "utf8");
}

describe("homepage content strategy", () => {
  test("publishes the recommended homepage title, description, and H1", () => {
    expect(homepageSeo.title).toBe("Triodec | Custom software, web and mobile apps, and AI");
    expect(homepageSeo.description).toContain("custom software");
    expect(homepageSeo.h1).toBe(
      "Custom software for the product you need and the systems you already run.",
    );
    expect(readSource("src/routes/index.tsx")).toContain("homepageSeo.title");
    expect(readSource("src/components/sections/Hero.tsx")).toContain(
      "Custom software for the product you need",
    );
  });

  test("keeps homepage copy free of retired audience gates and AI naming", () => {
    for (const path of homepageSourceFiles) {
      const source = readSource(path).toLowerCase();
      expect(source).not.toContain("super intelligent");
      expect(source).not.toContain("already have a business");
      expect(source).not.toContain("98%");
    }
  });

  test("drops homepage keywords metadata and FAQ schema matches visible questions", () => {
    const homepageRoute = readSource("src/routes/index.tsx");
    expect(homepageRoute).not.toContain("keywords");
    expect(homepageRoute).toContain("faqJsonLd");
    expect(homepageFaqs.map((item) => item.q)).toEqual([
      "What does Triodec do?",
      "What types of software can you develop?",
      "Can I approach Triodec with only an idea?",
      "Do you work with startups and established businesses?",
      "Can you work with our existing software?",
      "Do you provide AI development?",
      "Can you integrate different business applications?",
      "How does a project start?",
      "Can we get technical advice before committing to development?",
      "Can you support the software after launch?",
      "How do you charge?",
      "How can I start?",
    ]);
  });

  test("features the four public projects named in the strategy", () => {
    expect(homepageProjects.map((project) => project.slug)).toEqual([
      "bms-portal",
      "occasion",
      "ar-workflow",
      "f2f",
    ]);
    for (const project of homepageProjects) {
      expect(caseStudies.some((study) => study.slug === project.slug)).toBe(true);
    }
  });

  test("links named industry examples to existing case studies", () => {
    for (const industryExample of homepageNamedIndustries) {
      expect(caseStudies.some((study) => study.slug === industryExample.slug)).toBe(true);
      if ("extraSlug" in industryExample) {
        expect(caseStudies.some((study) => study.slug === industryExample.extraSlug)).toBe(true);
      }
    }
  });

  test("points service cards at live service routes", () => {
    expect(homepageServices).toHaveLength(6);
    expect(homepageServices.map((service) => service.title)).toContain(
      "AI, agents, and automation",
    );
  });

  test("restores AI as the public service name", () => {
    expect(aiServices.map((service) => service.title)).toEqual([
      "AI Chatbots",
      "AI Agents",
      "AI Integrations",
      "Intelligent Automation",
      "AI Consulting",
      "Generative AI Development",
    ]);
  });

  test("describes Triodec in llms.txt without limiting the audience", () => {
    const llms = buildLlmsTxt();
    expect(llms).toContain(site.description);
    expect(llms).toContain("new products and existing systems");
    expect(llms.toLowerCase()).not.toContain("super intelligent");
    expect(llms).not.toContain("already have customers, staff, and a stack");
    expect(llms).toContain("AI Chatbots");
  });
});
