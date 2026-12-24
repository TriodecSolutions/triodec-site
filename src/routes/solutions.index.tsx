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
      { title: "Solutions. Technology support and development | Triodec" },
      {
        name: "description",
        content:
          "IT support, consulting, security, websites, mobile apps and cloud infrastructure. Start with the service you need today, and bring us in for more as your needs grow.",
      },
      { property: "og:title", content: "Solutions. Triodec" },
      {
        property: "og:description",
        content:
          "Technology support and development, with one team by your side. Start with the service you need today.",
      },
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
        title={
          <>
            Technology support and development,{" "}
            <span className="text-gradient-brand">with one team by your side.</span>
          </>
        }
        lead="From everyday IT support and cloud infrastructure to custom websites, mobile apps and security, we help businesses make better use of technology. Start with the service you need today, and bring us in for more as your needs grow."
      />

      {/* Intro narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How we work</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                A team that understands both the day-to-day{" "}
                <span className="text-gradient-brand">and the bigger picture.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  Technology work doesn't always fit into one category. You might need help resolving an IT
                  issue today and advice on a larger system change tomorrow. We bring support, consulting and
                  development together, so the people helping with your technology can understand how everything
                  fits.
                </p>
                <p>
                  We work with you to understand the problem, agree on an approach and keep you informed as the
                  work progresses. Our aim is to give your team practical support and solutions that are easier
                  to manage over time.
                </p>
                <p>
                  You may be starting a new project, improving a system you already run, or looking for ongoing
                  support. You can begin with one service and involve us in more as your needs grow.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">On every job</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> We start by understanding the problem and the result you need.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Support, advice and development can sit with the same team.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Notes and documentation your team can use later.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Recommendations based on your requirements, not a preference for one vendor.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-2xl font-semibold text-foreground">6</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Kinds of work, one team</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Start with the service you need today. We can help with more as your needs grow.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <SolutionsGrid />
      <VendorTabs />
      <CTABanner
        eyebrow="Let's talk"
        title="Not sure which service you need? Let's talk."
        lead="Tell us a little about your project, the problem you're facing or the support you're looking for. We'll help you understand where to start."
        ctaLabel="Talk to our team"
      />
    </>
  );
}
