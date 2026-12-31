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
      { title: "AI Development & Consulting Services | Triodec" },
      { name: "description", content: "Triodec helps people explore, plan and build practical AI: chatbots, agents, integrations, automation, consulting and custom applications. You can start with an idea, a problem, or an existing product." },
      { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
      { property: "og:title", content: "AI Development & Consulting Services | Triodec" },
      { property: "og:description", content: "Explore, plan and build practical AI with Triodec. Chatbots, agents, integrations, automation, consulting and custom applications, starting from an idea or an existing product." },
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
  "You have an idea for a new product or feature, and want to know if AI belongs in it.",
  "You have a problem, but not yet a solution or a technical plan.",
  "People keep asking similar questions, and the answers can be written down.",
  "A task needs checking, updating or preparing, with approval where it matters.",
  "A process is repeated, or is being designed, and the usual path could be simpler.",
  "Information only needs to move between systems. A standard integration may be enough, without AI.",
];

const principles = [
  { value: "Start", label: "With the idea or problem" },
  { value: "Test", label: "Realistic situations" },
  { value: "Review", label: "A person stays involved" },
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
        title={<>Have an idea for AI? <span className="text-gradient-brand">Or a problem you want to solve?</span></>}
        titleClassName="max-sm:text-[32px] leading-[1.1] md:text-5xl"
        lead="You don't need to have everything figured out. Whether you're exploring an idea, planning a new product or looking for a better way to do something, we can help you work out where AI makes sense and what it would take to build."
      >
        <Container className="!px-0"><Breadcrumbs items={[{ label: "AI" }]} /></Container>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
            <Link to="/contact">Discuss your idea <ArrowRight className="ml-1 size-4" /></Link>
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
                Making an AI idea <span className="text-gradient-brand">work in practice.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  An AI idea can look promising in a demo. The real work starts when people begin using it. What happens
                  when information is missing? Can it handle a question it hasn't seen before? Does it know when to ask
                  someone for help?
                </p>
                <p>
                  These are the things worth thinking about before building. We look at the information available, how
                  the solution should behave and where a person needs to stay involved. We test it against realistic
                  situations before it is relied on.
                </p>
                <p>
                  That can mean using documents, connected systems, or information gathered as part of a new product.
                  We check how the AI responds, including when it is unsure, and agree where a person should review or
                  approve. Quality, speed and running costs are part of the same conversation. After release, we keep
                  an eye on how it behaves. The mix depends on the solution. Not every project needs every one of these
                  pieces.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Where to start</div>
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
            lead="You might want a chatbot, an agent that carries out defined tasks, AI inside an application, help automating repetitive work, advice on where to start, or a custom AI product. Here are the areas where we can help."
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
        title="Software we've built,"
        titleAccent="and AI work we're exploring."
        lead="These examples show product and software engineering work. They are not a catalogue of AI implementations. AR Workflow is in production: AI drafts replies for a person to approve. Role agents is ongoing work we are still developing. Other projects on the site show broader software, integration and automation experience."
      />
      <FAQ
        items={faqs}
        eyebrow="FAQ"
        title={<>Questions worth asking <span className="text-gradient-brand">before starting an AI project.</span></>}
        lead="How projects start, what they cost, how data is handled and what happens after launch."
      />
      <CTABanner
        eyebrow="Start a conversation"
        title="Have something in mind? Let's talk."
        lead="Tell us about your idea, a problem you're trying to solve or something you'd like to explore. You don't need to have all the answers yet. We'll help you work out a sensible next step."
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </div>
  );
}
