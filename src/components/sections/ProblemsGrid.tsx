import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import { homepageProblems } from "@/data/homepage";

export function ProblemsGrid() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">Common starting points</div>
            <h2 className="display-section mt-5 max-w-[16ch] text-ink-deep">
              The problems people <span className="text-gradient-brand">usually bring to us.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              Most conversations start with a situation, not a technology. These are common starting
              points.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {homepageProblems.map((problem, index) => (
            <Reveal key={problem.title} delay={index * 0.04}>
              <article className="surface-floating h-full rounded-[24px] p-7 md:p-8">
                <div className="caption-mono text-ink-deep/45">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
                  {problem.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-deep/70">
                  {problem.text}
                </p>
                {"related" in problem ? (
                  <p className="mt-4 text-sm text-ink-deep/55">Related work: {problem.related}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Tell us which of these is closest
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
