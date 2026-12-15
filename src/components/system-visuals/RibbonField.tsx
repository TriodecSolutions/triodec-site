import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Layered translucent ribbons echoing the Triodec logo curvature.
 * Decorative only; sits as a -z layer behind content.
 */
export function RibbonField({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      <defs>
        <linearGradient id="ribbonA" x1="0" x2="1">
          <stop offset="0%" stopColor="#67B7F7" stopOpacity="0" />
          <stop offset="50%" stopColor="#238EE8" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#67B7F7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbonB" x1="0" x2="1">
          <stop offset="0%" stopColor="#238EE8" stopOpacity="0" />
          <stop offset="50%" stopColor="#67B7F7" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#238EE8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M -100 480 C 240 280, 600 700, 940 420 S 1500 240, 1700 380 L 1700 540 C 1380 360, 940 800, 600 560 S 100 720, -100 580 Z"
        fill="url(#ribbonA)"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <motion.path
        d="M -100 600 C 320 420, 700 820, 1000 540 S 1500 380, 1700 500 L 1700 700 C 1340 480, 940 880, 580 700 S 100 820, -100 720 Z"
        fill="url(#ribbonB)"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
    </svg>
  );
}
