import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * EraScrubber — the hero artifact.
 *
 * A horizontal rail with five chapters of Triodec's craft (1999 → now).
 * Drag the handle, click a year, or use ←/→. The right-hand stage
 * morphs into a contemporary diagram for that era — terminal, web stack,
 * cloud topology, data pipeline, AI agent graph.
 *
 * It is the 25 years, made tangible.
 */

type Era = {
  year: string;
  label: string;
  chapter: string;
  headline: string;
  blurb: string;
  shipped: string[];
  kind: "mainframe" | "web" | "cloud" | "data" | "ai";
};

const ERAS: Era[] = [
  {
    year: "1999",
    label: "Mainframe & enterprise Java",
    chapter: "I",
    headline: "Banking core, batch settlement, identity at scale.",
    blurb: "Cobol jobs, JEE app servers, nightly windows. Where 'uptime' became muscle memory.",
    shipped: ["JCL batch", "EJB 2.x", "Oracle 8i", "LDAP", "MQ Series"],
    kind: "mainframe",
  },
  {
    year: "2006",
    label: "The web platform era",
    chapter: "II",
    headline: "SOA → APIs → microservices.",
    blurb: "Latency, queues, retries, and the first taste of distributed failure.",
    shipped: ["Spring", "REST", "RabbitMQ", "Memcached", "MySQL"],
    kind: "web",
  },
  {
    year: "2014",
    label: "Cloud, containers, SRE",
    chapter: "III",
    headline: "Multi-region, observability, on-call discipline.",
    blurb: "Containers everywhere. SLOs replaced gut-feel. Postmortems became a craft.",
    shipped: ["AWS", "Kubernetes", "Terraform", "Prometheus", "Istio"],
    kind: "cloud",
  },
  {
    year: "2020",
    label: "Data & MLOps",
    chapter: "IV",
    headline: "Warehouses, feature stores, evals, governance.",
    blurb: "Data became a product. Pipelines got versioned. Models got tested.",
    shipped: ["dbt", "Snowflake", "Airflow", "Feast", "MLflow"],
    kind: "data",
  },
  {
    year: "2024",
    label: "AI systems in production",
    chapter: "V",
    headline: "Agents, retrieval, tools — engineered to be operated.",
    blurb: "Same instinct for architecture, applied to LLMs. Evals. Guardrails. Traces.",
    shipped: ["LLM agents", "RAG", "Vector DBs", "Eval harness", "Tool routing"],
    kind: "ai",
  },
];

