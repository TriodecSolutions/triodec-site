import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { VendorStack } from "@/components/sections/VendorStack";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { aiServices } from "@/data/ai";
import { faqs } from "@/data/faqs";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, faqJsonLd } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";

export const Route = createFileRoute("/ai/")({
  head: () => ({
    meta: [
      { title: "AI. Chatbots, agents, and automation | Triodec" },
      { name: "description", content: "Chatbots, agents, integrations, and automation built on your data and the process your team follows. A person stays on the steps that can go wrong." },
      { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
      { property: "og:title", content: "AI. Triodec" },
      { name: "twitter:title", content: "AI. Triodec" },
      { property: "og:description", content: "Chatbots, agents, and automation built on your own data, with a person on the steps that can go wrong." },
      { property: "og:url", content: absoluteUrl("/ai") },
      { "script:ld+json": faqJsonLd(faqs) },
      {
        "script:ld+json": breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "AI", path: "/ai" },
        ]),
      },
    ],
    links: [canonicalLink("/ai")],
  }),
  component: AIHub,
});

function AIHub() {
  return (
    <>
      <PageHeader
        eyebrow="AI"
        title={<>AI for the work <span className="text-gradient-brand">you do.</span></>}
        lead="Chatbots, agents, and the automation around them. We start from the data and the process you have. A person stays on the steps that can go wrong."
      >
        <Container className="!px-0"><Breadcrumbs items={[{ label: "AI" }]} /></Container>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
            <Link to="/contact">Book a 30-minute call <ArrowRight className="ml-1 size-4" /></Link>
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
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How we see it</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                The demo is <span className="text-gradient-brand">the easy part.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  The pilot usually works. Then the real questions show up: half a sentence, a missing order number,
                  a case nobody wrote down. If the system invents an answer and someone senior sees it, the project stops.
                </p>
                <p>
                  We start with the data you have and the steps people follow. An answer has to point at your
                  own material. We check a set of real questions before a release. If the system is not sure, a person gets it.
                </p>
                <p>
                  After that you can put it in front of customers, or in front of your own team. We keep looking at what it got wrong.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">What we mean by live</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Answers come from your data and point back to that material.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> We check the answers against real questions before anyone relies on them.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Cost, speed, and whether the answers are right are numbers you can see.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> We are not tied to one model. We change it when the work or the contract says so.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="font-display text-2xl font-semibold text-foreground">Approach</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Agreed before a timeline</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-2xl font-semibold text-foreground">100%</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Actions written to a log</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-2xl font-semibold text-foreground">0</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Commission from vendors</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="The work"
            title={<>Six things <span className="text-gradient-brand">we take on.</span></>}
            lead="Start with one problem. Once your team is using that solution, we can take on the next task."
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {aiServices.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  to="/ai/$slug"
                  params={{ slug: s.slug }}
                  className="group block h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <s.icon className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <VendorStack />
      <CaseStudiesRow slugs={["ar-workflow", "role-agents"]} />
      <FAQ
        items={faqs}
        eyebrow="Questions"
        title={<>Questions we get <span className="text-gradient-brand">before a project.</span></>}
        lead="Timing, cost, security, and what happens after it goes live."
      />
      <CTABanner
        eyebrow="If this is the work"
        title="Send a note about one problem."
        lead="What it is, where it breaks today, and when you need a first version. We reply within a business day."
        ctaLabel="Book a 30-minute call"
      />
    </>
  );
}
