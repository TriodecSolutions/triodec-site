import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/case-studies";
import { Check, Quote } from "lucide-react";
import { absoluteUrl, articleJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const study = caseStudies.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    const study = loaderData?.study;
    const path = study ? `/case-studies/${study.slug}` : "/case-studies";
    return {
      meta: [
        { title: `${study?.title ?? "Case study"}. Triodec` },
        { name: "description", content: study?.excerpt ?? "" },
        { property: "og:title", content: `${study?.title ?? ""}. Triodec` },
        { property: "og:description", content: study?.excerpt ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:image", content: study?.cover ?? "" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: study?.cover ?? "" },
        {
          "script:ld+json": articleJsonLd({
            title: study?.title ?? "",
            description: study?.excerpt ?? "",
            url: absoluteUrl(path),
            image: study?.cover,
          }),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">Case study not found</div>
        <Link to="/case-studies" className="mt-6 inline-block text-primary hover:underline">
          ← Back to case studies
        </Link>
      </div>
    </div>
  ),
  component: CaseStudyDetail,
});

function CaseStudyDetail() {
  const { study } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow={study.category} tags={study.tags} title={study.title} lead={study.description} />

      <section className="pb-4 pt-2">
        <Container>
          {/* Match Documents blog detail: 16/9, soft border, soft shadow, centered in container */}
          <Reveal className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-surface shadow-soft">
            <img
              src={study.cover}
              alt={study.coverAlt ?? study.title}
              className="absolute inset-0 size-full object-cover"
            />
          </Reveal>
          {study.coverCaption ? (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{study.coverCaption}</p>
          ) : null}
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            <div className="bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Client</div>
              <div className="mt-2 font-display text-base font-semibold">{study.client}</div>
            </div>
            <div className="bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Industry</div>
              <div className="mt-2 font-display text-base font-semibold">{study.industry}</div>
            </div>
            <div className="bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Status</div>
              <div className="mt-2 font-display text-base font-semibold">{study.duration}</div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">The situation</div>
              <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">What was in the way</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{study.challenge}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">The work</div>
              <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">What we did</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{study.solution}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {study.figures?.map((figure) => (
        <section key={figure.src} className="pb-16">
          <Container>
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-surface shadow-soft">
                <img
                  src={figure.src}
                  alt={figure.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{figure.caption}</p>
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="bg-surface py-20">
        <Container>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">In the product</div>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">What it covers.</h2>
          <Stagger className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {study.results.map((r) => (
              <StaggerItem key={r.label}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{r.metric}</div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{r.label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {study.highlights?.length ? (
            <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
              {study.highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                      <Check className="size-3.5" />
                    </span>
                    <p className="text-sm leading-relaxed text-ink-deep/85">{item}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          ) : null}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Outcomes</div>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">What we improved.</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Beyond the features people use day to day, we tightened how the product is built and run.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
            {study.outcomes.map((item) => (
              <StaggerItem key={item}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-sm leading-relaxed text-ink-deep/85">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {study.quote && (
        <section className="pb-20">
          <Container>
            <Reveal className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
              <Quote className="mx-auto size-8 text-primary/30" />
              <blockquote className="mt-4 font-display text-xl font-medium leading-snug md:text-2xl">
                "{study.quote.text}"
              </blockquote>
              <div className="mt-6 text-sm font-semibold">{study.quote.author}</div>
              <div className="text-xs text-muted-foreground">{study.quote.role}</div>
            </Reveal>
          </Container>
        </section>
      )}

      <CTABanner />
    </>
  );
}
