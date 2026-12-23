import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { industries } from "@/data/industries";
import { Check, AlertTriangle, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { absoluteUrl, canonicalLink, serviceJsonLd } from "@/lib/seo";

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
        { title: `${industry?.title ?? "Industry"} | Triodec` },
        { name: "description", content: industry?.short ?? "" },
        { property: "og:title", content: `${industry?.title ?? ""} | Triodec` },
        { property: "og:description", content: industry?.short ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        {
          "script:ld+json": serviceJsonLd({
            name: `${industry?.title ?? "Industry"} IT services`,
            description: industry?.short ?? "",
            url: absoluteUrl(path),
          }),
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
        <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
          <Link to="/contact">Book a 30-minute call <ArrowRight className="ml-1 size-4" /></Link>
        </Button>
      </PageHeader>

      {/* Overview narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{industry.overviewEyebrow}</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                <GradientTitle prefix={industry.overviewTitlePrefix} accent={industry.overviewTitleAccent} />
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {industry.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">What it covers</div>
                  <div className="mt-4 space-y-3">
                    {industry.outcomes.map((o: { value: string; label: string }) => (
                      <div key={o.label} className="flex items-baseline justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                        <span className="font-display text-lg font-semibold text-foreground">{o.value}</span>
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
                        <span key={r} className="rounded-full border border-primary/30 bg-card px-3 py-1 font-mono text-xs text-foreground/85">{r}</span>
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
          <div className="hidden lg:block">
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <SectionHeading
                className="min-h-[13.5rem]"
                eyebrow={industry.challengesEyebrow}
                title={<GradientTitle prefix={industry.challengesTitlePrefix} accent={industry.challengesTitleAccent} />}
              />
              <SectionHeading
                className="min-h-[13.5rem]"
                eyebrow={industry.solutionsEyebrow}
                title={<GradientTitle prefix={industry.solutionsTitlePrefix} accent={industry.solutionsTitleAccent} />}
              />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {industry.challenges.map((challenge: string, index: number) => (
                <div key={challenge} className="contents">
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                      <AlertTriangle className="size-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/85">{challenge}</span>
                  </div>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                      <Check className="size-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/85">{industry.solutions[index]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-10 lg:hidden">
            <div>
              <SectionHeading
                eyebrow={industry.challengesEyebrow}
                title={<GradientTitle prefix={industry.challengesTitlePrefix} accent={industry.challengesTitleAccent} />}
              />
              <div className="mt-8 space-y-3">
                {industry.challenges.map((challenge: string) => (
                  <div key={challenge} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                      <AlertTriangle className="size-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/85">{challenge}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow={industry.solutionsEyebrow}
                title={<GradientTitle prefix={industry.solutionsTitlePrefix} accent={industry.solutionsTitleAccent} />}
              />
              <div className="mt-8 space-y-3">
                {industry.solutions.map((solution: string) => (
                  <div key={solution} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                      <Check className="size-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground/85">{solution}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABanner
        eyebrow={industry.ctaEyebrow}
        title={industry.ctaTitle}
        lead={industry.ctaLead}
      />
    </>
  );
}
