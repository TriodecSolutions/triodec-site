import { motion } from "framer-motion";
import { useMemo } from "react";

type Node = { id: string; x: number; y: number; group?: string };

const nodes: Node[] = [
  { id: "OpenAI", x: 50, y: 20, group: "model" },
  { id: "Anthropic", x: 80, y: 35, group: "model" },
  { id: "React", x: 20, y: 35, group: "model" },
  { id: "Pinecone", x: 30, y: 65, group: "data" },
  { id: "LangChain", x: 50, y: 50, group: "core" },
  { id: "Postgres", x: 70, y: 65, group: "data" },
  { id: "AWS", x: 15, y: 80, group: "cloud" },
  { id: "Azure", x: 50, y: 90, group: "cloud" },
  { id: "Rails", x: 85, y: 80, group: "cloud" },
];

const edges: [string, string][] = [
  ["OpenAI", "LangChain"],
  ["Anthropic", "LangChain"],
  ["React", "LangChain"],
  ["LangChain", "Pinecone"],
  ["LangChain", "Postgres"],
  ["Pinecone", "AWS"],
  ["Postgres", "Rails"],
  ["LangChain", "Azure"],
];

export function NodeGraph() {
  const idx = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), []);

  return (
    <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-border bg-gradient-soft p-6">
      <div aria-hidden className="absolute inset-0 grid-pattern-blue opacity-50" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="edge" x1="0" x2="1">
            <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => {
          const A = idx[a];
          const B = idx[b];
          return (
            <motion.line
              key={i}
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke="url(#edge)"
              strokeWidth="0.4"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
            />
          );
        })}
      </svg>

      {nodes.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div className="group relative">
            <div className="absolute inset-0 -m-1 rounded-full bg-primary/20 opacity-0 blur-md transition group-hover:opacity-100" />
            <div className="relative inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-soft transition hover:border-primary/40">
              <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
              {n.id}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
