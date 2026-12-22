import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Bot, BrainCircuit, Plug, Workflow } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { FlowArcs } from "@/components/system-visuals/FlowArcs";

type Solution = { slug: string; title: string; tag: string; one: string; icon: typeof Bot };

const solutions: Solution[] = [
  { slug: "ai-chatbots", title: "Support chat that closes tickets.", tag: "Conversational", one: "Answers from your own docs. A person takes over when the question gets odd.", icon: Bot },
  { slug: "ai-agents", title: "Agents that do a task, then stop.", tag: "Agentic", one: "They can call your tools. Anything expensive or hard to undo waits for a person.", icon: BrainCircuit },
  { slug: "ai-integrations", title: "Inside the apps your team uses.", tag: "Native", one: "Salesforce, Zendesk, Slack, Notion. Same login your team has today.", icon: Plug },
  { slug: "intelligent-automation", title: "Automation for steps that keep changing.", tag: "Automated", one: "Work that a fixed script usually breaks in the second week.", icon: Workflow },
];

export function AIShowcase() {
  const featured = solutions[0];
  const rest = solutions.slice(1);

  return (
    <section className="relative overflow-hidden section-breathe bg-[#FCFDFF]">
      <FlowArcs className="-z-10 opacity-30" density={3} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">AI work</div>
            <h2 className="display-section mt-5 text-ink-deep">
              Where we usually
              <br />
              <span className="text-gradient-brand">start.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              Start with one problem. Once your team is using that solution,
              we can take on the next task.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          {/* Featured solution */}
          <Reveal className="lg:col-span-7">
            <Link
              to="/ai/$slug"
              params={{ slug: featured.slug }}
              className="group block"
            >
              <div className="surface-floating-lg relative overflow-hidden rounded-[32px] p-8 md:p-12">
                <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/12 blur-3xl" />
                <div className="caption-mono text-primary">01 · {featured.tag}</div>
                <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-ink-deep md:text-[44px] md:leading-[1.05]">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-deep/70">
                  {featured.one}
                </p>

                {/* Layered interface mock */}
                <div className="relative mt-10 grid gap-3">
                  {[
                    { who: "user", t: "How do I refund order #38219?" },
                    { who: "agent", t: "Refunding the order to the original payment method. Customer notified. Ticket closed." },
                  ].map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.18 }}
                      className={[
                        "max-w-[78%] rounded-2xl border px-4 py-3 text-sm",
                        m.who === "user"
                          ? "self-start border-[color:var(--border)] bg-white text-ink-deep/85"
                          : "self-end border-primary/20 bg-primary/8 text-ink-deep",
                      ].join(" ")}
                      style={m.who === "agent" ? { marginLeft: "auto" } : {}}
                    >
                      <div className="caption-mono mb-1 text-primary">{m.who}</div>
                      {m.t}
                    </motion.div>
                  ))}
                  <div className="caption-mono mt-2 inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
                    resolved · 1.4s · confidence 0.96
                  </div>
                </div>

                <div className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Explore chatbots <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Compact secondary list */}
          <div className="lg:col-span-5 lg:pl-2">
            <div className="space-y-2">
              {rest.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal key={s.slug} delay={i * 0.08}>
                    <Link
                      to="/ai/$slug"
                      params={{ slug: s.slug }}
                      className="group flex items-start gap-5 rounded-[22px] border border-transparent p-5 transition hover:border-[color:var(--border)] hover:bg-white"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary ring-1 ring-primary/15">
                        <Icon className="size-5" />
                      </span>
                      <div className="flex-1">
                        <div className="caption-mono text-primary">0{i + 2} · {s.tag}</div>
                        <h4 className="mt-1.5 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-ink-deep transition group-hover:text-primary">
                          {s.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-deep/65">
                          {s.one}
                        </p>
                      </div>
                      <ArrowRight className="mt-2 size-4 text-ink-deep/40 transition group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
