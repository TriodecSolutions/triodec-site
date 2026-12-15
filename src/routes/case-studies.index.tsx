import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { ArrowUpRight, Check } from "lucide-react";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: [
      { title: "Case studies. Work we can talk about | Triodec" },
      {
        name: "description",
        content: "Products Triodec has shipped. Each page covers what the product does and how we improved it.",
      },
      { property: "og:title", content: "Case studies. Work we can talk about | Triodec" },
      {
        property: "og:description",
        content: "Products Triodec has shipped. Each page covers what the product does and how we improved it.",
      },
      { property: "og:url", content: absoluteUrl("/case-studies") },
    ],
    links: [canonicalLink("/case-studies")],
  }),
  component: CaseStudiesHub,
});

function isOngoing(study: CaseStudy) {
  return study.tags?.includes("Ongoing") ?? false;
}

function StudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      to="/case-studies/$slug"
      params={{ slug: study.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={study.cover}
          alt={study.title}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/10 to-transparent" />
        {study.tags?.length ? (
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
          <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
            {study.category}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">{study.industry}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug">{study.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{study.excerpt}</p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {study.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2">
              <Check className="size-3.5 shrink-0 text-primary" />
              {bullet}
            </li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
          Read the project <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

function CaseStudiesHub() {
  const shippedStudies = caseStudies.filter((study) => !isOngoing(study));
  const ongoingStudies = caseStudies.filter((study) => isOngoing(study));

  return (
    <>
      <PageHeader
        eyebrow="Recent work"
        title={
          <>
            Work we can <span className="text-gradient-brand">talk about.</span>
          </>
        }
        lead="Products already in use. Each page covers what the product does and how we improved it."
      />
      <section className="pb-24">
        <Container>
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shippedStudies.map((study) => (
              <StaggerItem key={study.slug}>
                <StudyCard study={study} />
              </StaggerItem>
            ))}
          </Stagger>
          {ongoingStudies.length ? (
            <div className="mt-24">
              <div className="mb-10 max-w-3xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Ongoing
                </div>
                <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
                  Current <span className="text-gradient-brand">work.</span>
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  These are still running. Each page describes the work as it stands, not a finished result.
                </p>
              </div>
              <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ongoingStudies.map((study) => (
                  <StaggerItem key={study.slug}>
                    <StudyCard study={study} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ) : null}
        </Container>
      </section>
      <CTABanner />
    </>
  );
}
