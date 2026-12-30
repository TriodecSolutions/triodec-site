import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { caseStudies, type CaseStudySection } from "@/data/case-studies";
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

function CaseStudySectionBlock({
  section,
  tone,
}: {
  section: CaseStudySection;
  tone: "plain" | "surface";
}) {
  return (
    <section className={tone === "surface" ? "bg-surface py-20" : "py-16"}>
      <Container>
        <Reveal>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{section.eyebrow}</div>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold md:text-4xl">{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Reveal>
        {section.problems?.length ? (
          <Reveal className="mt-10">
            <h3 className="font-display text-xl font-semibold">
              {section.problemsTitle ?? "Problems to solve"}
            </h3>
            <ul className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {section.problems.map((problem) => (
                <li key={problem.title} className="border-l-2 border-primary/30 pl-5">
                  <h4 className="font-display text-base font-semibold">{problem.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {problem.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
        {section.steps?.length ? (
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
            {section.steps.map((step, index) => (
              <StaggerItem key={step.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}
        {section.features?.length ? (
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
            {section.features.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Check className="size-3.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-deep/85">{feature.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}
      </Container>
    </section>
  );
}

function CaseStudyDetail() {
  const { study } = Route.useLoaderData();
  const sections = study.sections ?? [];

  return (
    <>
      <PageHeader
        eyebrow={study.title}
        tags={study.tags}
        title={study.headline}
        lead={study.description}
        titleClassName="md:text-5xl"
      />

      <section className="pb-4 pt-2">
        <Container>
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

      <section className="bg-surface py-16">
        <Container>
          <Stagger className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {study.results.map((r) => (
              <StaggerItem key={r.label}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{r.metric}</div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{r.label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {sections.map((section, index) => (
        <div key={`${section.eyebrow}-${section.title}`}>
          <CaseStudySectionBlock section={section} tone={index % 2 === 0 ? "plain" : "surface"} />
          {index === 1
            ? study.figures?.map((figure) => (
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
              ))
            : null}
        </div>
      ))}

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

      <CTABanner
        eyebrow="Have a project in mind?"
        title="Have a project you'd like to discuss?"
        lead="Tell us what you're trying to build, improve or connect. We'll take a look and help you work out the next step."
        ctaLabel="Talk to our team"
      />
    </>
  );
}
