import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolutionsGrid } from "@/components/sections/SolutionsGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { VendorTabs } from "@/components/sections/VendorTabs";
import { SolutionRelatedLinks } from "@/components/sections/SolutionRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { solutionHubFaqs, solutionHubRelated } from "@/data/solutions";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

const title = "Software and IT service options | Triodec";
const description =
  "Compare Triodec services for building software, operating systems and getting a written technology plan. Start with the job, then open the matching service page.";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/solutions") },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        "script:ld+json": breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ]),
      },
    ],
    links: [canonicalLink("/solutions")],
  }),
  component: SolutionsHub,
});

const startPoints = [
  "You need a website, portal, web application or mobile app built.",
  "Day-to-day IT support or a cloud environment needs an owner.",
  "You need a written plan before choosing a platform or a vendor.",
  "An application needs clearer access rules or review notes.",
];

const chooser = [
  {
    title: "Build",
    body: "Web development and mobile development. Use these when the first need is a site, a portal, an application or an app.",
  },
  {
    title: "Operate",
    body: "Managed services and cloud services. Use these when systems need ongoing care, a migration, or a clearer owner for cost.",
  },
  {
    title: "Advise",
    body: "IT consulting and cyber security. Use these when the first need is a written options plan, or application security controls and notes.",
  },
];

function SolutionsHub() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            Technology support and development,{" "}
            <span className="text-gradient-brand">with one team by your side.</span>
          </>
        }
        lead="From everyday IT support and cloud infrastructure to custom websites, mobile apps and security, we help businesses make better use of technology. Start with the service you need today, and bring us in for more as your needs grow."
      >
        <Container className="!px-0">
          <Breadcrumbs items={[{ label: "Solutions" }]} />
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
                How to choose
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Build, operate <span className="text-gradient-brand">or advise.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  Technology work does not always fit into one category. You might need a website
                  built, help running systems you already have, or a written plan before a larger
                  change.
                </p>
                <p>
                  The six pages below cover those jobs. Each one describes the work, the decisions
                  that usually matter, and what a first engagement can include.
                </p>
                <p>
                  AI can sit beside this work when it helps a real task. The AI pages cover
                  chatbots, agents and automation separately.
                </p>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {chooser.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-card p-5 shadow-soft"
                  >
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                ))}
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
                    Service pages
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Each page covers one job: the work, the limits, and the next step.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <SolutionsGrid />
      <section className="pb-8">
        <Container>
          <SolutionRelatedLinks
            lead={solutionHubRelated.lead}
            links={solutionHubRelated.links}
            className="border-t border-border pt-10"
          />
        </Container>
      </section>
      <VendorTabs />
      <CaseStudiesRow
        slugs={["indotech", "occasion"]}
        eyebrow="Related software projects"
        title="Examples of websites"
        titleAccent="and portals."
        lead="Indotech is a public website. Occasion is booking software. They show two kinds of build work. They are not a catalogue of every service on this page."
      />
      <FAQ
        items={solutionHubFaqs}
        eyebrow="FAQ"
        title={
          <>
            Questions about choosing <span className="text-gradient-brand">a service.</span>
          </>
        }
        lead="How to pick a starting point, whether one service is enough, and whether an existing system or AI has to be part of the first conversation."
      />
      <CTABanner
        eyebrow="Start a conversation"
        title="Not sure which service you need?"
        lead="Tell us a little about the work, the problem you are facing or the support you are looking for. We'll reply by email."
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </>
  );
}
