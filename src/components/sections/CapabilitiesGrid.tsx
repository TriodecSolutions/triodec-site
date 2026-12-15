import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import {
  Code2, Cloud, GitBranch, Brain, Plug, Smartphone, Layers, ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: Code2, title: "Full-stack development", desc: "Customer sites, internal tools, and the APIs between them. Mostly React, Node, and Python.", span: "lg:col-span-7", visual: "fullstack" as const },
  { icon: Cloud, title: "Cloud", desc: "Work on AWS and Azure, for a system that is already in place. We watch the bill.", span: "lg:col-span-5", visual: "cloud" as const },
  { icon: GitBranch, title: "DevOps", desc: "Pipelines and infrastructure as code, so a release is a normal Tuesday instead of an event.", span: "lg:col-span-5", visual: "devops" as const },
  { icon: Brain, title: "Super intelligent", desc: "Chatbots and agents tied to your own data. We measure them before anyone relies on the answers.", span: "lg:col-span-7", visual: "ai" as const },
  { icon: Layers, title: "Platform", desc: "Shared login, deploy, and logging, so product teams stop rebuilding the same pieces.", span: "lg:col-span-4" },
  { icon: Plug, title: "Integrations", desc: "Salesforce, SAP, Workday, ServiceNow, and the custom APIs sitting between them.", span: "lg:col-span-4" },
  { icon: Smartphone, title: "Mobile", desc: "Apps for field staff and customers, including the hours they have no signal.", span: "lg:col-span-4" },
  { icon: ShieldCheck, title: "Security", desc: "Access, secrets, network rules, and the notes a review asks for when a project needs them.", span: "lg:col-span-12", visual: "security" as const },
];

export function CapabilitiesGrid() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer variant="soft" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">What we take on</div>
            <h2 className="display-section mt-5 text-ink-deep">
              The work after
              <br />
              <span className="text-gradient-brand">the demo ships.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              A chatbot is the easy part to show. The job is the data, who can
              see it, how it ships, and who gets called when it breaks.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {items.map((it, i) => (
            <Tile key={it.title} item={it} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Tile({
  item,
  index,
}: {
  item: (typeof items)[number];
  index: number;
}) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: 0.04 * index, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "group relative flex h-full flex-col overflow-hidden rounded-[24px] p-8",
        item.span,
        "surface-floating",
      ].join(" ")}
    >
      <div className="flex items-start justify-between">
        <span className="grid size-10 place-items-center rounded-xl bg-primary/8 text-primary ring-1 ring-primary/15">
          <Icon className="size-5" />
        </span>
        <span className="caption-mono">0{index + 1}</span>
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-ink-deep">
        {item.title}
      </h3>
      <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-ink-deep/65">
        {item.desc}
      </p>
      {item.visual && <EmbeddedVisual kind={item.visual} />}
    </motion.div>
  );
}

