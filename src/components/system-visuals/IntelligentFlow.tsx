import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { CheckCircle2, MessageSquare, Sparkles, TrendingUp, Workflow } from "lucide-react";

/**
 * IntelligentFlow — Triodec signature centerpiece.
 *
 * A composed "intelligence object" with layered glass depth, breathing rings,
 * and four orchestration scenes connected to the center by intentional flow
 * curves. Cards drift gently and lean toward the cursor (soft magnetic motion).
 * Light-first, hairline strokes, single brand blue. Honors reduced-motion.
 */

type SceneDef = {
  id: string;
  position: { topPct: number; leftPct: number };
  // anchor on the SVG canvas (0..600 x, 0..480 y) — where the curve meets the card
  anchor: { x: number; y: number };
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  meta: string;
  accent?: boolean;
};

const SCENES: SceneDef[] = [
  {
    id: "p1",
    position: { topPct: 6, leftPct: 2 },
    anchor: { x: 96, y: 96 },
    icon: <Workflow className="size-3.5" />,
    eyebrow: "workflow",
    title: "Order routed",
    meta: "3 steps · automated",
  },
  {
    id: "p2",
    position: { topPct: 9, leftPct: 70 },
    anchor: { x: 504, y: 110 },
    icon: <MessageSquare className="size-3.5" />,
    eyebrow: "ai assist",
    title: "Customer reply prepared",
    meta: "drafted in 12s",
    accent: true,
  },
  {
    id: "p3",
    position: { topPct: 70, leftPct: 3 },
    anchor: { x: 100, y: 388 },
    icon: <CheckCircle2 className="size-3.5" />,
    eyebrow: "approval",
    title: "Finance workflow approved",
    meta: "policy match",
  },
  {
    id: "p4",
    position: { topPct: 70, leftPct: 70 },
    anchor: { x: 500, y: 384 },
    icon: <TrendingUp className="size-3.5" />,
    eyebrow: "insight",
    title: "Churn signal surfaced",
    meta: "3 accounts to review",
    accent: true,
  },
];

const CENTER = { x: 300, y: 240 };

// Build an intentional curved path from card anchor → center, control points
// pulled toward the center axis so all flows visibly converge.
function curveTo(anchor: { x: number; y: number }) {
  const cx = (anchor.x + CENTER.x) / 2;
  const cy = (anchor.y + CENTER.y) / 2;
  const dx = CENTER.x - anchor.x;
  const dy = CENTER.y - anchor.y;
  // perpendicular offset for a gentle arc
  const nx = -dy * 0.18;
  const ny = dx * 0.18;
  return `M ${anchor.x} ${anchor.y} Q ${cx + nx} ${cy + ny} ${CENTER.x} ${CENTER.y}`;
}

