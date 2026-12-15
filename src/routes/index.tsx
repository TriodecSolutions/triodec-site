import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { CapabilitiesGrid } from "@/components/sections/CapabilitiesGrid";
import { AIShowcase } from "@/components/sections/AIShowcase";
import { OperationsViz } from "@/components/sections/OperationsViz";
import { TechStack } from "@/components/sections/TechStack";
import { ExperienceEditorial } from "@/components/sections/ExperienceEditorial";
import { EcosystemMap } from "@/components/sections/EcosystemMap";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";
import { absoluteUrl, canonicalLink } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Triodec. Software, cloud, and super intelligent for teams that already have a business" },
      {
        name: "description",
        content:
          "Triodec is an engineering studio. We build web platforms, internal tools, cloud systems, and AI that has to work inside the business you already run.",
      },
      { property: "og:title", content: "Triodec. Software, cloud, and super intelligent" },
      {
        property: "og:description",
        content:
          "An engineering studio for web platforms, internal tools, cloud, and AI that has to live inside an existing business.",
      },
      { property: "og:url", content: absoluteUrl("/") },
      { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
    ],
    links: [canonicalLink("/")],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CapabilitiesGrid />
      <AIShowcase />
      <TechStack />
      <OperationsViz />
      <ExperienceEditorial />
      <EcosystemMap />
      <CaseStudiesRow />
      <ProcessTimeline />
      <Testimonials />
      <CTABanner />
      
    </>
  );
}
