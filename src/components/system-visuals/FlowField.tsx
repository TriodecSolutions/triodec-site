import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * FlowField — Triodec signature hero atmosphere.
 *
 * One immersive motion field: large atmospheric curves, a quiet glass
 * intelligence orb, soft particles, layered parallax. No workflow cards,
 * no dashboards, no operational UI. Pure brand atmosphere.
 *
 * Three depth layers:
 *  - Background: radial bloom + faded grid + giant flowing arcs
 *  - Midground:  hairline orbits, breathing rings, drifting packets
 *  - Foreground: glass orb + subtle particles
 */
export function FlowField() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 26, damping: 22, mass: 1 });
  const sy = useSpring(my, { stiffness: 26, damping: 22, mass: 1 });

  // parallax per layer (foreground strongest)
  const fgX = useTransform(sx, (v) => v * 14);
  const fgY = useTransform(sy, (v) => v * 14);
  const midX = useTransform(sx, (v) => v * 7);
  const midY = useTransform(sy, (v) => v * 7);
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
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduce]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* ── Background: atmospheric bloom + faded grid ─────────────────── */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
        {/* soft radial illumination — primary bloom */}
        <div className="absolute left-1/2 top-1/2 size-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,196,255,0.18),rgba(4,102,200,0.06)_45%,transparent_72%)] blur-2xl" />
        {/* secondary depth bloom, off-center */}
        <div className="absolute left-[15%] top-[60%] size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(4,102,200,0.10),transparent_70%)] blur-3xl" />
        <div className="absolute right-[10%] top-[20%] size-[600px] translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,196,255,0.14),transparent_70%)] blur-3xl" />

        {/* faded blueprint grid — deepest layer, edge-masked */}
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(4,102,200,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,102,200,0.55) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 65% 55% at 50% 45%, black 25%, transparent 80%)",
          }}
        />
      </motion.div>

      {/* ── Background flow arcs — giant, slow, environmental ─────────── */}
      <motion.svg
        viewBox="0 0 1500 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ x: bgX, y: bgY }}
      >
        <defs>
          <linearGradient id="ff-arc" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="50%" stopColor="#0466C8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ff-arc-soft" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#7CC4FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#7CC4FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Five environmental arcs — sweeping, near-horizontal, drifting */}
        <motion.path
          d="M -100 520 C 300 380, 700 660, 1100 460 S 1700 380, 1700 480"
          fill="none" stroke="url(#ff-arc)" strokeWidth="1.1"
          animate={reduce ? {} : { y: [0, -10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M -100 600 C 380 460, 720 720, 1100 540 S 1700 480, 1700 560"
          fill="none" stroke="url(#ff-arc-soft)" strokeWidth="1"
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        />
        <motion.path
          d="M -100 380 C 260 280, 740 540, 1120 360 S 1700 300, 1700 360"
          fill="none" stroke="url(#ff-arc)" strokeWidth="0.9" opacity="0.7"
          animate={reduce ? {} : { y: [0, -6, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />
        <motion.path
          d="M -100 700 C 320 580, 780 820, 1140 640 S 1700 580, 1700 660"
          fill="none" stroke="url(#ff-arc-soft)" strokeWidth="0.9" opacity="0.55"
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.path
          d="M -100 460 C 340 320, 720 600, 1080 420 S 1700 360, 1700 420"
          fill="none" stroke="url(#ff-arc)" strokeWidth="0.7" opacity="0.45"
          animate={reduce ? {} : { y: [0, -4, 0] }}
          transition={{ duration: 34, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </motion.svg>

      {/* ── Midground: orbits + breathing rings around centerpiece ────── */}
      <motion.svg
        viewBox="0 0 1500 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ x: midX, y: midY }}
      >
        <defs>
          <radialGradient id="ff-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0466C8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* halo behind orb */}
        <circle cx="750" cy="500" r="260" fill="url(#ff-halo)" />

        {/* hairline rotating orbits */}
        <motion.ellipse
          cx="750" cy="500" rx="380" ry="240"
          fill="none" stroke="#0466C8" strokeOpacity="0.14" strokeWidth="1"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "750px 500px" }}
        />
        <motion.ellipse
          cx="750" cy="500" rx="260" ry="160"
          fill="none" stroke="#0466C8" strokeOpacity="0.12" strokeWidth="1"
          strokeDasharray="2 8"
          animate={reduce ? {} : { rotate: -360 }}
          transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "750px 500px" }}
        />

        {/* breathing rings — calm, intentional */}
        {!reduce && [0, 2.4, 4.8].map((delay, i) => (
          <motion.circle
            key={i}
            cx="750" cy="500" r="80"
            fill="none" stroke="#0466C8" strokeWidth="1"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0, 0.22, 0], scale: [1, 2.6, 2.9] }}
            transition={{ duration: 7, delay, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: "750px 500px" }}
          />
        ))}

        {/* drifting particles — soft, ambient */}
        {!reduce && PARTICLES.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x} cy={p.y} r={p.r}
            fill="#0466C8" fillOpacity={p.o}
            animate={{
              cy: [p.y, p.y - p.drift, p.y],
              opacity: [p.o, p.o * 1.6, p.o],
            }}
            transition={{
              duration: p.d,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.svg>

      {/* ── Soft white wash through center column for text readability ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 50% 45%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.30) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}

const PARTICLES = [
  { x: 220, y: 320, r: 1.6, o: 0.45, drift: 22, d: 12, delay: 0 },
  { x: 380, y: 600, r: 1.2, o: 0.35, drift: 18, d: 14, delay: 1.2 },
  { x: 560, y: 240, r: 1.8, o: 0.5,  drift: 26, d: 13, delay: 0.6 },
  { x: 940, y: 280, r: 1.3, o: 0.4,  drift: 20, d: 15, delay: 2.0 },
  { x: 1120, y: 560, r: 1.7, o: 0.48, drift: 24, d: 12, delay: 0.4 },
  { x: 1280, y: 360, r: 1.1, o: 0.32, drift: 18, d: 16, delay: 2.6 },
  { x: 660, y: 720, r: 1.4, o: 0.38, drift: 20, d: 14, delay: 1.6 },
  { x: 860, y: 700, r: 1.6, o: 0.42, drift: 22, d: 13, delay: 0.9 },
  { x: 300, y: 480, r: 1.0, o: 0.28, drift: 16, d: 17, delay: 3.2 },
  { x: 1200, y: 720, r: 1.2, o: 0.34, drift: 18, d: 15, delay: 1.8 },
];
