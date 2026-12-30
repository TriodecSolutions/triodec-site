import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { homepageProcess } from "@/data/homepage";

export function ProcessTimeline() {
  return (
    <section className="relative section-arch">
      <Container>
        <Reveal>
          <div className="editorial-eyebrow">How a project runs</div>
          <h2 className="display-section mt-5 max-w-[18ch] text-ink-deep">
            From the first conversation
            <br />
            <span className="text-gradient-brand">to a system you can keep using.</span>
          </h2>
          <p className="lede mt-8">
            You can start with the problem, even if the technical plan is not written yet. We sit
            with how the work happens today, agree the approach, and only then share a timeline.
          </p>
        </Reveal>

        <ol className="relative mt-12 grid gap-x-14 gap-y-8 md:grid-cols-2">
          <span
            aria-hidden
            className="pointer-events-none absolute top-3 bottom-3 left-[0.95rem] w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:hidden"
          />
          {homepageProcess.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.04}>
              <li className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-4">
                <span className="relative z-10 grid size-8 place-items-center rounded-full bg-white font-display text-[11px] font-semibold tracking-[-0.03em] text-primary ring-1 ring-primary/20">
                  {step.n}
                </span>
                <div className="min-w-0 border-b border-[color:var(--border)] pb-7 md:border-b-0 md:pb-0">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-deep">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-deep/65">{step.desc}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            See what happens after you write in
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
