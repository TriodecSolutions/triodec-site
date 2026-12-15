import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { MousePointer2, Zap } from "lucide-react";

/**
 * LiveSystemComposer — an interactive, click-to-assemble production architecture.
 * Visitors toggle modules; the canvas re-wires, KPIs recompute, and a "trace"
 * button fires a packet through the active path. This is the hero's interactive
 * centerpiece — it demonstrates engineering thinking, not a marketing animation.
 */

type ModuleId = "edge" | "gateway" | "agent" | "tools" | "memory" | "warehouse" | "observ";

type Module = {
  id: ModuleId;
  label: string;
  sub: string;
  x: number; // % within canvas
  y: number;
  required?: boolean;
  // contribution to aggregate KPIs
  latency: number;     // ms added at p95
  reliability: number; // 9s contribution (decimal, e.g. 0.0009 = "another 9")
  cost: number;        // arbitrary unit
};

const MODULES: Module[] = [
  { id: "edge",      label: "Edge",        sub: "global pop · waf",          x: 8,  y: 50, required: true,  latency: 18, reliability: 0.0008, cost: 1 },
  { id: "gateway",   label: "Gateway",     sub: "auth · rate · routing",     x: 28, y: 30, required: true,  latency: 22, reliability: 0.0010, cost: 1 },
  { id: "agent",     label: "Agent",       sub: "plan · act · verify",       x: 52, y: 22,                  latency: 140, reliability: 0.0004, cost: 3 },
  { id: "tools",     label: "Tool bus",    sub: "erp · crm · ledger",        x: 76, y: 36,                  latency: 60,  reliability: 0.0006, cost: 2 },
  { id: "memory",    label: "Vector mem",  sub: "retrieval · rerank",        x: 52, y: 62,                  latency: 35,  reliability: 0.0007, cost: 2 },
  { id: "warehouse", label: "Warehouse",   sub: "facts · evals · audit",     x: 76, y: 72,                  latency: 30,  reliability: 0.0007, cost: 2 },
  { id: "observ",    label: "Observability",sub: "traces · slo · alerts",    x: 28, y: 74,                  latency: 0,   reliability: 0.0009, cost: 1 },
];

// directed edges that exist whenever both endpoints are active
const EDGES: [ModuleId, ModuleId][] = [
  ["edge", "gateway"],
  ["gateway", "agent"],
  ["agent", "tools"],
  ["agent", "memory"],
  ["memory", "warehouse"],
  ["tools", "warehouse"],
  ["gateway", "observ"],
  ["agent", "observ"],
];

// trace path used by the "fire a request" button (only segments where both nodes active)
const TRACE_ORDER: ModuleId[] = ["edge", "gateway", "agent", "memory", "tools", "warehouse"];

