import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * The Engineering Ledger — a live, append-only log of production work.
 * Designed to read like a senior engineer's terminal session, not a marketing widget.
 * Entries stream in over time; each carries a real-looking ISO timestamp,
 * service id, severity, file path, and signed initials.
 */

type Entry = {
  ts: string;          // HH:MM:SS.mmm
  svc: string;         // service id
  sev: "ok" | "info" | "warn" | "deploy" | "agent";
  msg: string;
  by: string;          // initials
  hash: string;        // short sha
};

const seed: Entry[] = [
  { ts: "14:02:11.408", svc: "gateway-eu",  sev: "ok",     msg: "p95 198ms · 12.4k rpm · 0 5xx",                       by: "RM", hash: "a93f1c4" },
  { ts: "14:02:09.221", svc: "agent-rec",   sev: "agent",  msg: "trace #4128 · retrieve→tool→verify→write · 412ms",     by: "JK", hash: "7b22e09" },
  { ts: "14:02:04.917", svc: "warehouse",   sev: "info",   msg: "dbt run · 184 models · 3.1m rows · pass",              by: "SA", hash: "c001ae2" },
  { ts: "14:01:58.330", svc: "platform",    sev: "deploy", msg: "release v2.41.0 → prod · canary 5% · healthy",         by: "RM", hash: "f88d144" },
  { ts: "14:01:52.014", svc: "auth-edge",   sev: "ok",     msg: "rotation complete · 0 downtime · keys=42",             by: "TE", hash: "39e2b71" },
  { ts: "14:01:46.502", svc: "agent-ops",   sev: "agent",  msg: "eval · accuracy 0.962 · regression 0 · 312 cases",     by: "JK", hash: "2a14d80" },
  { ts: "14:01:39.118", svc: "k8s-prod-a",  sev: "info",   msg: "node drain → 3 reschedules · pdb respected",           by: "ML", hash: "60ff9b3" },
  { ts: "14:01:31.770", svc: "billing",     sev: "warn",   msg: "stripe webhook backlog · 14 → drained in 2.1s",        by: "SA", hash: "8d7a052" },
];

const sevColor: Record<Entry["sev"], string> = {
  ok:     "text-emerald-600",
  info:   "text-sky-700",
  warn:   "text-amber-600",
  deploy: "text-primary",
  agent:  "text-indigo-600",
};

const sevLabel: Record<Entry["sev"], string> = {
  ok: "OK   ",
  info: "INFO ",
  warn: "WARN ",
  deploy: "SHIP ",
  agent: "AGENT",
};

export function EngineeringLedger() {
  const reduce = useReducedMotion();
  const [list, setList] = useState<Entry[]>(seed);

  // Stream a new entry every ~3.5s
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setList((prev) => {
        const next: Entry = makeEntry();
        return [next, ...prev].slice(0, 8);
      });
    }, 3500);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="surface-floating rounded-2xl p-0 overflow-hidden">
      {/* terminal chrome */}
      <div className="flex items-center justify-between border-b border-primary/10 bg-[#FAFCFE] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-rose-300/80" />
          <span className="size-2 rounded-full bg-amber-300/80" />
          <span className="size-2 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-deep/55">
            triodec · production · /var/log/ledger.append
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-deep/45">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
          live
        </div>
      </div>

      {/* ledger rows */}
      <ul className="divide-y divide-primary/[0.06] font-mono text-[11px] leading-relaxed text-ink-deep/85">
        {list.map((e, i) => (
          <motion.li
            key={`${e.hash}-${e.ts}`}
            layout
            initial={reduce ? false : { opacity: 0, y: -6, backgroundColor: "rgba(4,102,200,0.06)" }}
            animate={{ opacity: 1, y: 0, backgroundColor: "rgba(255,255,255,0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-[auto_auto_1fr_auto] items-baseline gap-3 px-4 py-2"
          >
            <span className="text-ink-deep/40 tabular-nums">{e.ts}</span>
            <span className={`${sevColor[e.sev]} font-semibold tracking-wide`}>{sevLabel[e.sev]}</span>
            <span className="truncate">
              <span className="text-ink-deep/55">{e.svc}</span>
              <span className="text-ink-deep/30"> · </span>
              <span className="text-ink-deep/85">{e.msg}</span>
            </span>
            <span className="text-ink-deep/35">
              {e.by} · <span className="text-ink-deep/25">{e.hash}</span>
            </span>
            {i === 0 && !reduce && (
              <span className="col-span-4 -mt-1 ml-[7.5rem] text-ink-deep/30">
                <span className="inline-block animate-blink">▍</span>
              </span>
            )}
          </motion.li>
        ))}
      </ul>

      {/* footer band */}
      <div className="grid grid-cols-3 border-t border-primary/10 bg-[#FAFCFE] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-deep/55">
        <span>regions · 7</span>
        <span className="text-center">on-call · TE</span>
        <span className="text-right">retention · 18mo</span>
      </div>
    </div>
  );
}

// generators
const services = ["gateway-eu", "agent-ops", "warehouse", "platform", "auth-edge", "k8s-prod-a", "billing", "search-rag", "vector-eu", "obs-pipe"];
const sevs: Entry["sev"][] = ["ok", "info", "agent", "deploy", "ok", "ok", "info"];
const msgs: Record<Entry["sev"], string[]> = {
  ok:     ["p95 184ms · 14.1k rpm · 0 5xx", "healthcheck · 0 incidents · 99.99%", "queue drained · lag 12ms"],
  info:   ["dbt run · 192 models · pass", "schema migration · zero-downtime", "cache warm · 1.2GB primed"],
  warn:   ["rate limiter · 4 throttled · contained", "p99 spike 612ms → 188ms in 8s"],
  deploy: ["release v2.41.1 → canary 10%", "rollback skipped · slo green", "feature flag · graduate 100%"],
  agent:  ["trace #4131 · 6 tools · 388ms", "eval · accuracy 0.971 · 0 regress", "policy guard · 0 violations / 1.2k runs"],
};
const initials = ["RM", "JK", "SA", "TE", "ML", "AC"];

function makeEntry(): Entry {
  const now = new Date();
  const ts =
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0") + ":" +
    String(now.getSeconds()).padStart(2, "0") + "." +
    String(now.getMilliseconds()).padStart(3, "0");
  const sev = sevs[Math.floor(Math.random() * sevs.length)];
  return {
    ts,
    svc: services[Math.floor(Math.random() * services.length)],
    sev,
    msg: msgs[sev][Math.floor(Math.random() * msgs[sev].length)],
    by: initials[Math.floor(Math.random() * initials.length)],
    hash: Math.random().toString(16).slice(2, 9),
  };
}
