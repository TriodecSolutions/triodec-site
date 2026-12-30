import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { VendorStack } from "@/components/sections/VendorStack";
import { AIRelatedLinks } from "@/components/sections/AIRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { aiServices, type AIRelatedLink } from "@/data/ai";
import { faqs } from "@/data/faqs";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, faqJsonLd } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";

export const Route = createFileRoute("/ai/")({
  head: () => ({
    meta: [
      { title: "AI services: chatbots, agents and automation | Triodec" },
      { name: "description", content: "Triodec helps businesses plan and build practical AI, from chatbots and agents to integrations and automation that work with your data, systems and people." },
      { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
      { property: "og:title", content: "AI services | Triodec" },
      { property: "og:description", content: "Practical AI assistants, automation and custom applications built around your data, systems and people." },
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

const approachPoints = [
  "AI is useful for varied input, such as documents, emails and open questions.",
  "Fixed, predictable steps are often better handled by rules-based automation.",
  "Moving data or adding a missing screen may only need an integration or custom software.",
  "The level of human review depends on the risk involved in each task.",
];

const principles = [
  { value: "Plan", label: "Approach before timeline" },
  { value: "Test", label: "With realistic examples" },
  { value: "Adapt", label: "Improve after launch" },
];

const relatedLinks: AIRelatedLink[] = [
  { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
  { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
  { label: "IT Consulting & Advisory", to: "/solutions/$slug", slug: "it-consulting-advisory" },
  { label: "Industry & Manufacturing", to: "/industries/$slug", slug: "industry-manufacturing" },
  { label: "Banks & Insurance", to: "/industries/$slug", slug: "banks-insurance" },
];

function AIHub() {
  return (
    // Longer headings on the AI pages use a slightly smaller display size.
    <div className="[&_h2.display-section]:text-[length:clamp(32px,4.4vw,60px)] [&_h2.display-section]:leading-[1.05]">
      <PageHeader
        eyebrow="AI services"
        title={<>Make AI useful in the way <span className="text-gradient-brand">your business works.</span></>}
        lead="From AI assistants and intelligent automation to custom AI applications, we help businesses find practical ways to use AI. We work with your data, systems and people to build solutions that address real needs and can be improved over time."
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
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our approach</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                A useful AI solution needs <span className="text-gradient-brand">more than a good demo.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  An AI solution may work well in a demonstration, but real business use brings unexpected questions,
                  incomplete information and situations nobody planned for.
                </p>
                <p>
                  That's why we look beyond the first working version. We learn how the process runs, connect the
                  solution to the right information and test it against realistic examples. We also decide when the
                  system should act, when it should ask for more information and when a person should review or take over.
                </p>
                <p>
                  After launch, we look at how the solution performs and where it needs improvement. The same approach
                  applies if you already have an AI tool that isn't delivering what you hoped.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Choosing the right tool</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    {approachPoints.map((point) => (
                      <li key={point} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> {point}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="grid grid-cols-3 gap-3">
                    {principles.map((item) => (
                      <div key={item.value} className="text-center">
                        <div className="font-display text-2xl font-semibold text-foreground">{item.value}</div>
                        <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</div>
                      </div>
                    ))}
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
            eyebrow="Our services"
            title={<>Find the right place <span className="text-gradient-brand">to start with AI.</span></>}
            lead="AI can help in different ways depending on the problem you're trying to solve. You might need a chatbot that answers questions, an agent that carries out tasks or an application built around a specific use of generative AI. Here are the areas where we can help."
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
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <AIRelatedLinks
            lead="Some problems are better solved with conventional software, and many AI projects need it alongside them. You can also see how we approach software in different industries."
            links={relatedLinks}
          />
        </Container>
      </section>

      <VendorStack />
      <CaseStudiesRow
        slugs={["ar-workflow", "role-agents"]}
        eyebrow="Related software projects"
        title="Software projects built around"
        titleAccent="real business needs."
        lead="In AR Workflow, an invoice follow-up product we worked on, AI drafts replies for the team to approve. Role agents is an ongoing workflow we're developing with AI agents. Both show how AI depends on solid software and integration work."
      />
      <FAQ
        items={faqs}
        eyebrow="FAQ"
        title={<>Questions worth asking <span className="text-gradient-brand">before starting an AI project.</span></>}
        lead="How projects start, what they cost, how data is handled and what happens after launch."
      />
      <CTABanner
        eyebrow="Start a conversation"
        title="Have an AI idea or problem to work through?"
        lead="Tell us what you're trying to build, improve or make easier. You don't need to have the technical details figured out. We'll help you understand the options and decide where to start."
        ctaLabel="Book a 30-minute call"
        helper="We reply within one business day."
      />
    </div>
  );
}
