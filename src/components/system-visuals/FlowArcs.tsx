import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** number of arc layers */
  density?: number;
  opacity?: number;
};

/**
 * Signature curved connector arcs inspired by the Triodec logo's flow.
 * Renders as an absolute SVG layer; place inside a relative parent.
 */
export function FlowArcs({ className, density = 4, opacity = 1 }: Props) {
  const reduce = useReducedMotion();
  const paths = [
    "M -50 480 C 220 320, 480 720, 760 460 S 1280 220, 1500 380",
    "M -50 580 C 280 420, 520 800, 820 540 S 1300 300, 1500 480",
    "M -50 380 C 180 240, 460 600, 720 360 S 1220 140, 1500 300",
    "M -50 680 C 320 540, 600 880, 880 640 S 1340 420, 1500 580",
    "M -50 280 C 220 160, 460 480, 760 260 S 1240 80, 1500 220",
  ].slice(0, density);

  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      style={{ opacity }}
    >
      <defs>
        <linearGradient id="flowArcGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#67B7F7" stopOpacity="0" />
          <stop offset="35%" stopColor="#238EE8" stopOpacity="0.7" />
          <stop offset="70%" stopColor="#67B7F7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#238EE8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="url(#flowArcGrad)"
          strokeWidth={i === 0 ? 1.5 : 1}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 - i * 0.12 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2.4, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}
