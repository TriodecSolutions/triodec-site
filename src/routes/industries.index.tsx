import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Industries. Software for six sectors | Triodec" },
      { name: "description", content: "Six sectors. Software for a business that already runs: jobs, stock, schedules, orders, a portal, bookings, and billing." },
      { property: "og:title", content: "Industries. Software for six sectors | Triodec" },
      { property: "og:description", content: "Six sectors. Software for a business that already runs." },
      { property: "og:url", content: absoluteUrl("/industries") },
    ],
    links: [canonicalLink("/industries")],
  }),
  component: IndustriesHub,
});

function IndustriesHub() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title={<>Six industries. <span className="text-gradient-brand">Software for work that already runs.</span></>}
        lead="Manufacturing, logistics, healthcare, banks, consulting firms, and non-profits. The software fits the work the business already does."
      />

      {/* Intro narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Why it matters</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Software for a business <span className="text-gradient-brand">that already runs.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  These six pages are about the same kind of software. Jobs, stock, and purchasing. Sites, schedules,
                  and orders. A portal, bookings, and billing. The work is already happening. The software has to fit it.
                </p>
                <p>
                  Each page says what that sector usually needs, in plain words: the jobs, the orders, the bookings,
                  or the bills.
                </p>
                <p>
                  Pick a sector. The page says what usually gets in the way, and the kind of software that fits.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">What that looks like</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Jobs, stock, schedules, and orders.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> A portal, bookings, and billing where that is the work.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> A clear record when the business has to pass a review.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> The approach is agreed before a timeline is set.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-2xl font-semibold text-foreground">6</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sectors</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The same kind of software, written for the work each sector already does.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <IndustriesGrid />
      <CTABanner />
    </>
  );
}
