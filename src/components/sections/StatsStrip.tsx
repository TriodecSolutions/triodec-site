import { Container } from "@/components/layout/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { site } from "@/data/site";

export function StatsStrip() {
  const stats = [
    { value: site.founded, suffix: "", label: "Founded", sub: "When Triodec started", grouped: false },
    { value: 98, suffix: "%", label: "Client satisfaction", sub: "Across engagements", grouped: false },
    { value: 1, suffix: "", label: "Business day", sub: "To a first reply", grouped: true },
  ];

  return (
    <section className="py-20 md:py-24">
      <Container>
        <Reveal className="mb-10 max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            By the numbers
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Since {site.founded}.
          </h2>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
          {stats.map((s) => (
            <StaggerItem key={s.sub} className="bg-card p-8">
              <div className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} grouped={s.grouped} />
              </div>
              <div className="mt-3 text-sm font-semibold text-foreground">{s.label}</div>
              <div className="text-sm text-muted-foreground">{s.sub}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
