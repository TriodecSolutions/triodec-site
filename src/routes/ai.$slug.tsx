import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Check, Target, Package } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { AIRelatedLinks } from "@/components/sections/AIRelatedLinks";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { aiServices, type AIHeading, type AIService } from "@/data/ai";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";
export const Route = createFileRoute("/ai/$slug")({
  loader: ({ params }) => {
    const service = aiServices.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    const { icon: _icon, ...data } = service;
    return { service: data };
  },
  head: ({ loaderData }) => {
    const service = loaderData?.service;
    const path = service ? `/ai/${service.slug}` : "/ai";
    return {
      meta: [
        { title: service?.seoTitle ?? "AI Development & Consulting Services | Triodec" },
        { name: "description", content: service?.summary ?? "" },
        { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
        { property: "og:title", content: service?.seoTitle ?? "AI Development & Consulting Services | Triodec" },
        { property: "og:description", content: service?.summary ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        {
          "script:ld+json": serviceJsonLd({
            name: service?.title ?? "AI",
            description: service?.summary ?? "",
            url: absoluteUrl(path),
          }),
        },
        ...(service?.faqs?.length ? [{ "script:ld+json": faqJsonLd(service.faqs) }] : []),
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "AI", path: "/ai" },
            { name: service?.title ?? "AI", path },
          ]),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">AI service not found</div>
        <Link to="/ai" className="mt-6 inline-block text-primary hover:underline">
          Back to AI services
        </Link>
      </div>
    </div>
  ),
  component: AIDetail,
});

// On wide screens both columns share one set of rows, so headings and items line up.
const alignedColumn = "lg:row-span-full lg:grid lg:grid-rows-subgrid";
const alignedList = "mt-6 space-y-3 lg:row-start-3 lg:-row-end-1 lg:mt-3 lg:grid lg:grid-rows-subgrid lg:space-y-0";
const alignedItem = "flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft";

function Heading({ heading }: { heading: AIHeading }) {
  return <GradientTitle prefix={heading.prefix} accent={heading.accent} />;
}

function AIDetail() {
  const { service } = Route.useLoaderData();
  const Icon = aiServices.find((s) => s.slug === service.slug)?.icon ?? Bot;
  return (
    // Longer headings on the AI pages use a slightly smaller display size.
    <div className="[&_h2.display-section]:text-[length:clamp(32px,4.4vw,60px)] [&_h2.display-section]:leading-[1.05]">
      <PageHeader
        eyebrow={service.title}
        title={<GradientTitle prefix={service.titlePrefix} accent={service.titleAccent} />}
        titleClassName="max-sm:text-[32px] leading-[1.1] md:text-5xl"
        lead={service.long}
      >
        <Container className="!px-0">
          <Breadcrumbs items={[{ label: "AI", to: "/ai" }, { label: service.title }]} />
        </Container>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
            <Link to="/contact">Discuss your idea <ArrowRight className="ml-1 size-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/ai">All AI services</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Overview narrative + sticky aside */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{service.overviewHeading.eyebrow}</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                <Heading heading={service.overviewHeading} />
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/85">{service.tldr}</p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {service.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{service.team.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.team.description}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                  {service.outcomes.map((o: { value: string; label: string }) => (
                    <div key={o.label} className="min-w-0 rounded-xl border border-border bg-surface px-1.5 py-3 text-center sm:p-3">
                      <div className="font-display text-base font-semibold text-foreground sm:text-lg">{o.value}</div>
                      <div className="mt-1 break-words text-[10px] font-semibold uppercase tracking-wider text-muted-foreground leading-tight">{o.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow={service.capabilitiesHeading.eyebrow}
            title={<Heading heading={service.capabilitiesHeading} />}
            lead={service.capabilitiesHeading.lead}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((b: AIService["capabilities"][number]) => (
              <div key={b.title} className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-primary" />
                  <h4 className="font-display font-semibold">{b.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow={service.processHeading.eyebrow}
            title={<Heading heading={service.processHeading} />}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {service.process.map((p: AIService["process"][number]) => (
              <div key={p.step} className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{p.step}</div>
                <h4 className="mt-3 font-display text-lg font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Use cases + Deliverables grid */}
      <section className="bg-surface py-24">
        <Container>
          <div
            className="grid gap-10 lg:grid-cols-2 lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-y-3"
            style={{ "--rows": Math.max(service.useCases.length, service.deliverables.length) + 2 } as React.CSSProperties}
          >
            <Reveal className={alignedColumn}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                    <Target className="size-4" />
                  </span>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{service.useCasesHeading.eyebrow}</div>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={service.useCasesHeading} />
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">{service.useCasesHeading.lead}</p>
              <ul className={alignedList}>
                {service.useCases.map((u: string) => (
                  <li key={u} className={alignedItem}>
                    <span className="grid h-6 w-4 shrink-0 place-items-center"><span className="size-1.5 rounded-full bg-primary" /></span>
                    <span className="text-sm leading-6 text-foreground/85">{u}</span>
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
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{service.deliverablesHeading.eyebrow}</div>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Heading heading={service.deliverablesHeading} />
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:mt-1">{service.deliverablesHeading.lead}</p>
              <ul className={alignedList}>
                {service.deliverables.map((d: string) => (
                  <li key={d} className={alignedItem}>
                    <span className="grid h-6 w-4 shrink-0 place-items-center"><Check className="size-4 text-primary" /></span>
                    <span className="text-sm leading-6 text-foreground/85">{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <AIRelatedLinks lead={service.related.lead} links={service.related.links} />
        </Container>
      </section>

      {/* Technical approach */}
      <section className="pt-24">
        <Container>
          <SectionHeading
            eyebrow={service.technicalHeading.eyebrow}
            title={<Heading heading={service.technicalHeading} />}
            lead={service.technicalHeading.lead}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {service.technical.map((t: AIService["technical"][number]) => (
              <div key={t.title} className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h3 className="font-display font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-6">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{service.stackLabel}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.stack.map((t: string) => (
                <span key={t} className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground/80">{t}</span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs — reuse the global FAQ component */}
      <FAQ
        items={service.faqs}
        eyebrow={service.faqHeading.eyebrow}
        title={<Heading heading={service.faqHeading} />}
        lead={service.faqHeading.lead}
        flat
      />

      <CaseStudiesRow
        slugs={service.projects.slugs}
        eyebrow={service.projects.eyebrow}
        title={service.projects.prefix}
        titleAccent={service.projects.accent}
        lead={service.projects.lead}
      />
      <CTABanner
        eyebrow={service.cta.eyebrow}
        title={service.cta.title}
        lead={service.cta.lead}
        ctaLabel="Start a conversation"
        helper="Send an enquiry. We'll reply by email. If a conversation would help, we'll suggest a time for a short call."
      />
    </div>
  );
}