export function LiveSystemComposer() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Set<ModuleId>>(
    new Set(["edge", "gateway", "agent", "memory", "tools", "warehouse", "observ"]),
  );
  const [tracing, setTracing] = useState(false);
  const [traceStep, setTraceStep] = useState(-1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const traceTimer = useRef<number | null>(null);

  const toggle = (id: ModuleId) => {
    const m = MODULES.find((x) => x.id === id)!;
    if (m.required) return;
    setHasInteracted(true);
    setActive((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // compute KPIs from active set
  const kpis = useMemo(() => {
    const list = MODULES.filter((m) => active.has(m.id));
    const latency = list.reduce((a, m) => a + m.latency, 0);
    const ninesBase = 0.997;
    const ninesBoost = list.reduce((a, m) => a + m.reliability, 0);
    const reliability = Math.min(0.99999, ninesBase + ninesBoost);
    const cost = list.reduce((a, m) => a + m.cost, 0);
    return {
      latency,
      reliability: (reliability * 100).toFixed(reliability >= 0.9999 ? 3 : 2) + "%",
      cost,
      modules: list.length,
    };
  }, [active]);

  // run trace animation
  const runTrace = () => {
    if (tracing) return;
    const path = TRACE_ORDER.filter((id) => active.has(id));
    if (path.length < 2) return;
    setTracing(true);
    setTraceStep(0);
    let i = 0;
    const tick = () => {
      i++;
      if (i >= path.length) {
        setTracing(false);
        setTraceStep(-1);
        if (traceTimer.current) window.clearTimeout(traceTimer.current);
        return;
      }
      setTraceStep(i);
      traceTimer.current = window.setTimeout(tick, 380);
    };
    traceTimer.current = window.setTimeout(tick, 380);
  };

  useEffect(() => () => { if (traceTimer.current) window.clearTimeout(traceTimer.current); }, []);

  // auto-fire a trace every ~6s if user hasn't interacted
  const [autoFired, setAutoFired] = useState(false);
  useEffect(() => {
    if (reduce || autoFired) return;
    const id = window.setTimeout(() => { setAutoFired(true); runTrace(); }, 1800);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const activePath = useMemo(() => TRACE_ORDER.filter((id) => active.has(id)), [active]);
  const currentNode = traceStep >= 0 ? activePath[traceStep] : null;

  return (
    <div className="surface-floating overflow-hidden rounded-2xl">
      {/* header */}
      <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-gradient-to-r from-primary/[0.04] to-transparent px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-deep/60">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
          interactive · tap modules to compose
        </div>
        <motion.button
          onClick={() => { setHasInteracted(true); runTrace(); }}
          disabled={tracing}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-[#67B7F7] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_22px_-10px_rgba(4,102,200,0.6)] transition disabled:opacity-60"
        >
          <Zap className="size-3" />
          {tracing ? "tracing…" : "fire request"}
        </motion.button>
      </div>

      {/* canvas */}
      <div className="relative h-[340px] w-full overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(4,102,200,0.07),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(103,183,247,0.08),transparent_55%)]">
        {/* blueprint grid */}
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.5]">
          <defs>
            <pattern id="lsc-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="rgba(4,102,200,0.09)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lsc-grid)" />
        </svg>

        {/* edges */}
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {EDGES.map(([from, to]) => {
            const a = MODULES.find((m) => m.id === from)!;
            const b = MODULES.find((m) => m.id === to)!;
            const live = active.has(from) && active.has(to);
            const onTrace =
              tracing &&
              currentNode &&
              activePath.indexOf(from) >= 0 &&
              activePath.indexOf(to) === activePath.indexOf(from) + 1 &&
              activePath.indexOf(currentNode) >= activePath.indexOf(to);
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                vectorEffect="non-scaling-stroke"
                stroke={onTrace ? "#0466C8" : live ? "rgba(4,102,200,0.35)" : "rgba(4,102,200,0.10)"}
                strokeWidth={onTrace ? 1.6 : 1}
                strokeDasharray={live && !onTrace ? "0.6 0.8" : "0"}
                style={{ transition: "stroke 0.4s ease, stroke-width 0.4s ease" }}
              />
            );
          })}
        </svg>

        {/* nodes */}
        {MODULES.map((m) => {
          const isActive = active.has(m.id);
          const isCurrent = currentNode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => toggle(m.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 outline-none"
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              aria-pressed={isActive}
              aria-label={`${m.label} ${isActive ? "active" : "inactive"}`}
            >
              <motion.div
                layout
                whileHover={!m.required ? { scale: 1.06, y: -2 } : undefined}
                whileTap={!m.required ? { scale: 0.97 } : undefined}
                animate={{
                  scale: isCurrent ? 1.08 : 1,
                  boxShadow: isCurrent
                    ? "0 0 0 4px rgba(4,102,200,0.22), 0 14px 40px -16px rgba(4,102,200,0.7)"
                    : isActive
                    ? "0 8px 24px -14px rgba(4,102,200,0.45)"
                    : "0 1px 2px rgba(2,18,78,0.04)",
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={[
                  "relative rounded-xl border px-3 py-2 text-left backdrop-blur-sm transition-colors",
                  isActive
                    ? "border-primary/30 bg-white"
                    : "border-dashed border-primary/30 bg-white/55 text-ink-deep/45",
                  m.required ? "cursor-default" : "cursor-pointer hover:border-primary",
                ].join(" ")}
              >
                {/* hover ring pulse for clickable nodes */}
                {!m.required && !hasInteracted && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-xl ring-2 ring-primary/40"
                    animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      "inline-flex size-2 rounded-full",
                      isCurrent ? "bg-primary animate-pulse-soft" : isActive ? "bg-emerald-500" : "bg-ink-deep/20",
                    ].join(" ")}
                  />
                  <span className="font-display text-[12px] font-semibold tracking-tight text-ink-deep">
                    {m.label}
                  </span>
                  {m.required ? (
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink-deep/35">
                      core
                    </span>
                  ) : (
                    <span
                      className={[
                        "ml-auto rounded-full px-1.5 py-px font-mono text-[8px] uppercase tracking-[0.14em] transition",
                        isActive
                          ? "bg-emerald-500/10 text-emerald-700"
                          : "bg-ink-deep/5 text-ink-deep/45",
                      ].join(" ")}
                    >
                      {isActive ? "on" : "off"}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-deep/55">
                  {m.sub}
                </div>
                {/* current-step packet bubble */}
                <AnimatePresence>
                  {isCurrent && (
                    <motion.span
                      key="packet"
                      initial={{ opacity: 0, y: -4, scale: 0.8 }}
                      animate={{ opacity: 1, y: -10, scale: 1 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.25 }}
                      className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-md bg-primary px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white shadow-md"
                    >
                      pkt · {String(traceStep + 1).padStart(2, "0")}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </button>
          );
        })}

        {/* Guided "click me" hint — disappears after first interaction */}
        <AnimatePresence>
          {!hasInteracted && !reduce && (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="pointer-events-none absolute"
              style={{ left: "58%", top: "8%" }}
            >
              <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-white px-3 py-1.5 shadow-[0_10px_30px_-12px_rgba(4,102,200,0.45)]">
                <motion.span
                  animate={{ x: [0, -3, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MousePointer2 className="size-3.5 text-primary" />
                </motion.span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  tap any module
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* corner registration */}
        <div className="pointer-events-none absolute inset-x-3 bottom-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-ink-deep/35">
          <span>fig.02 · system canvas</span>
          <span>toggle nodes · fire a request</span>
        </div>
      </div>

      {/* live KPIs derived from selection */}
      <div className="grid grid-cols-4 divide-x divide-primary/10 border-t border-primary/10 bg-[#FAFCFE]">
        {[
          { k: "p95 · latency", v: `${kpis.latency}ms`, hint: "sum of active stages" },
          { k: "reliability",   v: kpis.reliability,    hint: "rolling 90d slo" },
          { k: "cost · index",  v: `${kpis.cost}.0`,    hint: "relative units" },
          { k: "modules",       v: `${kpis.modules}/7`, hint: "active in build" },
        ].map((s) => (
          <div key={s.k} className="px-3 py-3">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-deep/50">
              {s.k}
            </div>
            <motion.div
              key={s.v}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-1 font-display text-[15px] font-semibold tabular-nums text-ink-deep"
            >
              {s.v}
            </motion.div>
            <div className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink-deep/35">
              {s.hint}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
