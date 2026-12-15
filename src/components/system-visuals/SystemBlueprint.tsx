import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = { className?: string };

/**
 * Architectural blueprint of a production AI system, drawn in ink.
 * Isometric layers (edge → gateway → orchestrator → tools → models → store)
 * connect via curved traces that draw themselves on view. Coordinate ticks,
 * measurement rules and label callouts give it a technical-drawing feel.
 *
 * Designed as a *signature* hero visual — not a generic node graph.
 */
export function SystemBlueprint({ className }: Props) {
  const reduce = useReducedMotion();

  // Six rounded "plates" arranged on an isometric tilt.
  const plates = [
    { id: "edge",   x: 90,  y: 360, w: 150, h: 70, label: "edge",        sub: "CDN · WAF" },
    { id: "gw",     x: 290, y: 300, w: 160, h: 70, label: "gateway",     sub: "auth · rate" },
    { id: "orch",   x: 500, y: 230, w: 200, h: 90, label: "orchestrator", sub: "plan · route · verify" },
    { id: "tools",  x: 760, y: 170, w: 170, h: 70, label: "tools",       sub: "search · sql · http" },
    { id: "model",  x: 760, y: 290, w: 170, h: 70, label: "models",      sub: "gpt · claude · llama" },
    { id: "store",  x: 500, y: 400, w: 200, h: 70, label: "memory",      sub: "vector · postgres" },
  ];

  // Connector curves (start, end, control offset)
  const traces: { from: string; to: string; }[] = [
    { from: "edge", to: "gw" },
    { from: "gw", to: "orch" },
    { from: "orch", to: "tools" },
    { from: "orch", to: "model" },
    { from: "orch", to: "store" },
    { from: "model", to: "orch" },
  ];

  const center = (id: string) => {
    const p = plates.find((p) => p.id === id)!;
    return { x: p.x + p.w / 2, y: p.y + p.h / 2 };
  };

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          {/* fine grid */}
          <pattern id="bp-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0 H0 V48" fill="none" stroke="rgba(4,102,200,0.07)" strokeWidth="1" />
          </pattern>
          <pattern id="bp-grid-fine" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M12 0 H0 V12" fill="none" stroke="rgba(4,102,200,0.04)" strokeWidth="0.5" />
          </pattern>

          {/* trace gradient */}
          <linearGradient id="bp-trace" x1="0" x2="1">
            <stop offset="0%"  stopColor="#0466C8" stopOpacity="0" />
            <stop offset="40%" stopColor="#0466C8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#67B7F7" stopOpacity="0" />
          </linearGradient>

          {/* plate background */}
          <linearGradient id="bp-plate" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%"  stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EAF1FA" stopOpacity="0.85" />
          </linearGradient>

          {/* moving comet for live-traffic feel */}
          <radialGradient id="bp-comet" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="1" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* background grids */}
        <rect width="1200" height="700" fill="url(#bp-grid-fine)" />
        <rect width="1200" height="700" fill="url(#bp-grid)" />

        {/* coordinate ticks — top */}
        {Array.from({ length: 13 }).map((_, i) => (
          <g key={`tx${i}`}>
            <line x1={i * 100} y1={0} x2={i * 100} y2={i % 3 === 0 ? 14 : 7} stroke="rgba(2,18,78,0.35)" strokeWidth="1" />
            {i % 3 === 0 && (
              <text x={i * 100 + 4} y={22} fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgba(2,18,78,0.45)">
                {String(i * 100).padStart(4, "0")}
              </text>
            )}
          </g>
        ))}
        {/* coordinate ticks — left */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`ty${i}`}>
            <line x1={0} y1={i * 100} x2={i % 2 === 0 ? 14 : 7} y2={i * 100} stroke="rgba(2,18,78,0.35)" strokeWidth="1" />
            {i % 2 === 0 && (
              <text x={18} y={i * 100 + 3} fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgba(2,18,78,0.45)">
                {String(i * 100).padStart(4, "0")}
              </text>
            )}
          </g>
        ))}

        {/* faint horizon line */}
        <line x1="0" y1="500" x2="1200" y2="460" stroke="rgba(2,18,78,0.18)" strokeDasharray="2 6" />

        {/* traces */}
        {traces.map((t, i) => {
          const a = center(t.from);
          const b = center(t.to);
          const cx = (a.x + b.x) / 2;
          const cy = Math.min(a.y, b.y) - 50 - i * 6;
          const d = `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
          return (
            <g key={`tr${i}`}>
              <motion.path
                d={d}
                fill="none"
                stroke="url(#bp-trace)"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.8, delay: 0.4 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* moving comet */}
              {!reduce && (
                <motion.circle
                  r="4"
                  fill="url(#bp-comet)"
                  initial={{ offsetDistance: "0%", opacity: 0 } as any}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 3.6, delay: 1.5 + i * 0.4, repeat: Infinity, repeatDelay: 1.4 }}
                  style={{ offsetPath: `path('${d}')`, offsetRotate: "0deg" } as any}
                >
                  <animateMotion dur="3.6s" begin={`${1.5 + i * 0.4}s`} repeatCount="indefinite" path={d} />
                </motion.circle>
              )}
            </g>
          );
        })}

        {/* plates */}
        {plates.map((p, i) => (
          <motion.g
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.08 }}
          >
            {/* plate shadow */}
            <rect x={p.x + 4} y={p.y + 6} width={p.w} height={p.h} rx="14" fill="rgba(2,18,78,0.06)" />
            {/* plate body */}
            <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="14" fill="url(#bp-plate)" stroke="rgba(4,102,200,0.35)" strokeWidth="1" />
            {/* corner ticks */}
            <path d={`M ${p.x} ${p.y + 10} V ${p.y} H ${p.x + 10}`} stroke="#0466C8" strokeWidth="1.2" fill="none" />
            <path d={`M ${p.x + p.w - 10} ${p.y} H ${p.x + p.w} V ${p.y + 10}`} stroke="#0466C8" strokeWidth="1.2" fill="none" />
            {/* label */}
            <text x={p.x + 14} y={p.y + 26} fontSize="13" fontFamily="Space Grotesk, sans-serif" fontWeight="600" fill="#02124E">
              {p.label}
            </text>
            <text x={p.x + 14} y={p.y + 44} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="rgba(2,18,78,0.55)">
              {p.sub}
            </text>
            {/* status dot */}
            <circle cx={p.x + p.w - 14} cy={p.y + 16} r="3" fill="#10b981">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
            </circle>
          </motion.g>
        ))}

        {/* callout — top right */}
        <g transform="translate(960, 80)">
          <line x1="0" y1="0" x2="60" y2="0" stroke="rgba(2,18,78,0.4)" />
          <line x1="0" y1="0" x2="0" y2="40" stroke="rgba(2,18,78,0.4)" />
          <text x="6" y="14" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgba(2,18,78,0.55)">
            FIG. 01 — production topology
          </text>
          <text x="6" y="28" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="rgba(2,18,78,0.45)">
            rev. 2026.05 · scale 1:1
          </text>
        </g>

        {/* corner marks */}
        {[
          [16, 16, 1, 1],
          [1184, 16, -1, 1],
          [16, 684, 1, -1],
          [1184, 684, -1, -1],
        ].map(([x, y, sx, sy], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${sx},${sy})`}>
            <path d="M 0 18 V 0 H 18" stroke="rgba(4,102,200,0.6)" strokeWidth="1.4" fill="none" />
          </g>
        ))}
      </svg>

      {/* subtle vignette so text reads well */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 20% 40%, rgba(255,255,255,0.85), rgba(255,255,255,0.2) 55%, rgba(255,255,255,0) 80%)",
        }}
      />
    </div>
  );
}
