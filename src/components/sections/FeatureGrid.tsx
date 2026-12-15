import { Container } from "@/components/layout/Container";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { DollarSign, Cpu, Building2, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI built for production",
    desc: "Evals, guardrails and observability from day one. Not bolted on after a demo goes sideways in front of your CFO.",
  },
  {
    icon: DollarSign,
    title: "Honest unit economics",
    desc: "Right-sized teams, model routing and aggressive caching keep token spend and run-rate predictable, even at scale.",
  },
  {
    icon: Building2,
    title: "Veteran in-house engineers",
    desc: "The people on the call are the people writing the code. No offshore handoffs, no junior swap-outs mid-project.",
  },
  {
    icon: TrendingUp,
    title: "Starts small, grows with you",
    desc: "Begin with a focused pilot. Expand into a long-term operating partnership as the wins stack up and trust compounds.",
  },
];

export function FeatureGrid() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div aria-hidden className="brand-blob-soft -z-10" style={{ top: "10%", right: "-10%", width: 560, height: 560 }} />
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Sticky heading rail */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Why Triodec
                </div>
                <h2 className="font-display text-4xl font-semibold leading-[1.0] tracking-[-0.04em] text-foreground sm:text-5xl md:text-6xl">
                  Built for teams
                  <br />
                  that <span className="text-gradient-brand">need it<br />to work.</span>
                </h2>
                <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
                  Four habits we keep, whether it's a one-week prototype or a multi-year operating contract. They're the difference between a demo and a system you can sleep through.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Stacked feature cards */}
          <div className="lg:col-span-7">
            <Stagger className="space-y-5">
              {features.map((f, i) => (
                <StaggerItem key={f.title}>
                  <article className="premium-card group relative rounded-3xl p-7 md:p-9">
                    <div className="flex items-start gap-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                        <f.icon className="size-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                            {f.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
