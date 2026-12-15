import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity } from "lucide-react";

type Reliability = {
  value: string;
  label: string;
  arc: number; // 0..1
  tone?: "ok" | "info";
};

const items: Reliability[] = [
  { value: "99.97%", label: "Uptime across managed deployments", arc: 0.9997 },
  { value: "<200ms", label: "Median agent response, p95", arc: 0.82, tone: "info" },
  { value: "24/7", label: "Senior on-call coverage", arc: 1 },
  { value: "0", label: "Critical incidents in the last 90 days", arc: 1 },
];

export function MetricsDial() {
  return (
    <section className="relative py-28 md:py-36">
      <div aria-hidden className="brand-blob-soft -z-10 absolute" style={{ bottom: "-10%", right: "-8%", width: 540, height: 540 }} />
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
              Operational reliability
            </div>
            <h2 className="font-display text-4xl font-semibold leading-[1.0] tracking-[-0.04em] text-foreground sm:text-5xl md:text-6xl">
              Numbers from the systems <span className="text-gradient-brand">we run.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-muted-foreground">
              Aggregate reliability across the AI agents, platforms and managed services Triodec operates today.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="relative mt-16">
            <div aria-hidden className="absolute -inset-x-10 -bottom-10 -top-6 -z-10 rounded-[3rem] bg-primary/10 blur-3xl" />
            <div className="premium-card gradient-border relative rounded-[2.25rem] p-6 md:p-10">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((m, i) => (
                  <ReliabilityCard key={m.label} m={m} delay={i * 0.08} />
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5 text-[11px] text-muted-foreground">
                <span className="font-mono inline-flex items-center gap-2">
                  <Activity className="size-3 text-primary" /> updated continuously · last rolled up 4 min ago
                </span>
                <span className="font-mono">prod · multi-region</span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ReliabilityCard({ m, delay }: { m: Reliability; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const radius = 52;
  const circ = 2 * Math.PI * radius;
  return (
    <div ref={ref} className="relative rounded-2xl border border-border/60 bg-white/70 p-5">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          live
        </div>
        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
      </div>
      <div className="mt-4 flex items-center gap-4">
        <div className="relative size-[120px] shrink-0">
          <svg viewBox="0 0 140 140" className="size-full -rotate-90">
            <circle cx="70" cy="70" r={radius} stroke="var(--color-border)" strokeWidth="8" fill="none" />
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              stroke="url(#relGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              initial={{ strokeDasharray: `0 ${circ}` }}
              animate={inView ? { strokeDasharray: `${m.arc * circ} ${circ}` } : {}}
              transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
            />
            <defs>
              <linearGradient id="relGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#0466C8" />
                <stop offset="100%" stopColor="#7CC4FF" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="font-display text-[22px] font-semibold tracking-[-0.02em] text-foreground">
              {m.value}
            </div>
          </div>
        </div>
        <p className="text-sm leading-snug text-foreground/85">{m.label}</p>
      </div>
    </div>
  );
}
