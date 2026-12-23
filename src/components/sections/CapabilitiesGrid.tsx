import { Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Cloud, Code2, Lightbulb, Plug, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import { homepageServices } from "@/data/homepage";

const icons = {
  "custom-software": Code2,
  mobile: Smartphone,
  ai: Brain,
  cloud: Cloud,
  integrations: Plug,
  consulting: Lightbulb,
} as const;

export function CapabilitiesGrid() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer variant="soft" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">What we build</div>
            <h2 className="display-section mt-5 text-ink-deep">
              Software and engineering help,
              <br />
              <span className="text-gradient-brand">grouped by the work you need done.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              Some projects start with a blank page. Others start with a live system that needs a
              new feature, a cleaner connection, or a more reliable setup. The services below are
              the main ways we help. You can start from the problem, even if you have not chosen a
              technology yet.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {homepageServices.map((item, index) => (
            <Tile key={item.id} item={item} index={index} />
          ))}
        </div>

        <Reveal className="mt-10 max-w-[64ch] text-sm leading-relaxed text-ink-deep/65">
          When a project needs it, we also work on access and security around the software, and on
          support for a live system. Those sit alongside the build. They are not the whole offer.
        </Reveal>

        <Reveal className="mt-8">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Explore solutions
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

function Tile({ item, index }: { item: (typeof homepageServices)[number]; index: number }) {
  const Icon = icons[item.id];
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
      <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-ink-deep/65">{item.desc}</p>
      <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-deep/55">{item.fit}</p>
      {"visual" in item ? <EmbeddedVisual kind={item.visual} /> : null}
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
        <ServiceLink item={item} />
      </div>
    </motion.div>
  );
}

function ServiceLink({ item }: { item: (typeof homepageServices)[number] }) {
  if (item.to === "/ai") {
    return (
      <Link
        to="/ai"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        {item.hrefLabel}
        <ArrowRight className="size-4" />
      </Link>
    );
  }
  if (item.to === "/solutions") {
    return (
      <Link
        to="/solutions"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        {item.hrefLabel}
        <ArrowRight className="size-4" />
      </Link>
    );
  }
  return (
    <>
      <Link
        to="/solutions/$slug"
        params={{ slug: item.slug }}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        {item.hrefLabel}
        <ArrowRight className="size-4" />
      </Link>
      {"extraSlug" in item ? (
        <Link
          to="/solutions/$slug"
          params={{ slug: item.extraSlug }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {item.extraHrefLabel}
          <ArrowRight className="size-4" />
        </Link>
      ) : null}
    </>
  );
}

function EmbeddedVisual({ kind }: { kind: "fullstack" | "cloud" | "ai" }) {
  if (kind === "fullstack") {
    return (
      <div className="mt-8 grid grid-cols-3 gap-2 font-mono text-[10px] text-ink-deep/60">
        {["api/", "lib/", "ui/", "infra/", "jobs/", "tests/"].map((p) => (
          <div
            key={p}
            className="rounded-md border border-[color:var(--border)] bg-white px-2 py-1.5"
          >
            <span className="text-primary">{">"} </span>
            {p}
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
        <path
          d="M 10 60 C 60 20, 120 80, 230 30"
          fill="none"
          stroke="url(#cap-flow)"
          strokeWidth="1.4"
          className="flow-dash"
        />
        {[10, 80, 150, 230].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 60 : 30} r="4" fill="#238EE8" />
        ))}
      </svg>
    );
  }
  return (
    <div className="mt-7 grid grid-cols-12 gap-3">
      <div className="col-span-12 rounded-xl border border-[color:var(--border)] bg-white px-3 py-2.5 font-mono text-[11px] text-ink-deep/80">
        <span className="text-primary">prompt {">"}</span> draft a reply from the invoice record
      </div>
      <div className="col-span-12 rounded-xl border border-[color:var(--border)] bg-white p-3">
        <div className="flex items-center justify-between">
          <span className="caption-mono text-ink-deep/55">trace</span>
          <span className="font-mono text-[10px] text-emerald-600">
            source checked · person reviews
          </span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono text-[10.5px] text-ink-deep/75">
          {[
            { t: "retrieve", v: "invoice record and account notes", c: "text-primary" },
            { t: "draft", v: "follow-up for the team to approve", c: "text-emerald-600" },
            { t: "hold", v: "send waits for a person", c: "text-ink-deep/55" },
          ].map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
              className="flex items-center gap-2"
            >
              <span className={`w-16 text-[10px] uppercase tracking-wider ${r.c}`}>{r.t}</span>
              <span className="h-px flex-1 bg-[color:var(--border)]" />
              <span className="truncate text-ink-deep/85">{r.v}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
