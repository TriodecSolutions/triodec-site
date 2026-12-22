import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolutionsGrid } from "@/components/sections/SolutionsGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { VendorTabs } from "@/components/sections/VendorTabs";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { absoluteUrl, canonicalLink } from "@/lib/seo";
import { keywordMetaContent, keywordsForSolution } from "@/data/keywords";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions. Support, cloud, security, web, and mobile | Triodec" },
      { name: "description", content: "Day-to-day IT support, advice, security, web, mobile, and cloud. A small team, and the same people stay on the work." },
      { property: "og:title", content: "Solutions. Triodec" },
      { property: "og:description", content: "Support, advice, security, web, mobile, and cloud. A small team that stays on the work." },
      { property: "og:url", content: absoluteUrl("/solutions") },
      {
        name: "keywords",
        content: keywordMetaContent([
          ...keywordsForSolution("web-development"),
          ...keywordsForSolution("mobile-development"),
          ...keywordsForSolution("it-consulting-advisory"),
          ...keywordsForSolution("managed-services"),
          ...keywordsForSolution("cloud-services"),
          ...keywordsForSolution("cyber-security"),
        ]),
      },
    ],
    links: [canonicalLink("/solutions")],
  }),
  component: SolutionsHub,
});

function SolutionsHub() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={<>IT work, <span className="text-gradient-brand">from support to the next build.</span></>}
        lead="Support, advice, security, web, mobile, and cloud. Start with the one you need. The same people can take on the rest later."
      />

      {/* Intro narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How a project runs</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                The same people, from <span className="text-gradient-brand">support to the next build.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  Some firms only keep the lights on. Others build something and leave. We do both. The people
                  on your support queue are the ones who can plan a move, tighten security, or add the feature
                  the team has been asking for.
                </p>
                <p>
                  Our in-house team does the work. Notes each week, numbers each month, and a
                  longer look every quarter at what we said we would do. We don't hand the work to another group
                  after the contract is signed.
                </p>
                <p>
                  Start with the one problem. Add the rest when that one is working.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">On every job</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Our in-house team does the work, from the first call through the time we stay on.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Numbers we report against, and a review every quarter.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Notes and runbooks your team can use.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Advice that is not tied to a reseller deal.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-2xl font-semibold text-foreground">6</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Kinds of work, one team</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The approach comes first. A timeline is shared after that. Our in-house team does the work.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <SolutionsGrid />
      <VendorTabs />
      <CTABanner
        eyebrow="If this is the work"
        title="Send a note about the system."
        lead="What it is, what's breaking, and when you need help. We reply within a business day."
      />
    </>
  );
}
