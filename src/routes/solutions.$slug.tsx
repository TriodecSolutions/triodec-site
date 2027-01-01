import type { CSSProperties } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { SolutionRelatedLinks } from "@/components/sections/SolutionRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { solutions, type Solution, type SolutionHeading } from "@/data/solutions";
import { Check, ArrowRight, Target, Package, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, serviceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const solution = solutions.find((s) => s.slug === params.slug);
    if (!solution) throw notFound();
    const { icon: _icon, ...data } = solution;
    return { solution: data };
  },
  head: ({ loaderData }) => {
    const solution = loaderData?.solution;
    const path = solution ? `/solutions/${solution.slug}` : "/solutions";
    const title = solution?.seoTitle ?? "Software and IT service options | Triodec";
    const description = solution?.seoDescription ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: absoluteUrl(path) },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        {
          "script:ld+json": serviceJsonLd({
            name: solution?.title ?? "Solution",
            description,
            url: absoluteUrl(path),
          }),
        },
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: solution?.title ?? "Solution", path },
          ]),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">Solution not found</div>
        <Link to="/solutions" className="mt-6 inline-block text-primary hover:underline">
          Back to all solutions
        </Link>
      </div>
    </div>
  ),
  component: SolutionDetail,
});

const alignedColumn = "lg:row-span-full lg:grid lg:grid-rows-subgrid";
const alignedList =
  "mt-6 space-y-3 lg:row-start-3 lg:-row-end-1 lg:mt-3 lg:grid lg:grid-rows-subgrid lg:space-y-0";
const alignedItem =
  "flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft";

function Heading({ heading }: { heading: SolutionHeading }) {
  return <GradientTitle prefix={heading.prefix} accent={heading.accent} />;
}

function SolutionDetail() {
  const { solution } = Route.useLoaderData();
  const Icon = solutions.find((s) => s.slug === solution.slug)?.icon ?? Workflow;
  return (
    <>
      <PageHeader
        eyebrow={solution.label}
        title={<GradientTitle prefix={solution.headlinePrefix} accent={solution.headlineAccent} />}
        lead={solution.long}
        titleClassName="md:text-5xl"
      >
        <Container className="!px-0">
          <Breadcrumbs
            items={[{ label: "Solutions", to: "/solutions" }, { label: solution.title }]}
          />
        </Container>
        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90"
          >
            <Link to="/contact">
              Discuss your project <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/solutions">All solutions</Link>
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {solution.overviewHeading.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                <Heading heading={solution.overviewHeading} />
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/85">{solution.tldr}</p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {solution.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
                {solution.proofNote && (
                  <p>
                    {solution.proofNote.before}{" "}
                    <Link
                      to="/case-studies/$slug"
                      params={{ slug: solution.proofNote.slug }}
                      className="font-medium text-primary hover:underline"
                    >
                      {solution.proofNote.label}
                    </Link>
                    {solution.proofNote.after}
                  </p>
                )}
                {solution.methodNote && <p>{solution.methodNote}</p>}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{solution.team.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {solution.team.description}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {solution.outcomes.map((o: { value: string; label: string }) => (
                    <div
                      key={o.label}
                      className="rounded-xl border border-border bg-surface p-3 text-center"
                    >
                      <div className="font-display text-lg font-semibold text-foreground">
                        {o.value}
                      </div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground leading-tight">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow={solution.capabilitiesHeading.eyebrow}
            title={<Heading heading={solution.capabilitiesHeading} />}
            lead={solution.capabilitiesHeading.lead}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solution.capabilities.map((item: Solution["capabilities"][number]) => (
              <div
                key={item.title}
                className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-primary" />
                  <h3 className="font-display font-semibold">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow={solution.processHeading.eyebrow}
            title={<Heading heading={solution.processHeading} />}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solution.process.map((step: Solution["process"][number]) => (
              <div
                key={step.step}
                className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
                  {step.step}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <div
            className="grid gap-10 lg:grid-cols-2 lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-y-3"
            style={
              {
                "--rows": Math.max(solution.useCases.length, solution.deliverables.length) + 2,
              } as CSSProperties
            }
          >
            <Reveal className={alignedColumn}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                    <Target className="size-4" />
                  </span>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {solution.useCasesHeading.eyebrow}
                  </div>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={solution.useCasesHeading} />
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">
                {solution.useCasesHeading.lead}
              </p>
              <ul className={alignedList}>
                {solution.useCases.map((item: string) => (
                  <li key={item} className={alignedItem}>
                    <span className="grid h-6 w-4 shrink-0 place-items-center">
                      <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                    <span className="text-sm leading-6 text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className={alignedColumn}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                    <Package className="size-4" />
                  </span>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {solution.deliverablesHeading.eyebrow}
                  </div>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={solution.deliverablesHeading} />
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">
                {solution.deliverablesHeading.lead}
              </p>
              <ul className={alignedList}>
                {solution.deliverables.map((item: string) => (
                  <li key={item} className={alignedItem}>
                    <span className="grid h-6 w-4 shrink-0 place-items-center">
                      <Check className="size-4 text-primary" />
                    </span>
                    <span className="text-sm leading-6 text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <SolutionRelatedLinks lead={solution.related.lead} links={solution.related.links} />
        </Container>
      </section>

      <section className="pt-24 pb-8">
        <Container>
          <SectionHeading
            eyebrow={solution.technicalHeading.eyebrow}
            title={<Heading heading={solution.technicalHeading} />}
            lead={solution.technicalHeading.lead}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {solution.technical.map((item: Solution["technical"][number]) => (
              <div
                key={item.title}
                className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <h3 className="font-display font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          {solution.stack && solution.stack.length > 0 && (
            <div className="mt-10 border-t border-border pt-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {solution.stackLabel}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {solution.stack.map((item: string) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <FAQ
        items={solution.faqs}
        eyebrow={solution.faqHeading.eyebrow}
        title={<Heading heading={solution.faqHeading} />}
        lead={solution.faqHeading.lead}
        flat
      />

      <CaseStudiesRow
        slugs={solution.projects.slugs}
        eyebrow={solution.projects.eyebrow}
        title={solution.projects.prefix}
        titleAccent={solution.projects.accent}
        lead={solution.projects.lead}
      />
      <CTABanner
        eyebrow={solution.cta.eyebrow}
        title={solution.cta.title}
        lead={solution.cta.lead}
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </>
  );
}
