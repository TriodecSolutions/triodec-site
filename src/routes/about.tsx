import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Cloud, Code2, Layers, MessagesSquare, Scale, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/case-studies";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

const pageTitle = "About Triodec | Practical software engineering";
const pageDescription =
  "Triodec designs, builds and improves software, web and mobile applications, cloud platforms and AI solutions for new projects and existing systems.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:url", content: absoluteUrl("/about") },
    ],
    links: [canonicalLink("/about")],
  }),
  component: AboutPage,
});

const expectations = [
  {
    icon: MessagesSquare,
    title: "Direct communication",
    description:
      "Speak with the people involved in understanding and delivering the work. We keep conversations clear and make sure project decisions are understood.",
  },
  {
    icon: Scale,
    title: "Practical decisions",
    description:
      "Discuss the problem, possible approaches and trade-offs before committing to a solution.",
  },
  {
    icon: Layers,
    title: "Maintainable delivery",
    description:
      "Get software with clear documentation and a structure that can be understood, maintained and developed further.",
  },
];

const values = [
  {
    n: "01",
    title: "Focus on the problem",
    description:
      "We start by understanding what needs to improve, who the solution is for and what a successful result would look like. That gives us a clearer basis for deciding what to build.",
  },
  {
    n: "02",
    title: "Stay involved",
    description:
      "The people who understand the project should stay close to its development. We keep communication direct and involve the right people in decisions throughout the work.",
  },
  {
    n: "03",
    title: "Recommend what makes sense",
    description:
      "Technology choices should fit the problem, your existing systems and your budget. We explain the options and trade-offs instead of pushing a particular tool or platform.",
  },
  {
    n: "04",
    title: "Build for the long term",
    description:
      "We consider maintainability from the beginning. Code, technical decisions and documentation should be clear enough for your team or another developer to work with later.",
  },
];

const capabilities = [
  {
    icon: Code2,
    title: "Custom software and applications",
    description:
      "Web applications, mobile applications, portals and business platforms designed around the way your organisation works.",
  },
  {
    icon: Cloud,
    title: "Cloud and system integrations",
    description:
      "Cloud infrastructure, application integrations and improvements that help systems work together and remain manageable as requirements change.",
  },
  {
    icon: Sparkles,
    title: "AI and automation",
    description:
      "AI assistants, agents, generative AI applications and process automation for tasks where they can provide practical value.",
  },
];

const steps = [
  {
    n: "01",
    title: "Understand the need",
    description:
      "We learn about the business, the people involved and the problem the project needs to address.",
  },
  {
    n: "02",
    title: "Agree on an approach",
    description:
      "We discuss possible solutions, technical choices, priorities and trade-offs before moving forward.",
  },
  {
    n: "03",
    title: "Build and refine",
    description:
      "We develop the solution, test it and refine it based on feedback and the agreed requirements.",
  },
  {
    n: "04",
    title: "Handover and next steps",
    description:
      "We explain what has been delivered, share the relevant technical information and discuss any ongoing support or improvements that may be needed.",
  },
];

const projects = [
  {
    slug: "f2f",
    summary:
      "A conference booking platform we designed and built, covering sessions, speakers, registration and payment.",
  },
  {
    slug: "bms-portal",
    summary:
      "A portal for contractors and service businesses that brings jobs, schedules, inventory and invoices together.",
  },
  {
    slug: "dacche",
    summary:
      "An application that connects access requests, email approvals and updates to user records in SAP.",
  },
].flatMap(({ slug, summary }) =>
  caseStudies.filter((study) => study.slug === slug).map((study) => ({ study, summary })),
);

function AboutPage() {
  return (
    // Longer headings on this page use a slightly smaller display size.
    <div className="[&_h2.display-section]:text-[length:clamp(32px,4.4vw,60px)] [&_h2.display-section]:leading-[1.05]">
      <PageHeader
        eyebrow="About"
        title={
          <GradientTitle
            prefix="Practical software engineering for"
            accent="real business needs."
          />
        }
        lead="Triodec designs, builds and improves software, web and mobile applications, cloud platforms and AI solutions. We work with businesses at different stages, from developing a new idea to improving the systems they already rely on."
      />

      <section className="pb-8 pt-4 md:pb-12">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Working with Triodec
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              What you can expect from working with us.
            </h2>
          </Reveal>
          <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            {expectations.map((item) => (
              <StaggerItem key={item.title} className="bg-card p-8 md:p-6 lg:p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title={<GradientTitle prefix="How we approach" accent="the work." />}
            lead="Good software work is about more than getting something built. It also matters how decisions are made, how the team works together and what happens after delivery."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevate"
              >
                <div className="flex items-baseline justify-between">
                  <span className="caption-mono text-primary/70">{v.n}</span>
                  <span className="h-px w-16 bg-gradient-to-r from-primary/40 to-transparent" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal className="lg:sticky lg:top-28">
              <div className="editorial-eyebrow mb-5 inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" /> What we do
              </div>
              <h2 className="display-section text-ink-deep">
                <GradientTitle
                  prefix="Software, cloud and AI that solve"
                  accent="practical problems."
                />
              </h2>
              <p className="lede mt-7">
                Every project has a different starting point. Some businesses need a new
                application, while others want to improve an existing platform, connect different
                systems or make better use of their data. Our work covers the software,
                infrastructure and integrations needed to make those solutions useful.
              </p>
            </Reveal>

            <div className="grid gap-5">
              {capabilities.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.05}>
                  <div className="flex flex-col gap-5 rounded-2xl border border-border/70 bg-card/70 p-6 backdrop-blur-sm transition hover:border-primary/30 hover:shadow-soft sm:flex-row md:p-8">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                      <c.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {c.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="How a project runs"
            title={
              <GradientTitle
                prefix="From understanding the need to"
                accent="delivering the solution."
              />
            }
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li
                key={s.n}
                className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
                  {s.n}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title={<GradientTitle prefix="A look at some of" accent="our work." />}
              lead="Different projects bring different challenges. Explore some of the applications, platforms and integrations we've worked on."
            />
            <Link
              to="/case-studies"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              All case studies <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {projects.map(({ study, summary }) => (
              <StaggerItem key={study.slug}>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: study.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    <img
                      src={study.cover}
                      alt={study.coverAlt ?? study.title}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug">
                      {study.title}
                    </h3>
                    <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">
                      {summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                      View project <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABanner
        title="Have something you'd like to build or improve?"
        lead="Tell us what you're working on, what you'd like to change or where you're running into a problem. A short introduction is enough to start a conversation."
        ctaLabel="Talk to our team"
        secondaryLabel="Browse case studies"
        helper=""
      />
    </div>
  );
}
