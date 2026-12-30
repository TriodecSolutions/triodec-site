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
      { title: "Case studies. A closer look at the work we've done | Triodec" },
      {
        name: "description",
        content:
          "Every project starts with a different need. Here are some examples of the applications, platforms, websites and technical contributions we've worked on.",
      },
      { property: "og:title", content: "Case studies. A closer look at the work we've done | Triodec" },
      {
        property: "og:description",
        content:
          "Every project starts with a different need. Here are some examples of the applications, platforms, websites and technical contributions we've worked on.",
      },
      { property: "og:url", content: absoluteUrl("/case-studies") },
    ],
    links: [canonicalLink("/case-studies")],
  }),
  component: CaseStudiesHub,
});

const productSlugs = ["bms-portal", "occasion", "ar-workflow", "f2f", "gms"];
const platformSlugs = [
  "aais",
  "dacche",
  "cosmo-chemistry",
  "indotech",
  "gmail-addon",
  "magento",
];
const openSourceSlugs = ["solidus"];

function isOngoing(study: CaseStudy) {
  return study.tags?.includes("Ongoing") ?? false;
}

function studiesBySlug(slugs: string[]) {
  return slugs
    .map((slug) => caseStudies.find((study) => study.slug === slug))
    .filter((study): study is CaseStudy => Boolean(study));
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
          View project <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

function StudyGroup({
  title,
  studies,
  className,
}: {
  title: string;
  studies: CaseStudy[];
  className?: string;
}) {
  return (
    <div className={className ?? "mt-20"}>
      <div className="mb-10 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{title}</h2>
      </div>
      <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studies.map((study) => (
          <StaggerItem key={study.slug}>
            <StudyCard study={study} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

function CaseStudiesHub() {
  const productStudies = studiesBySlug(productSlugs);
  const platformStudies = studiesBySlug(platformSlugs);
  const openSourceStudies = studiesBySlug(openSourceSlugs);
  const ongoingStudies = caseStudies.filter((study) => isOngoing(study));

  return (
    <>
      <PageHeader
        eyebrow="Selected projects"
        title={
          <>
            A closer look at the work <span className="text-gradient-brand">we've done.</span>
          </>
        }
        lead="Every project starts with a different need. Some involve building a product from the ground up, while others focus on improving an existing platform, connecting systems or solving a specific business problem. Here are some examples of the work we've been part of."
      />
      <section className="pb-24">
        <Container>
          <p className="mb-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Explore the applications, platforms, websites and technical contributions we've worked on.
          </p>
          <StudyGroup
            className="mt-10"
            title="Business applications and products"
            studies={productStudies}
          />
          <StudyGroup
            title="Websites, integrations and platform work"
            studies={platformStudies}
          />
          <StudyGroup
            title="Open-source contributions"
            studies={openSourceStudies}
          />
          {ongoingStudies.length ? (
            <div className="mt-24">
              <div className="mb-10 max-w-3xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Work in progress
                </div>
                <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
                  What we're working on <span className="text-gradient-brand">now.</span>
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Some projects are still evolving. These pages explain what we're developing, the approach we're taking and where the work stands today.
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
      <CTABanner
        eyebrow="Have a project in mind?"
        title="Have a project you'd like to discuss?"
        lead="Tell us what you're trying to build, improve or connect. We'll take a look and help you work out the next step."
        ctaLabel="Talk to our team"
      />
    </>
  );
}