export function IntelligentFlow() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 30, damping: 20, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 30, damping: 20, mass: 0.8 });

  // parallax per layer
  const orbX = useTransform(sx, (v) => v * 16);
  const orbY = useTransform(sy, (v) => v * 16);
  const midX = useTransform(sx, (v) => v * 8);
  const midY = useTransform(sy, (v) => v * 8);
  const bgX = useTransform(sx, (v) => v * 3);
  const bgY = useTransform(sy, (v) => v * 3);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const xx = (e.clientX - r.left) / r.width - 0.5;
      const yy = (e.clientY - r.top) / r.height - 0.5;
      mx.set(Math.max(-0.5, Math.min(0.5, xx)));
      my.set(Math.max(-0.5, Math.min(0.5, yy)));
    };
    const onLeave = () => { mx.set(0); my.set(0); };
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduce]);

  return (
    <div ref={ref} aria-hidden className="relative mx-auto w-full max-w-[760px] aspect-[5/4]">
      {/* ── Background atmosphere (deepest layer) ─────────────────────────── */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 rounded-[48px] bg-[radial-gradient(58%_55%_at_50%_50%,rgba(4,102,200,0.16),transparent_72%)] blur-2xl" />
        <div className="absolute inset-0 rounded-[48px] bg-[radial-gradient(40%_40%_at_50%_50%,rgba(124,196,255,0.20),transparent_70%)]" />
        {/* Faint blueprint grid, edge-faded */}
        <div
          className="absolute inset-0 rounded-[48px] opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(4,102,200,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,102,200,0.18) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 80%)",
          }}
        />
      </motion.div>

      {/* ── Midground: flow curves + halo rings ───────────────────────────── */}
      <motion.svg
        viewBox="0 0 600 480"
        className="absolute inset-0 h-full w-full"
        style={{ x: midX, y: midY }}
      >
        <defs>
          <radialGradient id="flow-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0466C8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flow-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="35%" stopColor="#0466C8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0.85" />
          </linearGradient>
          {SCENES.map((s) => (
            <path key={s.id} id={`flow-${s.id}`} d={curveTo(s.anchor)} fill="none" />
          ))}
        </defs>

        {/* soft halo behind orb */}
        <circle cx={CENTER.x} cy={CENTER.y} r="180" fill="url(#flow-orb)" />

        {/* Breathing concentric rings — slow, intentional */}
        {!reduce && [0, 1.6, 3.2].map((delay, i) => (
          <motion.circle
            key={`ring-${i}`}
            cx={CENTER.x}
            cy={CENTER.y}
            r="60"
            fill="none"
            stroke="#0466C8"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0, 0.28, 0], scale: [1, 2.6, 2.8] }}
            transition={{ duration: 5.2, delay, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
          />
        ))}

        {/* Hairline rotating ellipses — quiet halos */}
        <motion.ellipse
          cx={CENTER.x} cy={CENTER.y} rx="230" ry="155"
          fill="none" stroke="#0466C8" strokeOpacity="0.16" strokeWidth="1"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
        />
        <motion.ellipse
          cx={CENTER.x} cy={CENTER.y} rx="155" ry="100"
          fill="none" stroke="#0466C8" strokeOpacity="0.14" strokeWidth="1"
          strokeDasharray="2 7"
          animate={reduce ? {} : { rotate: -360 }}
          transition={{ duration: 130, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
        />

        {/* Intentional flow curves: card → center */}
        {SCENES.map((s) => (
          <use key={`u-${s.id}`} href={`#flow-${s.id}`} stroke="url(#flow-line)" strokeWidth="1.25" fill="none" />
        ))}

        {/* Anchor dots at each card */}
        {SCENES.map((s) => (
          <circle key={`a-${s.id}`} cx={s.anchor.x} cy={s.anchor.y} r="3" fill="#0466C8" fillOpacity="0.55" />
        ))}

        {/* Traveling packets — complexity flowing into clarity */}
        {!reduce && SCENES.map((s, i) => (
          <g key={`pkt-${s.id}`}>
            <circle r="2.8" fill="#0466C8">
              <animateMotion dur={`${6.5 + i * 1.1}s`} repeatCount="indefinite" begin={`${i * 0.7}s`}>
                <mpath href={`#flow-${s.id}`} />
              </animateMotion>
              <animate
                attributeName="opacity"
                values="0;0.95;0.95;0"
                keyTimes="0;0.15;0.85;1"
                dur={`${6.5 + i * 1.1}s`}
                begin={`${i * 0.7}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </motion.svg>

      {/* ── Foreground: glass intelligence orb ────────────────────────────── */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={reduce ? {} : { scale: [1, 1.025, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative grid size-32 place-items-center rounded-full"
        >
          {/* outer halo */}
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(4,102,200,0.30),transparent_70%)] blur-xl" />
          {/* glass shell */}
          <div className="absolute inset-0 rounded-full bg-white/65 backdrop-blur-2xl ring-1 ring-primary/25 shadow-[0_30px_70px_-18px_rgba(4,102,200,0.45)]" />
          {/* inner gradient core */}
          <div className="absolute inset-2.5 rounded-full bg-[conic-gradient(from_140deg,rgba(124,196,255,0.55),rgba(4,102,200,0.18),rgba(255,255,255,0.9),rgba(124,196,255,0.55))] opacity-80" />
          <div className="absolute inset-3.5 rounded-full bg-white/80 backdrop-blur-md ring-1 ring-white/80" />
          {/* highlight crescent */}
          <div className="absolute inset-3.5 rounded-full bg-[radial-gradient(120%_80%_at_30%_20%,rgba(255,255,255,0.95),transparent_55%)]" />
          {/* hairline equator */}
          <div className="absolute inset-3.5 rounded-full ring-1 ring-primary/15" />
          <Sparkles className="relative size-7 text-primary" />
        </motion.div>
        <div className="mt-3 text-center">
          <div className="font-mono text-[9px] uppercase tracking-[0.32em] text-primary/80">orchestration</div>
        </div>
      </motion.div>

      {/* ── Floating workflow scenes (top layer, parallax + magnetic drift) ─ */}
      {SCENES.map((s, i) => (
        <SceneCard key={s.id} scene={s} index={i} mx={sx} my={sy} />
      ))}
    </div>
  );
}

function SceneCard({
  scene,
  index,
  mx,
  my,
}: {
  scene: SceneDef;
  index: number;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
}) {
  const reduce = useReducedMotion();
  // foreground layer parallax — strongest of all layers
  const tx = useTransform(mx, (v) => v * 22);
  const ty = useTransform(my, (v) => v * 22);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute"
      style={{
        top: `${scene.position.topPct}%`,
        left: `${scene.position.leftPct}%`,
        x: tx,
        y: ty,
      }}
    >
      <motion.div
        animate={reduce ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 7.5 + index * 0.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
        className="pointer-events-auto group flex items-center gap-3 rounded-2xl border border-primary/10 bg-white/85 px-3.5 py-2.5 shadow-[0_22px_50px_-22px_rgba(2,18,78,0.25)] backdrop-blur-xl ring-1 ring-white/70 transition-shadow duration-500 hover:shadow-[0_28px_60px_-18px_rgba(4,102,200,0.35)]"
      >
        <span className={`grid size-8 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-105 ${scene.accent ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
          {scene.icon}
        </span>
        <div className="min-w-0">
          <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-deep/55">{scene.eyebrow}</div>
          <div className="font-display text-[12.5px] font-semibold text-ink-deep leading-tight">{scene.title}</div>
          <div className="text-[10.5px] text-ink-deep/55 leading-tight">{scene.meta}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
