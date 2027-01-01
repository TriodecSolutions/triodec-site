import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { solutions } from "@/data/solutions";

export function SolutionsGrid({ limit }: { limit?: number }) {
  const items = limit ? solutions.slice(0, limit) : solutions;
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our services"
            title={
              <>
                How we <span className="text-gradient-brand">can help.</span>
              </>
            }
            lead="Whether you need ongoing support, technical advice or a new application, we can help you work out the right next step."
          />
          {limit ? (
            <Link
              to="/solutions"
              className="hidden text-sm font-medium text-primary hover:underline md:inline-flex md:items-center md:gap-1"
            >
              View all solutions <ArrowUpRight className="size-4" />
            </Link>
          ) : null}
        </div>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <StaggerItem key={s.slug}>
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group block h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
