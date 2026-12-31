import type { CSSProperties } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { IndustryRelatedLinks } from "@/components/sections/IndustryRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { industries, type Industry, type IndustryHeading } from "@/data/industries";
import { Check, AlertTriangle, ShieldCheck, ArrowRight, Target, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, serviceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const industry = industries.find((i) => i.slug === params.slug);
    if (!industry) throw notFound();
    return { industry };
  },
  head: ({ loaderData }) => {
    const industry = loaderData?.industry;
    const path = industry ? `/industries/${industry.slug}` : "/industries";
    return {
      meta: [
        { title: industry?.seoTitle ?? "Software by industry | Triodec" },
        { name: "description", content: industry?.seoDescription ?? "" },
        { property: "og:title", content: industry?.seoTitle ?? "Software by industry | Triodec" },
        { property: "og:description", content: industry?.seoDescription ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        {
          "script:ld+json": serviceJsonLd({
            name: industry?.seoTitle?.replace(" | Triodec", "") ?? "Industry software",
            description: industry?.seoDescription ?? "",
            url: absoluteUrl(path),
          }),
        },
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry?.title ?? "Industry", path },
          ]),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">Industry not found</div>
        <Link to="/industries" className="mt-6 inline-block text-primary hover:underline">
          Back to industries
        </Link>
      </div>
    </div>
  ),
  component: IndustryDetail,
});

const alignedColumn = "lg:row-span-full lg:grid lg:grid-rows-subgrid";
const alignedList =
  "mt-6 space-y-3 lg:row-start-3 lg:-row-end-1 lg:mt-3 lg:grid lg:grid-rows-subgrid lg:space-y-0";
const alignedItem =
  "flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft";

function Heading({ heading }: { heading: IndustryHeading }) {
  return <GradientTitle prefix={heading.prefix} accent={heading.accent} />;
}

function IndustryDetail() {
  const { industry } = Route.useLoaderData();
  return (
    <>
      <PageHeader
        eyebrow={industry.label}
        title={<GradientTitle prefix={industry.headlinePrefix} accent={industry.headlineAccent} />}
        lead={industry.long}
        titleClassName="md:text-5xl"
      >
        <Container className="!px-0">
          <Breadcrumbs
            items={[{ label: "Industries", to: "/industries" }, { label: industry.title }]}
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
            <Link to="/industries">All industries</Link>
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {industry.overviewEyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                <GradientTitle
                  prefix={industry.overviewTitlePrefix}
                  accent={industry.overviewTitleAccent}
                />
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/85">{industry.tldr}</p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {industry.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
                {industry.proofNote && (
                  <p>
                    {industry.proofNote.before}{" "}
                    <Link
                      to="/case-studies/$slug"
                      params={{ slug: industry.proofNote.slug }}
                      className="font-medium text-primary hover:underline"
                    >
                      {industry.proofNote.label}
                    </Link>
                    {industry.proofNote.after}
                  </p>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    What it covers
                  </div>
                  <div className="mt-4 space-y-3">
                    {industry.outcomes.map((o: { value: string; label: string }) => (
                      <div
                        key={o.label}
                        className="flex items-baseline justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <span className="font-display text-lg font-semibold text-foreground">
                          {o.value}
                        </span>
                        <span className="text-right text-xs text-muted-foreground">{o.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {industry.regulations && (
                  <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      <ShieldCheck className="size-3.5" />
                      Standards we work to
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {industry.regulations.map((r: string) => (
                        <span
                          key={r}
                          className="rounded-full border border-primary/30 bg-card px-3 py-1 font-mono text-xs text-foreground/85"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <SectionHeading
            eyebrow={industry.challengesEyebrow}
            title={
              <GradientTitle
                prefix={industry.challengesTitlePrefix}
                accent={industry.challengesTitleAccent}
              />
            }
          />
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {industry.challenges.map((challenge: string) => (
              <div
                key={challenge}
                className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                  <AlertTriangle className="size-4" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{challenge}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow={industry.capabilitiesHeading.eyebrow}
            title={<Heading heading={industry.capabilitiesHeading} />}
            lead={industry.capabilitiesHeading.lead}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industry.capabilities.map((item: Industry["capabilities"][number]) => (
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

      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow={industry.processHeading.eyebrow}
            title={<Heading heading={industry.processHeading} />}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {industry.process.map((step: Industry["process"][number]) => (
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

      <section className="py-24">
        <Container>
          <div
            className="grid gap-10 lg:grid-cols-2 lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-y-3"
            style={
              {
                "--rows": Math.max(industry.useCases.length, industry.deliverables.length) + 2,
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
                    {industry.useCasesHeading.eyebrow}
                  </div>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={industry.useCasesHeading} />
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">
                {industry.useCasesHeading.lead}
              </p>
              <ul className={alignedList}>
                {industry.useCases.map((item: string) => (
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
                    {industry.deliverablesHeading.eyebrow}
                  </div>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={industry.deliverablesHeading} />
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">
                {industry.deliverablesHeading.lead}
              </p>
              <ul className={alignedList}>
                {industry.deliverables.map((item: string) => (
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
          <IndustryRelatedLinks lead={industry.related.lead} links={industry.related.links} />
        </Container>
      </section>

      <section className="bg-surface pt-24 pb-8">
        <Container>
          <SectionHeading
            eyebrow={industry.technicalHeading.eyebrow}
            title={<Heading heading={industry.technicalHeading} />}
            lead={industry.technicalHeading.lead}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {industry.technical.map((item: Industry["technical"][number]) => (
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
        </Container>
      </section>

      <FAQ
        items={industry.faqs}
        eyebrow={industry.faqHeading.eyebrow}
        title={<Heading heading={industry.faqHeading} />}
        lead={industry.faqHeading.lead}
        flat
      />

      <CaseStudiesRow
        slugs={industry.projects.slugs}
        eyebrow={industry.projects.eyebrow}
        title={industry.projects.prefix}
        titleAccent={industry.projects.accent}
        lead={industry.projects.lead}
      />
      <CTABanner
        eyebrow={industry.ctaEyebrow}
        title={industry.ctaTitle}
        lead={industry.ctaLead}
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </>
  );
}
