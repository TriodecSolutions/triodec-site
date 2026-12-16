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
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, faqJsonLd } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";
const questions = [
  {
    q: "How does a first project start?",
    a: "A 30-minute call. We go through how it works today, what's stuck, and what you've already tried. Within a few days you get a short note: a couple of options, the tradeoffs, and what we'd do first.",
  },
  {
    q: "How soon can we start?",
    a: "We can't commit to a start date or a rollout length before the approach is discussed. After you send the enquiry, a team member will reach out. Once the approach is clear, we can share a timeline we can stand behind. A team member will reply within one business day.",
  },
  {
    q: "Who does the work?",
    a: "The team depends on the approach and what we finalize when you connect with our team. The person you speak with stays involved. We don't hand the work to another group after the contract is signed.",
  },
  {
    q: "What does it cost?",
    a: "It depends on the shape of the work. Managed support is a flat rate. A defined project is a fixed price, billed at milestones. A longer build is a monthly retainer with a backlog we agree. We show a phased budget early, and we say so before a change becomes an invoice.",
  },
  {
    q: "Are you tied to one cloud or one model?",
    a: "No. We have shipped on AWS, and Azure. We can change the model later. The recommendation follows your constraints, not a reseller deal.",
  },
  {
    q: "Can you work with our security reviews?",
    a: "Yes. When a project has to pass a review, we can write the diagrams and notes a reviewer asks for. Name a standard only if that project had to meet it.",
  },
  {
    q: "We tried this before and it didn't stick.",
    a: "Usually there was no check on the answers, nobody watching it after launch, and no owner. We treat those as part of the build, and we can stay on so the answers don't get worse over time.",
  },
  {
    q: "Can you work next to our team?",
    a: "Yes. Most projects sit beside an in-house team or another vendor. We write down what we build. At the end, your team can run it.",
  },
  {
    q: "What happens after it goes live?",
    a: "You can take it in-house, or we can stay on. If we stay, that covers monitoring, being on call, updates, and a look every few months at what should change.",
  },
  {
    q: "What if we don't know what we need yet?",
    a: "That's a normal start. We begin with the problem, then a short note: a plan and a small test of the riskiest piece. If you stop there, you keep the notes.",
  },
];

export const Route = createFileRoute("/ai/")({
  head: () => ({
    meta: [
      { title: "Super intelligent. Chatbots, agents, and automation | Triodec" },
      { name: "description", content: "Chatbots, agents, integrations, and automation built on the data and the process you already have. A person stays on the steps that can go wrong." },
      { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
      { property: "og:title", content: "Super intelligent. Triodec" },
      { property: "og:description", content: "Chatbots, agents, and automation built on your own data, with a person on the steps that can go wrong." },
      { property: "og:url", content: absoluteUrl("/ai") },
      { "script:ld+json": faqJsonLd(questions) },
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
        title={<>Super intelligent for work <span className="text-gradient-brand">you already do.</span></>}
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
                  We start with the data you have and the steps people already follow. An answer has to point at your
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
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Answers come from your data, not a generic chat window with your logo.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> We check the answers before anyone relies on them, not after the first bad one.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Cost, speed, and whether the answers are right are numbers you can see.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> We are not tied to one model. We change it when the work or the contract says so.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="font-display text-2xl font-semibold text-foreground">6 wks</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Usual first launch</div>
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
            lead="Start with one problem. The others can wait until people are using the first."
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
      <CaseStudiesRow />
      <FAQ
        items={questions}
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
