import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { CapabilitiesGrid } from "@/components/sections/CapabilitiesGrid";
import { ProblemsGrid } from "@/components/sections/ProblemsGrid";
import { AIShowcase } from "@/components/sections/AIShowcase";
import { TechStack } from "@/components/sections/TechStack";
import { ExperienceEditorial } from "@/components/sections/ExperienceEditorial";
import { HomeIndustries } from "@/components/sections/HomeIndustries";
import { HomeProjects } from "@/components/sections/HomeProjects";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";
import { homepageFaqs, homepageSeo } from "@/data/homepage";
import { absoluteUrl, canonicalLink, faqJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homepageSeo.title },
      { name: "description", content: homepageSeo.description },
      { property: "og:title", content: homepageSeo.title },
      { property: "og:description", content: homepageSeo.ogDescription },
      { property: "og:url", content: absoluteUrl("/") },
      { "script:ld+json": faqJsonLd([...homepageFaqs]) },
    ],
    links: [canonicalLink("/")],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesGrid />
      <ProblemsGrid />
      <AIShowcase />
      <TechStack />
      <ExperienceEditorial />
      <HomeIndustries />
      <HomeProjects />
      <ProcessTimeline />
      <Testimonials />
      <FAQ
        items={[...homepageFaqs]}
        eyebrow="Questions"
        title={
          <>
            Answers before you <span className="text-gradient-brand">get in touch.</span>
          </>
        }
        lead="Short answers for a first visit. If your situation is more specific, a note is enough to start."
      />
      <CTABanner
        eyebrow="Start a conversation"
        title="Tell us what you are trying to build or fix."
        lead="A short note is enough. You might have a defined project, an early idea, a live system that needs work, or a question about AI, integrations, or cloud. Say what you know so far. We reply within one business day."
        ctaLabel="Start a conversation"
        secondaryLabel="Browse case studies"
        helper="A technical brief is optional. If you are still exploring, say that too."
      />
    </>
  );
}
