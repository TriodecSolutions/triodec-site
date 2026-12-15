import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Triodec. Started in 2022" },
      { name: "description", content: "Triodec started in 2022. We build software, cloud platforms, and AI for companies that already have a business." },
      { property: "og:title", content: "About Triodec. Started in 2022" },
      { property: "og:description", content: "Triodec started in 2022. We build software, cloud platforms, and AI for companies that already have a business." },
      { property: "og:url", content: absoluteUrl("/about") },
    ],
    links: [canonicalLink("/about")],
  }),
  component: AboutPage,
});

const values = [
  {
    n: "01",
    title: "The result, not the hours",
    description:
      "We start from the number you'd put in a board note. We check it again at the end.",
  },
  {
    n: "02",
    title: "The same people",
    description:
      "The person on the first call is the person writing the code. The work is not handed to a junior team later.",
  },
  {
    n: "03",
    title: "We don't resell",
    description:
      "We don't resell anything. The recommendation follows your stack and your budget, not a margin.",
  },
  {
    n: "04",
    title: "Still readable later",
    description:
      "Written down, tested, and something you can watch. A new hire on day 200 should still be able to read what we handed over on day 30.",
  },
];

const timeline = [
  { year: "2022", title: "Triodec started", desc: "Started small, on purpose. The work we took was the kind where who does it matters." },
  { year: "2023", title: "Cloud and platform work", desc: "Work on AWS and Azure, for companies that already had a system in place." },
  { year: "2024", title: "Software for work that already runs", desc: "Portals, jobs, stock, bookings, and billing for teams that already run that work." },
  { year: "2025", title: "Products in production", desc: "Business Matrix Solutions, Occasion, AR Workflow, Face to Face, GMS, AAIS, Dacche, Cosmo Chemistry, and Indotech. Systems in use by the teams that run them. Contributions on Solidus and its extensions. A Gmail add-on and Chrome extension for in-house contacts and notes, and a Magento application for a stand-in email and phone." },
  { year: "2026", title: "Super intelligent on top of the platforms", desc: "Chatbots, agents, and automation, on the systems a company already runs." },
];

const operatingNotes = [
  "Small teams. We don't rent you extra people.",
  "A fixed look at the problem before a large commitment.",
  "Every system ships with runbooks and dashboards.",
  "Code, infra and decisions handed back in plain English.",
];

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={<>Started in <span className="text-gradient-brand">2022.</span></>}
        lead="Triodec builds software, cloud platforms, and AI for companies that already have customers, staff, and a stack."
      />
      <StatsStrip />

      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title="Four things we hold to."
            lead="They stay the same from one client to the next."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevate">
                <div className="flex items-baseline justify-between">
                  <span className="caption-mono text-primary/70">{v.n}</span>
                  <span className="h-px w-16 bg-gradient-to-r from-primary/40 to-transparent" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.4fr]">
            <Reveal className="lg:sticky lg:top-28">
              <div className="editorial-eyebrow mb-5 inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" /> Story
              </div>
              <h2 className="display-section text-ink-deep">The story<br />so far.</h2>
              <p className="lede mt-7">
                Triodec started in 2022. The work is software, cloud, and AI for a business that is already running.
              </p>
              <ul className="mt-10 space-y-3 border-t border-border/70 pt-6 text-sm leading-relaxed text-muted-foreground">
                {operatingNotes.map((n) => (
                  <li key={n} className="flex items-center gap-3">
                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="relative">
              <div aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.05}>
                  <div className="relative flex gap-6 pb-10 last:pb-0">
                    <div className="relative z-10 mt-1.5 grid size-6 shrink-0 place-items-center rounded-full bg-white shadow-soft ring-1 ring-border">
                      <span className="size-2 rounded-full bg-gradient-brand" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-border/70 bg-card/70 p-6 backdrop-blur-sm transition hover:border-primary/30 hover:shadow-soft">
                      <div className="caption-mono text-primary">{t.year}</div>
                      <h3 className="mt-2 font-display text-lg font-semibold">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
