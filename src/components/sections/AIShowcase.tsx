import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { FlowArcs } from "@/components/system-visuals/FlowArcs";
import { homepageAiTopics } from "@/data/homepage";

export function AIShowcase() {
  return (
    <section className="relative overflow-hidden section-breathe bg-[#FCFDFF]">
      <FlowArcs className="-z-10 opacity-30" density={3} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">AI and automation</div>
            <h2 className="display-section mt-5 text-ink-deep">
              AI for work your team
              <br />
              <span className="text-gradient-brand">already does.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              AI is useful when it sits inside a real process. That might be a support question, an unpaid
              invoice, a document, or a task that moves across several tools. We build that kind of
              use, as part of the wider engineering work.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {homepageAiTopics.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 0.04}>
              <article className="surface-floating flex h-full flex-col rounded-[24px] p-7 md:p-8">
                <div className="caption-mono text-ink-deep/45">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
                  {topic.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-deep/70">{topic.text}</p>
                {"slug" in topic ? (
                  <Link
                    to="/ai/$slug"
                    params={{ slug: topic.slug }}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    {topic.title}
                    <ArrowRight className="size-4" />
                  </Link>
                ) : null}
                {"caseStudySlug" in topic ? (
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: topic.caseStudySlug }}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Read the AR Workflow case study
                    <ArrowRight className="size-4" />
                  </Link>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-5">
          <Link to="/contact" className="cta-pill">
            Discuss an AI or automation use
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/ai"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            See AI services
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
