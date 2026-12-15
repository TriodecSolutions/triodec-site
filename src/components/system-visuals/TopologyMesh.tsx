import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Node = { id: string; x: number; y: number; label: string; layer: "ai" | "orch" | "infra" | "cloud" };
type Edge = [string, string];

const nodes: Node[] = [
  { id: "agent-a", x: 120, y: 90, label: "support agent", layer: "ai" },
  { id: "agent-b", x: 360, y: 70, label: "ops triage", layer: "ai" },
  { id: "agent-c", x: 600, y: 110, label: "doc extractor", layer: "ai" },
  { id: "router", x: 250, y: 230, label: "router", layer: "orch" },
  { id: "tools", x: 480, y: 240, label: "tool gateway", layer: "orch" },
  { id: "queue", x: 130, y: 360, label: "event queue", layer: "infra" },
  { id: "vector", x: 350, y: 380, label: "vector store", layer: "infra" },
  { id: "db", x: 580, y: 380, label: "postgres", layer: "infra" },
  { id: "cloud-a", x: 200, y: 500, label: "us-east-1", layer: "cloud" },
  { id: "cloud-b", x: 470, y: 510, label: "eu-west-2", layer: "cloud" },
];

const edges: Edge[] = [
  ["agent-a", "router"], ["agent-b", "router"], ["agent-b", "tools"],
  ["agent-c", "tools"], ["router", "queue"], ["router", "vector"],
  ["tools", "vector"], ["tools", "db"], ["queue", "cloud-a"],
  ["vector", "cloud-a"], ["db", "cloud-b"], ["queue", "cloud-b"],
];

function nodeById(id: string) {
  return nodes.find((n) => n.id === id)!;
}

function curvePath(a: Node, b: Node) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const ox = -dy * 0.18;
  const oy = dx * 0.18;
  return `M ${a.x} ${a.y} Q ${mx + ox} ${my + oy} ${b.x} ${b.y}`;
}

const layerLabel: Record<Node["layer"], string> = {
  ai: "AI layer",
  orch: "Orchestration",
  infra: "Infrastructure",
  cloud: "Cloud regions",
};

const layerColor: Record<Node["layer"], string> = {
  ai: "#238EE8",
  orch: "#67B7F7",
  infra: "#11325B",
  cloud: "#5C7494",
};

export function TopologyMesh({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("relative w-full", className)}>
      <svg viewBox="0 0 720 580" className="block h-auto w-full">
        <defs>
          <linearGradient id="mesh-edge" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#238EE8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#67B7F7" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* layer rails */}
        {[150, 300, 440].map((y) => (
          <line key={y} x1="40" x2="680" y1={y} y2={y} stroke="rgba(17,50,91,0.06)" strokeDasharray="2 6" />
        ))}

        {edges.map(([a, b], i) => {
          const na = nodeById(a);
          const nb = nodeById(b);
          return (
            <motion.path
              key={`${a}-${b}`}
              d={curvePath(na, nb)}
              fill="none"
              stroke="url(#mesh-edge)"
              strokeWidth="1.2"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}

        {/* drifting pulses on a few edges */}
        {edges.slice(0, 4).map(([a, b], i) => {
          const na = nodeById(a);
          const nb = nodeById(b);
          return (
            <motion.circle
              key={`p-${i}`}
              r="3"
              fill="#238EE8"
              initial={{ opacity: 0 }}
              animate={reduce ? undefined : { opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
            >
              <animateMotion dur="3.4s" repeatCount="indefinite" path={curvePath(na, nb)} />
            </motion.circle>
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="18" fill="white" stroke={layerColor[n.layer]} strokeWidth="1.5" />
            <circle cx={n.x} cy={n.y} r="5" fill={layerColor[n.layer]} />
            <text
              x={n.x}
              y={n.y + 36}
              textAnchor="middle"
              className="fill-[#11325B] font-mono"
              fontSize="10"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.18em]">
        {(Object.keys(layerLabel) as Array<keyof typeof layerLabel>).map((k) => (
          <span key={k} className="inline-flex items-center gap-2 text-ink-deep/60">
            <span className="size-2 rounded-full" style={{ background: layerColor[k] }} />
            {layerLabel[k]}
          </span>
        ))}
      </div>
    </div>
  );
}