export function EraScrubber() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(ERAS.length - 1);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = railRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const next = Math.round(t * (ERAS.length - 1));
    setIdx(next);
    setHasInteracted(true);
  }, []);

  // Auto-cycle until first interaction so users see it move
  useEffect(() => {
    if (reduce || hasInteracted) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % ERAS.length);
    }, 2400);
    return () => clearInterval(id);
  }, [reduce, hasInteracted]);

  // Pointer drag
  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => setFromClientX(e.clientX);
    const up = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging, setFromClientX]);

  const era = ERAS[idx];
  const pct = (idx / (ERAS.length - 1)) * 100;

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(4,102,200,0.35)] backdrop-blur-md md:p-8">
      {/* meta strip */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 caption-mono text-ink-deep/55">
          <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
          drag the handle · or tap a year
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-deep/40">
          fig. 01 · 25 years, scrubbable
        </div>
      </div>

      {/* STAGE — morphs per era */}
      <div className="relative h-[260px] overflow-hidden rounded-2xl border border-primary/10 bg-[linear-gradient(180deg,#f7faff_0%,#eef4fc_100%)]">
        {/* blueprint grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(4,102,200,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(4,102,200,0.07) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* era label, top-left of stage */}
        <div className="absolute left-5 top-4 z-10 flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold tracking-tight text-ink-deep tabular-nums md:text-4xl">
            {era.year}
          </span>
          <span className="caption-mono text-primary">ch. {era.chapter}</span>
        </div>
        {/* shipped chips, top-right */}
        <div className="absolute right-5 top-4 z-10 hidden max-w-[60%] flex-wrap justify-end gap-1.5 md:flex">
          {era.shipped.map((s) => (
            <motion.span
              key={`${era.year}-${s}`}
              initial={reduce ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-full border border-primary/15 bg-white/80 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-deep/65"
            >
              {s}
            </motion.span>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={era.kind}
            initial={reduce ? false : { opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, scale: 1.02, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid place-items-center"
          >
            <EraStage kind={era.kind} />
          </motion.div>
        </AnimatePresence>

        {/* stage caption, bottom */}
        <div className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-4">
          <div>
            <div className="font-display text-base font-semibold text-ink-deep md:text-lg">
              {era.label}
            </div>
            <div className="mt-0.5 max-w-[42ch] text-xs text-ink-deep/65 md:text-[13px]">
              {era.headline}
            </div>
          </div>
        </div>
      </div>

      {/* SCRUBBER RAIL */}
      <div className="mt-7">
        <div
          ref={railRef}
          role="slider"
          aria-label="Era scrubber"
          aria-valuemin={0}
          aria-valuemax={ERAS.length - 1}
          aria-valuenow={idx}
          aria-valuetext={`${era.year} — ${era.label}`}
          tabIndex={0}
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setDragging(true);
            setFromClientX(e.clientX);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              setIdx((i) => Math.min(ERAS.length - 1, i + 1));
              setHasInteracted(true);
            } else if (e.key === "ArrowLeft") {
              setIdx((i) => Math.max(0, i - 1));
              setHasInteracted(true);
            }
          }}
          className="relative h-14 cursor-grab touch-none select-none rounded-full border border-primary/15 bg-[color:var(--surface-soft)] px-3 active:cursor-grabbing"
        >
          {/* progress fill */}
          <div className="pointer-events-none absolute inset-y-2 left-2 rounded-full bg-primary/8" style={{ right: 8 }} />
          <motion.div
            className="pointer-events-none absolute inset-y-2 left-2 rounded-full bg-gradient-to-r from-primary/40 to-primary"
            animate={{ width: `calc(${pct}% )` }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            style={{ maxWidth: "calc(100% - 16px)" }}
          />

          {/* tick marks (year labels) */}
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
            {ERAS.map((e, i) => {
              const active = i === idx;
              return (
                <button
                  key={e.year}
                  type="button"
                  onClick={() => {
                    setIdx(i);
                    setHasInteracted(true);
                  }}
                  className="group relative z-10 flex flex-col items-center gap-1 px-2"
                  aria-label={`Jump to ${e.year}`}
                >
                  <span
                    className={[
                      "size-2 rounded-full transition",
                      active ? "bg-primary scale-150 shadow-[0_0_0_4px_rgba(4,102,200,0.18)]" : "bg-ink-deep/25 group-hover:bg-primary/60",
                    ].join(" ")}
                  />
                  <span
                    className={[
                      "font-mono text-[10px] tabular-nums tracking-wider transition",
                      active ? "text-primary font-semibold" : "text-ink-deep/45 group-hover:text-ink-deep/70",
                    ].join(" ")}
                  >
                    {e.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* draggable handle */}
          <motion.div
            className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            animate={{ left: `calc(${pct}% * (100% - 16px) / 100% + 8px)` }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="relative">
              <div className="absolute inset-0 -m-2 rounded-full bg-primary/20 blur-md" />
              <div className="relative grid size-9 place-items-center rounded-full border border-primary/40 bg-white shadow-[0_8px_24px_-6px_rgba(4,102,200,0.45)]">
                <div className="size-2.5 rounded-full bg-primary" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* blurb under rail */}
        <div className="mt-4 min-h-[36px] text-sm text-ink-deep/65">
          <AnimatePresence mode="wait">
            <motion.p
              key={era.year}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
            >
              {era.blurb}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- stages -------------------------------- */

function EraStage({ kind }: { kind: Era["kind"] }) {
  if (kind === "mainframe") return <MainframeStage />;
  if (kind === "web") return <WebStage />;
  if (kind === "cloud") return <CloudStage />;
  if (kind === "data") return <DataStage />;
  return <AIStage />;
}

function MainframeStage() {
  const lines = [
    "$ JOB SETTLE.NIGHTLY  CLASS=A  MSGCLASS=H",
    "//STEP01 EXEC PGM=SETTLE   REGION=64M",
    "//SYSIN   DD *",
    "  POST 19,482,113 TXNS  ✓",
    "  RECON DELTA=$0.00     ✓",
    "//END",
  ];
  return (
    <div className="mx-8 w-full max-w-[520px] rounded-lg border border-emerald-700/30 bg-[#0a1410] p-4 font-mono text-[11px] leading-relaxed text-emerald-300 shadow-inner">
      {lines.map((l, i) => (
        <motion.div
          key={l}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.06 * i }}
        >
          {l}
        </motion.div>
      ))}
      <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-emerald-300 align-middle" />
    </div>
  );
}

function WebStage() {
  return (
    <svg viewBox="0 0 520 200" className="mx-8 w-full max-w-[560px]">
      <defs>
        <marker id="arrW" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#0466C8" />
        </marker>
      </defs>
      {[
        { x: 20, label: "Browser" },
        { x: 170, label: "Web Tier" },
        { x: 320, label: "Service Bus" },
        { x: 460, label: "DB" },
      ].map((n, i) => (
        <g key={n.label}>
          <motion.rect
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            x={n.x - 30} y={80} width={60} height={40} rx={6}
            fill="#fff" stroke="#0466C8" strokeWidth="1.2"
          />
          <text x={n.x} y={104} textAnchor="middle" fontSize="10" fill="#02124E" fontFamily="monospace">{n.label}</text>
        </g>
      ))}
      {[[50, 140], [200, 290], [350, 430]].map(([a, b], i) => (
        <motion.line
          key={i}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
          x1={a} y1={100} x2={b} y2={100} stroke="#0466C8" strokeWidth="1.2" markerEnd="url(#arrW)"
        />
      ))}
      <text x={260} y={50} textAnchor="middle" fontSize="9" fill="#02124E" fontFamily="monospace" opacity="0.55">REST · JSON · 3-tier</text>
    </svg>
  );
}

function CloudStage() {
  const regions = [
    { x: 90, y: 110, label: "us-east" },
    { x: 260, y: 70, label: "eu-west" },
    { x: 430, y: 130, label: "ap-south" },
  ];
  return (
    <svg viewBox="0 0 520 220" className="mx-8 w-full max-w-[560px]">
      <defs>
        <radialGradient id="reg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0466C8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {regions.map((r) => (
        <circle key={r.label} cx={r.x} cy={r.y} r={60} fill="url(#reg)" />
      ))}
      {regions.map((r, i) => (
        <g key={r.label}>
          {[-1, 0, 1].map((dx) => (
            <motion.rect
              key={dx}
              initial={{ opacity: 0, y: r.y - 4 }}
              animate={{ opacity: 1, y: r.y - 8 }}
              transition={{ delay: 0.1 * i + 0.05 * (dx + 1) }}
              x={r.x + dx * 18 - 7} width={14} height={16} rx={2}
              fill="#fff" stroke="#0466C8" strokeWidth="1"
            />
          ))}
          <text x={r.x} y={r.y + 28} textAnchor="middle" fontSize="9.5" fill="#02124E" fontFamily="monospace">{r.label}</text>
        </g>
      ))}
      {/* mesh lines */}
      {[[0,1],[1,2],[0,2]].map(([a,b],i) => (
        <motion.line
          key={i}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
          x1={regions[a].x} y1={regions[a].y} x2={regions[b].x} y2={regions[b].y}
          stroke="#0466C8" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.55"
        />
      ))}
      <text x={260} y={200} textAnchor="middle" fontSize="9" fill="#02124E" fontFamily="monospace" opacity="0.55">k8s · multi-region · SLO 99.95%</text>
    </svg>
  );
}

function DataStage() {
  const nodes = [
    { x: 40, y: 60, label: "src" },
    { x: 40, y: 130, label: "src" },
    { x: 180, y: 95, label: "ingest" },
    { x: 310, y: 60, label: "transform" },
    { x: 310, y: 130, label: "feature" },
    { x: 460, y: 95, label: "warehouse" },
  ];
  const edges: [number, number][] = [[0,2],[1,2],[2,3],[2,4],[3,5],[4,5]];
  return (
    <svg viewBox="0 0 520 200" className="mx-8 w-full max-w-[560px]">
      {edges.map(([a,b], i) => (
        <motion.line
          key={i}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.1 * i, duration: 0.5 }}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="#0466C8" strokeWidth="1.2"
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <motion.circle
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 0.05 * i, type: "spring", stiffness: 260, damping: 18 }}
            cx={n.x} cy={n.y} r={14} fill="#fff" stroke="#0466C8" strokeWidth="1.4"
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          />
          <text x={n.x} y={n.y + 28} textAnchor="middle" fontSize="9" fill="#02124E" fontFamily="monospace">{n.label}</text>
        </g>
      ))}
      <text x={260} y={185} textAnchor="middle" fontSize="9" fill="#02124E" fontFamily="monospace" opacity="0.55">dbt · Airflow · feature store · evals</text>
    </svg>
  );
}

