import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";

type Item = {
  year: string;
  title: string;
  desc: string;
  metric?: { value: number; label: string; suffix?: string };
};

const story: Item[] = [
  {
    year: "2022",
    title: "Founded as a focused IT studio",
    desc: "Started in NY serving manufacturing and finance teams who needed senior engineering without the agency overhead.",
    metric: { value: 12, label: "First-year clients", suffix: "+" },
  },
  {
    year: "2023",
    title: "Cloud and platform engineering",
    desc: "Built our AWS and Azure practices, shipped multi-region migrations, and grew the team to 40 engineers across three time zones.",
    metric: { value: 40, label: "Engineers" },
  },
  {
    year: "2024",
    title: "Cyber security and SOC",
    desc: "Stood up our 24/7 security operations practice. MDR, EDR, SOC 2 readiness and compliance for regulated clients.",
    metric: { value: 99, label: "Uptime SLA", suffix: "%" },
  },
  {
    year: "2026",
    title: "AI-native. Agents, copilots, automation",
    desc: "Today, AI is the flagship practice. We design, build and operate production-grade chatbots, agents and intelligent automation alongside the cloud and security backbone that runs them.",
    metric: { value: 1500, label: "Workflows automated", suffix: "+" },
  },
];

export function StoryTimeline() {
  return (
    <section className="bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our story"
          title={<>From IT studio to <span className="text-gradient-brand">AI-native</span> partner.</>}
          lead="Four years of compounding engineering depth. The same team, more capability."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <motion.div
            aria-hidden
            className="absolute left-4 top-0 w-px origin-top bg-gradient-to-b from-primary via-primary/40 to-transparent md:left-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: "100%" }}
          />

          <div className="space-y-12 md:space-y-20">
            {story.map((s, i) => (
              <Reveal
                key={s.year}
                delay={i * 0.08}
                className={[
                  "relative md:grid md:grid-cols-2 md:gap-10",
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-last md:[&>div:first-child]:text-right",
                ].join(" ")}
              >
                <div className="pl-12 md:pl-0 md:pr-10">
                  <div className="absolute left-4 top-1.5 -ml-1.5 size-3 rounded-full bg-primary ring-4 ring-surface md:left-1/2 md:-ml-1.5" />
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {s.year}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
                <div className="mt-6 pl-12 md:mt-0 md:pl-0">
                  {s.metric && (
                    <div className="inline-block rounded-2xl border border-border bg-card p-6 shadow-soft">
                      <div className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                        <CountUp to={s.metric.value} suffix={s.metric.suffix} />
                      </div>
                      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {s.metric.label}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
