import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
};

/**
 * Concentric orbital rings with floating nodes drifting on each.
 * Inspired by the Triodec logo's layered curves and directional flow.
 */
export function OrbitalSystem({ className, size = 520 }: Props) {
  const reduce = useReducedMotion();
  const rings = [
    { r: 140, dur: 60, nodes: 3 },
    { r: 200, dur: 90, nodes: 4 },
    { r: 250, dur: 120, nodes: 2 },
  ];
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="orbCore" cx="0.5" cy="0.5">
            <stop offset="0%" stopColor="#67B7F7" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#238EE8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#238EE8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="120" fill="url(#orbCore)" />
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx="300"
            cy="300"
            r={ring.r}
            fill="none"
            stroke="rgba(35,142,232,0.18)"
            strokeWidth="1"
            strokeDasharray={i === 1 ? "2 6" : "none"}
          />
        ))}
      </svg>
      {rings.map((ring, i) =>
        Array.from({ length: ring.nodes }).map((_, n) => {
          const angle = (n / ring.nodes) * 360;
          return (
            <motion.div
              key={`${i}-${n}`}
              animate={reduce ? undefined : { rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: ring.dur, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-1/2"
              style={{ transformOrigin: "0 0", rotate: `${angle}deg` }}
            >
              <span
                className="absolute block size-2 rounded-full bg-primary shadow-[0_0_18px_rgba(35,142,232,0.55)]"
                style={{ left: ring.r * (size / 600) - 4, top: -4 }}
              />
            </motion.div>
          );
        }),
      )}
    </div>
  );
}
