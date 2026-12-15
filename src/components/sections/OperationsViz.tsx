import { motion } from "framer-motion";
import { Activity, Bot, Database, Gauge, GitBranch, Globe, Sparkles, Zap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const agents = [
  { name: "job-runner", status: "Running", tone: "ok" as const, meta: "Example · a job in progress" },
  { name: "support-bot", status: "Running", tone: "ok" as const, meta: "Example · answers from your docs" },
  { name: "deploy", status: "Deploying", tone: "warn" as const, meta: "Example · a release going out" },
  { name: "doc-reader", status: "Idle", tone: "muted" as const, meta: "Example · waiting for the next file" },
  { name: "billing-check", status: "Running", tone: "ok" as const, meta: "Example · a bill being checked" },
];

const tools = [
  { name: "Postgres", icon: Database },
  { name: "Salesforce", icon: Globe },
  { name: "Vector DB", icon: GitBranch },
  { name: "Webhooks", icon: Zap },
];

const events = [
  { t: "Example", txt: "A job finished." },
  { t: "Example", txt: "A deploy went out." },
  { t: "Example", txt: "A question went to a person." },
  { t: "Example", txt: "A release went out in stages." },
  { t: "Example", txt: "One item is waiting for a person." },
];

export function OperationsViz() {
  return (
    <section className="relative overflow-hidden section-arch">
      <div aria-hidden className="absolute inset-0 -z-10 bg-mesh" />
      <div aria-hidden className="brand-blob -z-10" style={{ top: "20%", left: "-8%", width: 540, height: 540 }} />
      <div aria-hidden className="brand-blob-soft -z-10" style={{ bottom: "-10%", right: "-10%", width: 580, height: 580 }} />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
              After launch
            </div>
            <h2 className="display-section mt-5 text-ink-deep">
              What it looks like{" "}
              <span className="text-gradient-brand">once it ships.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              An example of the screen after a system ships: jobs, deploys, and
              a question that needs a person. The numbers here are samples.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="relative mt-16">
            {/* Soft halo under the panel */}
            <div aria-hidden className="absolute -inset-x-10 -bottom-10 -top-6 -z-10 rounded-[3rem] bg-primary/10 blur-3xl" />

            <div className="premium-card gradient-border relative rounded-[2.25rem] p-5 md:p-8">
              {/* Top status bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand text-white shadow-glow">
                    <Sparkles className="size-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Example screen</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Example · Jobs · Deploys · A question for a person</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-1 font-medium text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" /> Example
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2 py-1 font-medium text-primary">
                    <Gauge className="size-3" /> Sample view
                  </span>
                </div>
              </div>

              {/* Three-rail body */}
              <div className="mt-5 grid gap-5 lg:grid-cols-12">
                {/* Left: Agents */}
                <div className="lg:col-span-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Example jobs</div>
                    <span className="text-[10px] text-muted-foreground">Sample</span>
                  </div>
                  <div className="space-y-2">
                    {agents.map((a) => (
                      <div key={a.name} className="rounded-xl border border-border/60 bg-white/70 p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className={[
                                "size-2 rounded-full",
                                a.tone === "ok"
                                  ? "bg-emerald-500 animate-pulse-soft"
                                  : a.tone === "warn"
                                    ? "bg-amber-500 animate-pulse-soft"
                                    : "bg-muted-foreground/40",
                              ].join(" ")}
                            />
                            <span className="font-mono text-xs text-foreground/90">{a.name}</span>
                          </div>
                          <span
                            className={[
                              "rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider",
                              a.tone === "ok"
                                ? "bg-emerald-500/10 text-emerald-700"
                                : a.tone === "warn"
                                  ? "bg-amber-500/10 text-amber-700"
                                  : "bg-muted text-muted-foreground",
                            ].join(" ")}
                          >
                            {a.status}
                          </span>
                        </div>
                        <div className="mt-1.5 font-mono text-[10px] text-muted-foreground">{a.meta}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center: Flow graph */}
                <div className="relative lg:col-span-4">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Example flow</div>
                  <div className="relative h-[340px] overflow-hidden rounded-2xl border border-border/60 bg-gradient-soft">
                    <svg viewBox="0 0 300 340" className="absolute inset-0 h-full w-full">
                      <defs>
                        <linearGradient id="opsFlow" x1="0" x2="1">
                          <stop offset="0%" stopColor="#0466C8" stopOpacity="0.7" />
                          <stop offset="100%" stopColor="#7CC4FF" stopOpacity="0.7" />
                        </linearGradient>
                      </defs>
                      {/* curves between nodes */}
                      <path d="M 50 80 C 120 100, 180 140, 250 110" fill="none" stroke="url(#opsFlow)" strokeWidth="1.6" className="flow-dash" />
                      <path d="M 50 170 C 130 180, 180 220, 250 200" fill="none" stroke="url(#opsFlow)" strokeWidth="1.6" className="flow-dash" />
                      <path d="M 50 260 C 140 240, 180 280, 250 270" fill="none" stroke="url(#opsFlow)" strokeWidth="1.6" className="flow-dash" />
                      <path d="M 250 110 C 220 160, 220 220, 250 270" fill="none" stroke="url(#opsFlow)" strokeWidth="1.2" opacity="0.5" />
                    </svg>

                    {/* Left nodes (agents) */}
                    {[80, 170, 260].map((y, i) => (
                      <motion.div
                        key={y}
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }}
                        className="absolute -translate-y-1/2 rounded-xl border border-primary/20 bg-white px-2 py-1 shadow-soft"
                        style={{ left: 18, top: y }}
                      >
                        <div className="flex items-center gap-1.5">
                          <Bot className="size-3 text-primary" />
                          <span className="font-mono text-[9px] text-foreground/80">agent {i + 1}</span>
                        </div>
                      </motion.div>
                    ))}

                    {/* Right nodes (tools) */}
                    {[110, 200, 270].map((y, i) => {
                      const Icon = tools[i].icon;
                      return (
                        <div
                          key={y}
                          className="absolute -translate-y-1/2 rounded-xl border border-border bg-card px-2 py-1 shadow-soft"
                          style={{ right: 12, top: y }}
                        >
                          <div className="flex items-center gap-1.5">
                            <Icon className="size-3 text-primary" />
                            <span className="font-mono text-[9px] text-foreground/80">{tools[i].name}</span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Center pulsing core */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="grid size-14 place-items-center rounded-2xl bg-gradient-brand text-white shadow-glow"
                      >
                        <Sparkles className="size-5" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Right: Event stream */}
                <div className="lg:col-span-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Example log</div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Activity className="size-3" /> sample
                    </span>
                  </div>
                  <div className="space-y-2">
                    {events.map((e, i) => (
                      <motion.div
                        key={e.t}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="rounded-xl border border-border/60 bg-white/70 px-3 py-2"
                      >
                        <div className="font-mono text-[10px] text-primary">{e.t}</div>
                        <div className="mt-0.5 text-xs text-foreground/85">{e.txt}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 text-[11px] text-muted-foreground">
                <span className="font-mono">Example · Jobs · Deploys · A question for a person</span>
                <span className="inline-flex items-center gap-3">
                  <span><span className="text-foreground font-semibold">Example</span> screen</span>
                  <span><span className="text-foreground font-semibold">Sample</span> view</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