function EmbeddedVisual({ kind }: { kind: "fullstack" | "cloud" | "ai" | "security" | "devops" }) {
  if (kind === "devops") {
    const stages = ["commit", "build", "test", "stage", "deploy"];
    return (
      <div className="mt-7 space-y-3">
        <div className="flex items-center gap-2">
          {stages.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.12 }}
                className="grid size-7 place-items-center rounded-full bg-white text-[10px] font-mono font-medium text-primary ring-1 ring-primary/25 shadow-soft"
              >
                {i + 1}
              </motion.div>
              {i < stages.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.18 + i * 0.12 }}
                  className="h-px flex-1 origin-left bg-gradient-to-r from-primary/60 to-primary/15"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-deep/55">
          {stages.map((s) => (
            <span key={s} className="flex-1 text-center">{s}</span>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl border border-[color:var(--border)] bg-white px-3 py-2.5">
          <span className="caption-mono text-ink-deep/55">last deploy</span>
          <span className="font-mono text-[11px] text-ink-deep">main · 2m 14s</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
            green
          </span>
        </div>
        <div className="rounded-xl border border-[color:var(--border)] bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="caption-mono text-ink-deep/55">recent runs</span>
            <span className="font-mono text-[10px] text-emerald-600">28 / 30 green · 2 reverted</span>
          </div>
          <div className="mt-2.5 flex items-end gap-[3px] h-8">
            {[0.6,0.8,0.5,0.9,0.7,1,0.85,0.4,0.95,0.7,0.8,0.65,0.9,0.55,1,0.75,0.85,0.9,0.7,0.95,0.6,0.8,0.5,0.9,0.85,1,0.7,0.9,0.8,0.95].map((h,i) => (
              <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-primary/30 to-primary/70" style={{ height: `${h*100}%` }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-primary/15 bg-primary/[0.04] px-3 py-2.5">
          <div className="flex items-center gap-3 font-mono text-[10.5px] text-ink-deep/75">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" /> prod
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" /> stage
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" /> dev
            </span>
          </div>
          <span className="font-mono text-[10.5px] text-ink-deep/70">prod · stage · dev</span>
        </div>
      </div>
    );
  }
  if (kind === "fullstack") {
    return (
      <div className="mt-8 grid grid-cols-3 gap-2 font-mono text-[10px] text-ink-deep/60">
        {["api/", "lib/", "ui/", "infra/", "jobs/", "tests/"].map((p) => (
          <div key={p} className="rounded-md border border-[color:var(--border)] bg-white px-2 py-1.5">
            <span className="text-primary">{">"} </span>{p}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "cloud") {
    return (
      <svg viewBox="0 0 240 80" className="mt-6 h-20 w-full">
        <defs>
          <linearGradient id="cap-flow" x1="0" x2="1">
            <stop offset="0%" stopColor="#238EE8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#67B7F7" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path d="M 10 60 C 60 20, 120 80, 230 30" fill="none" stroke="url(#cap-flow)" strokeWidth="1.4" className="flow-dash" />
        {[10, 80, 150, 230].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 60 : 30} r="4" fill="#238EE8" />
        ))}
      </svg>
    );
  }
  if (kind === "ai") {
    return (
      <div className="mt-7 grid grid-cols-12 gap-3">
        {/* Prompt panel */}
        <div className="col-span-7 rounded-xl border border-[color:var(--border)] bg-white px-3 py-2.5 font-mono text-[11px] text-ink-deep/80">
          <span className="text-primary">prompt {">"}</span> reconcile invoice #INV-2841 with PO line items
        </div>
        {/* Latency chip */}
        <div className="col-span-5 flex items-center justify-between rounded-xl border border-primary/15 bg-primary/[0.04] px-3 py-2.5">
          <span className="caption-mono text-primary">latency</span>
          <span className="font-mono text-[11px] text-ink-deep">412ms</span>
        </div>

        {/* Reasoning trace */}
        <div className="col-span-12 rounded-xl border border-[color:var(--border)] bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="caption-mono text-ink-deep/55">trace</span>
            <span className="font-mono text-[10px] text-emerald-600">3 tools · 2 sources · 0 escalations</span>
          </div>
          <div className="mt-3 space-y-1.5 font-mono text-[10.5px] text-ink-deep/75">
            {[
              { t: "retrieve", v: "vendor_terms.pdf §4.2", c: "text-primary" },
              { t: "tool", v: "erp.match_lines(po=44213)", c: "text-emerald-600" },
              { t: "verify", v: "delta=$0.00 · within tolerance", c: "text-ink-deep/55" },
              { t: "write", v: "post_journal(je=88471) ✓", c: "text-emerald-600" },
            ].map((r, i) => (
              <motion.div
                key={r.t}
                initial={{ opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                className="flex items-center gap-2"
              >
                <span className={`w-14 text-[10px] uppercase tracking-wider ${r.c}`}>{r.t}</span>
                <span className="h-px flex-1 bg-[color:var(--border)]" />
                <span className="truncate text-ink-deep/85">{r.v}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Eval gauge */}
        <div className="col-span-12 flex items-center gap-3 rounded-xl border border-[color:var(--border)] bg-white px-3 py-2.5">
          <span className="caption-mono text-ink-deep/55">eval</span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-primary/8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "94%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-[#67B7F7]"
            />
          </div>
          <span className="font-mono text-[11px] text-ink-deep">0.94</span>
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
        </div>
      </div>
    );
  }
  if (kind === "security") {
    return (
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {["Access", "Secrets", "Network rules", "Audit logs", "Review notes", "Runbooks"].map((b) => (
          <span key={b} className="caption-mono rounded-full border border-[color:var(--border)] bg-white px-3 py-1 normal-case tracking-wider">
            {b}
          </span>
        ))}
      </div>
    );
  }
  return null;
}
