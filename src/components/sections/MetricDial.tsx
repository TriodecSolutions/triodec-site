import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Dial = {
  label: string;
  value: number;
  max?: number;
  unit?: string;
  prefix?: string;
};

export function MetricDial({ label, value, max = 100, unit = "", prefix = "" }: Dial) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1500);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  const pct = Math.min(1, value / max);
  const radius = 64;
  const circ = 2 * Math.PI * radius;

  return (
    <div ref={ref} className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
      <div className="relative mx-auto size-40">
        <svg viewBox="0 0 160 160" className="size-full -rotate-90">
          <circle cx="80" cy="80" r={radius} stroke="var(--color-border)" strokeWidth="10" fill="none" />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke="url(#dialGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            initial={{ strokeDasharray: `0 ${circ}` }}
            animate={inView ? { strokeDasharray: `${pct * circ} ${circ}` } : {}}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="dialGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#0466C8" />
              <stop offset="100%" stopColor="#7CC4FF" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div>
            <div className="font-display text-3xl font-semibold tracking-tight text-foreground">
              {prefix}{n.toLocaleString()}{unit}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 text-sm font-semibold text-foreground">{label}</div>
    </div>
  );
}
