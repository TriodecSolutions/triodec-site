import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Factory, Truck, HeartPulse, Banknote, Briefcase, Heart } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { industries } from "@/data/industries";

const icons = [Factory, Truck, HeartPulse, Banknote, Briefcase, Heart];

export function IndustriesGrid({ limit }: { limit?: number }) {
  const items = limit ? industries.slice(0, limit) : industries;
  return (
    <section className="bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              Industries we{" "}
              <span className="text-gradient-brand">work with.</span>
            </>
          }
          lead="From manufacturing floors to healthcare teams, financial services and growing organisations, we build software around the needs of the people using it."
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={it.slug}>
                <Link
                  to="/industries/$slug"
                  params={{ slug: it.slug }}
                  className="group block h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.card}</p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