function AIStage() {
  return (
    <svg viewBox="0 0 520 220" className="mx-8 w-full max-w-[560px]">
      <defs>
        <radialGradient id="agentG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0466C8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* central agent */}
      <circle cx={260} cy={110} r={70} fill="url(#agentG)" />
      <motion.circle
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        cx={260} cy={110} r={28} fill="#fff" stroke="#0466C8" strokeWidth="1.6"
        style={{ transformOrigin: "260px 110px" }}
      />
      <text x={260} y={114} textAnchor="middle" fontSize="11" fontWeight="600" fill="#02124E" fontFamily="ui-sans-serif">agent</text>

      {/* satellites */}
      {[
        { x: 80, y: 60, label: "retrieval" },
        { x: 80, y: 170, label: "tools" },
        { x: 440, y: 60, label: "evals" },
        { x: 440, y: 170, label: "guardrails" },
      ].map((s, i) => (
        <g key={s.label}>
          <motion.line
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            x1={260} y1={110} x2={s.x} y2={s.y} stroke="#0466C8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6"
          />
          <motion.rect
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            x={s.x - 38} y={s.y - 12} width={76} height={24} rx={12}
            fill="#fff" stroke="#0466C8" strokeWidth="1.2"
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          />
          <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="10" fill="#02124E" fontFamily="ui-sans-serif">{s.label}</text>
        </g>
      ))}
      <text x={260} y={208} textAnchor="middle" fontSize="9" fill="#02124E" fontFamily="monospace" opacity="0.6">agent · retrieval · tools · evals · guardrails</text>
    </svg>
  );
}
