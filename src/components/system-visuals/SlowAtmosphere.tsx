import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";

/**
 * Slow Atmosphere — restrained cinematic backdrop for the hero.
 *
 * Layers (back → front), all hairline / monochromatic / light-first:
 *  1. Faint blueprint grid masked at the edges
 *  2. Depth field of small dots with cursor parallax
 *  3. A single thin connector arc with a slow-traveling packet dot
 *  4. Hairline rotating ellipse (quiet halo)
 *
 * Honors prefers-reduced-motion: parallax + packet animation are stilled.
 */
export function SlowAtmosphere() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // mouse parallax — clamped, spring-eased, very subtle
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 40, damping: 18, mass: 0.6 });

  // Layer offsets (different parallax depths)
  const tx1 = useTransform(sx, (v) => v * 6);
  const ty1 = useTransform(sy, (v) => v * 6);
  const tx2 = useTransform(sx, (v) => v * 12);
  const ty2 = useTransform(sy, (v) => v * 12);
  const tx3 = useTransform(sx, (v) => v * 3);
  const ty3 = useTransform(sy, (v) => v * 3);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      mx.set(Math.max(-0.5, Math.min(0.5, px)));
      my.set(Math.max(-0.5, Math.min(0.5, py)));
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduce]);

  // Deterministic depth-field dots
  const dotsNear = useMemo(() => seededDots(22, 1, 7), []);
  const dotsFar = useMemo(() => seededDots(34, 13, 1.6), []);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      {/* Soft base wash — keeps everything light-first */}
      <div className="absolute inset-0 bg-gradient-soft" />
      <div className="absolute -left-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(4,102,200,0.14),transparent_70%)]" />
      <div className="absolute right-[-180px] top-[12%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(124,196,255,0.18),transparent_70%)]" />

      {/* Blueprint grid, fades at edges */}
      <motion.div
        style={{ x: tx3, y: ty3 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(4,102,200,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,102,200,0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 80%)",
          }}
        />
      </motion.div>

      {/* Far depth-field dots */}
      <motion.svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ x: tx1, y: ty1 }}
      >
        {dotsFar.map((d, i) => (
          <circle
            key={`f-${i}`}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="#0466C8"
            opacity={0.18}
          />
        ))}
      </motion.svg>

      {/* Near depth-field dots */}
      <motion.svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ x: tx2, y: ty2 }}
      >
        {dotsNear.map((d, i) => (
          <circle
            key={`n-${i}`}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="#0466C8"
            opacity={0.32}
          />
        ))}
      </motion.svg>

      {/* Single thin connector arc with traveling packet */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="atmo-arc" x1="0" x2="1">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="50%" stopColor="#0466C8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </linearGradient>
          <path
            id="atmo-path"
            d="M -20 520 C 220 360, 480 640, 720 320 S 980 200, 1040 160"
            fill="none"
          />
        </defs>
        <use
          href="#atmo-path"
          stroke="url(#atmo-arc)"
          strokeWidth="1"
          fill="none"
        />
        {!reduce && (
          <circle r="2.5" fill="#0466C8">
            <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
              <mpath href="#atmo-path" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;0.9;0.9;0"
              keyTimes="0;0.15;0.85;1"
              dur="11s"
              repeatCount="indefinite"
            />
          </circle>
        )}
      </svg>

      {/* Second connector — opposite direction */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="atmo-arc-2" x1="1" x2="0">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="50%" stopColor="#0466C8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0" />
          </linearGradient>
          <path
            id="atmo-path-2"
            d="M 1020 180 C 800 320, 540 120, 320 360 S 60 540, -20 580"
            fill="none"
          />
        </defs>
        <use href="#atmo-path-2" stroke="url(#atmo-arc-2)" strokeWidth="1" fill="none" />
        {!reduce && (
          <circle r="2" fill="#0466C8">
            <animateMotion dur="17s" repeatCount="indefinite" rotate="auto">
              <mpath href="#atmo-path-2" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;0.7;0.7;0"
              keyTimes="0;0.15;0.85;1"
              dur="17s"
              repeatCount="indefinite"
            />
          </circle>
        )}
      </svg>

      {/* Soft cinematic sweep — slow vertical light bar */}
      {!reduce && (
        <motion.div
          className="absolute inset-y-0 -left-1/3 w-1/3"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(124,196,255,0.10) 45%, rgba(124,196,255,0.18) 50%, rgba(124,196,255,0.10) 55%, transparent 100%)",
            filter: "blur(40px)",
          }}
          animate={{ x: ["0%", "420%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
        />
      )}

      {/* Quiet rotating halo */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <motion.ellipse
          cx="500"
          cy="360"
          rx="420"
          ry="280"
          fill="none"
          stroke="#0466C8"
          strokeOpacity="0.10"
          strokeWidth="1"
          initial={reduce ? false : { rotate: 0 }}
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "500px 360px" }}
        />
        <motion.ellipse
          cx="500"
          cy="360"
          rx="300"
          ry="200"
          fill="none"
          stroke="#0466C8"
          strokeOpacity="0.07"
          strokeWidth="1"
          strokeDasharray="2 6"
          initial={reduce ? false : { rotate: 0 }}
          animate={reduce ? {} : { rotate: -360 }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "500px 360px" }}
        />
        {!reduce && (
          <motion.circle
            cx="500"
            cy="360"
            r="6"
            fill="#0466C8"
            animate={{ opacity: [0.15, 0.45, 0.15], scale: [1, 1.4, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </svg>

      {/* Top vignette so eyebrow / nav read crisply */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
    </div>
  );
}

function seededDots(count: number, seed: number, maxR: number) {
  // Tiny LCG for deterministic placement (no SSR mismatch).
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }).map(() => ({
    x: rand() * 1000,
    y: rand() * 700,
    r: 0.6 + rand() * maxR,
  }));
}
