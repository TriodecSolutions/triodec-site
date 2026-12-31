import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { IndustryRelatedLinks } from "@/components/sections/IndustryRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { industryHubFaqs, industryHubRelated } from "@/data/industries";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Software by industry | Triodec" },
      {
        name: "description",
        content:
          "See how custom software can support manufacturing, logistics, healthcare administration, financial workflows, consulting and non-profits. These pages describe possible applications.",
      },
      { property: "og:title", content: "Software by industry | Triodec" },
      {
        property: "og:description",
        content:
          "Sector pages for manufacturing, logistics, healthcare administration, financial workflows, consulting and non-profits. They describe typical work, not a client list.",
      },
      { property: "og:url", content: absoluteUrl("/industries") },
      {
        "script:ld+json": breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]),
      },
    ],
    links: [canonicalLink("/industries")],
  }),
  component: IndustriesHub,
});

const startPoints = [
  "You have a new portal, product or internal tool in mind.",
  "An existing application needs improvement.",
  "Systems do not share information, so the same record is typed twice.",
  "The work still lives in spreadsheets, email or a chain of messages.",
];

function IndustriesHub() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title={
          <>
            Software built around the way{" "}
            <span className="text-gradient-brand">your industry works.</span>
          </>
        }
        lead="Every industry has its own processes, challenges and ways of working. We build software that helps bring those moving parts together, whether you're developing a new product, improving an existing system or finding a better way to manage everyday work."
      >
        <Container className="!px-0">
          <Breadcrumbs items={[{ label: "Industries" }]} />
        </Container>
        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90"
          >
            <Link to="/contact">
              Start a conversation <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/case-studies">See recent work</Link>
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                How we help
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Different industries.{" "}
                <span className="text-gradient-brand">Different kinds of work.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  We build custom software, web applications, cloud platforms and AI-powered tools.
                  Some people come with a new product idea. Others have a specific operational
                  problem, an application that needs improvement, or systems that do not share
                  information.
                </p>
                <p>
                  The six pages below look at manufacturing, logistics, healthcare, banks and
                  insurance, consulting, and non-profits. Each one describes the everyday work, the
                  points where that work gets messy, and the kind of software that can help.
                </p>
                <p>
                  These pages describe possible applications. They are not a list of clients in each
                  sector. Named projects are in the case studies, and they are labelled when the
                  work is related rather than a project in that industry.
                </p>
                <p>
                  AI can be part of a project when it helps with a real task. The main job is still
                  software that fits the people using it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Where to start
                  </div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    {startPoints.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-2xl font-semibold text-foreground">6</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Sector pages
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Each page covers the everyday work, the common problems, and the software that
                    can help.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <IndustriesGrid />
      <section className="pb-8">
        <Container>
          <IndustryRelatedLinks
            lead={industryHubRelated.lead}
            links={industryHubRelated.links}
            className="border-t border-border pt-10"
          />
        </Container>
      </section>
      <CaseStudiesRow
        slugs={["bms-portal", "occasion"]}
        eyebrow="Related software projects"
        title="Examples of operational"
        titleAccent="software."
        lead="These projects show related work: jobs and stock for field teams, and booking for classes and events. They are not a catalogue of manufacturing, logistics, healthcare or non-profit clients."
      />
      <FAQ
        items={industryHubFaqs}
        eyebrow="FAQ"
        title={
          <>
            Questions about software <span className="text-gradient-brand">for a sector.</span>
          </>
        }
        lead="What these pages cover, what to send, and whether an existing system or AI has to be part of the first conversation."
      />
      <CTABanner
        eyebrow="Start a conversation"
        title="Tell us what your business needs."
        lead="A short note about the work, the people involved, and what you want the software to do is enough. We'll reply by email."
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </>
  );
}
