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
            You can start with the problem, even without a technical plan. We agree the approach
            first, and share a timeline only after that approach is clear.
          </p>
        </Reveal>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {homepageProcess.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.06}>
              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="relative grid size-12 place-items-center rounded-full bg-white shadow-[0_8px_24px_-12px_rgba(35,142,232,0.45)] ring-1 ring-primary/20">
                    <span className="size-2 rounded-full bg-primary animate-pulse-soft" />
                  </span>
                  <span className="caption-mono">{step.n}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-ink-deep">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-deep/65">{step.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12">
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
