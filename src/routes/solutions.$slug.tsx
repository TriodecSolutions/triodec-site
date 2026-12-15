import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { solutions } from "@/data/solutions";
import { Check, ArrowRight, Target, Package, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { absoluteUrl, canonicalLink, serviceJsonLd } from "@/lib/seo";
import { keywordMetaContent, keywordsForSolution } from "@/data/keywords";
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
    const keywords = keywordMetaContent(keywordsForSolution(solution?.slug ?? ""));
    return {
      meta: [
        { title: `${solution?.title ?? "Solution"} | Triodec` },
        { name: "description", content: solution?.short ?? "" },
        { name: "keywords", content: keywords },
        { property: "og:title", content: `${solution?.title ?? ""} | Triodec` },
        { property: "og:description", content: solution?.short ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        {
          "script:ld+json": serviceJsonLd({
            name: solution?.title ?? "Solution",
            description: solution?.short ?? "",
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
        <div className="font-display text-5xl font-semibold">Solution not found</div>
        <Link to="/solutions" className="mt-6 inline-block text-primary hover:underline">
          Back to all solutions
        </Link>
      </div>
    </div>
  ),
  component: SolutionDetail,
});

function SolutionDetail() {
  const { solution } = Route.useLoaderData();
  const Icon = solutions.find((s) => s.slug === solution.slug)?.icon ?? Workflow;
  return (
    <>
      <PageHeader
        eyebrow="Solution"
        title={<GradientTitle prefix={solution.titlePrefix} accent={solution.titleAccent} />}
        lead={solution.long}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
            <Link to="/contact">
              Book a 30-minute call <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/solutions">All solutions</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Overview narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">The work</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                What the work <span className="text-gradient-brand">comes down to.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {solution.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">Who does the work</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A small team, and you meet them. The person on the first call stays on the work. We don't hand it to another group after the contract is signed.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {solution.outcomes.map((o: { value: string; label: string }) => (
                    <div key={o.label} className="rounded-xl border border-border bg-surface p-3 text-center">
                      <div className="font-display text-lg font-semibold text-foreground">{o.value}</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground leading-tight">{o.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow="Included"
            title={<>What it <span className="text-gradient-brand">includes.</span></>}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solution.benefits.map((b: { title: string; description: string }) => (
              <div key={b.title} className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  <h4 className="font-display font-semibold">{b.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process — unified hover style */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="The steps"
            title={<>How a project <span className="text-gradient-brand">goes.</span></>}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solution.process.map((p: { step: string; title: string; description: string }) => (
              <div key={p.step} className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{p.step}</div>
                <h4 className="mt-3 font-display text-lg font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Use cases + deliverables */}
      <section className="bg-surface py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                  <Target className="size-4" />
                </span>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">In practice</div>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                Where this <span className="text-gradient-brand">gets used.</span>
              </h3>
              <ul className="mt-6 space-y-3">
                {solution.useCases.map((u: string) => (
                  <li key={u} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{u}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                  <Package className="size-4" />
                </span>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">At the end</div>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                What you <span className="text-gradient-brand">leave with.</span>
              </h3>
              <ul className="mt-6 space-y-3">
                {solution.deliverables.map((d: string) => (
                  <li key={d} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <CaseStudiesRow />
      <CTABanner
        eyebrow="If this is the work"
        title={
          solution.slug === "managed-services"
            ? "Send a note about the tickets."
            : solution.slug === "it-consulting-advisory"
              ? "Send a note about the decision."
              : solution.slug === "cyber-security"
                ? "Send a note about the risk."
                : solution.slug === "web-development"
                  ? "Send a note about the site."
                  : solution.slug === "mobile-development"
                    ? "Send a note about the app."
                    : solution.slug === "cloud-services"
                      ? "Send a note about the cloud."
                      : "Send a note about the work."
        }
        lead={
          solution.slug === "managed-services"
            ? "How many people you support, what keeps breaking, and when you need someone on it. We reply within a business day."
            : solution.slug === "it-consulting-advisory"
              ? "What you're choosing between, who has to sign off, and when you need an answer. We reply within a business day."
              : solution.slug === "cyber-security"
                ? "What needs locking down, who can open it today, and when you need the notes. We reply within a business day."
                : solution.slug === "web-development"
                  ? "What the site has to do, what's slow or stuck, and when you need it. We reply within a business day."
                  : solution.slug === "mobile-development"
                    ? "Which phones it has to run on, what it has to do, and when you need a first build. We reply within a business day."
                    : solution.slug === "cloud-services"
                      ? "Where it runs today, what the bill looks like, and when you want to move. We reply within a business day."
                      : "A short note is enough. What it is, what's in the way, and when you need it. We reply within a business day."
        }
      />
    </>
  );
}
