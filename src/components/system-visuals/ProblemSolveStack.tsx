import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  AlertTriangle, CheckCircle2, Clock, MessageSquareWarning,
  ShieldAlert, Database, Workflow, Sparkles,
} from "lucide-react";

/**
 * ProblemSolveStack — Triodec hero sculpture.
 *
 * Five real IT/online-business pain points, each visibly transitioning from
 * "problem" → "solved" on a slow rotation. Connected by a hairline flow line
 * that ends in a calm "in flow" badge. Sits to the right of the headline so
 * the center text column stays readable.
 */

type Pain = {
  icon: React.ComponentType<{ className?: string }>;
  problem: string;
  solved: string;
  meta: string;
};

const PAINS: Pain[] = [
  {
    icon: Clock,
    problem: "Releases take days",
    solved: "A release can be planned",
    meta: "ci/cd",
  },
  {
    icon: MessageSquareWarning,
    problem: "Customer queries pile up",
    solved: "Repeat ones get a reply",
    meta: "support ai",
  },
  {
    icon: Database,
    problem: "Data scattered across tools",
    solved: "Pulled into one place",
    meta: "integrations",
  },
  {
    icon: ShieldAlert,
    problem: "Manual ops eat the week",
    solved: "Repeat steps run themselves",
    meta: "workflows",
  },
  {
    icon: Workflow,
    problem: "Slow, fragile internal tools",
    solved: "Tools people will open",
    meta: "platform",
  },
];

export function ProblemSolveStack() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="relative mx-auto w-full max-w-[420px]"
    >
      {/* connecting flow line down the spine of the stack */}
      <svg
        viewBox="0 0 4 100"
        preserveAspectRatio="none"
        className="absolute left-[34px] top-6 bottom-16 w-1"
      >
        <defs>
          <linearGradient id="ps-spine" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0.05" />
            <stop offset="35%" stopColor="#0466C8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0466C8" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <line x1="2" y1="0" x2="2" y2="100" stroke="url(#ps-spine)" strokeWidth="1.2" />
      </svg>

      <ul className="relative space-y-2.5">
        {PAINS.map((p, i) => (
          <PainCard key={p.problem} pain={p} index={i} reduce={!!reduce} />
        ))}
      </ul>

      {/* End badge — the resolved calm state */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9 + PAINS.length * 0.12 }}
        className="relative mt-4 ml-[18px] inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-white/85 px-4 py-2 shadow-[0_18px_40px_-18px_rgba(4,102,200,0.4)] backdrop-blur-xl ring-1 ring-white/70"
      >
        <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
          <Sparkles className="size-3" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/80">
            outcome
          </span>
          <span className="font-display text-[13px] font-semibold text-ink-deep">
            The team uses it daily
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function PainCard({ pain, index, reduce }: { pain: Pain; index: number; reduce: boolean }) {
  const Icon = pain.icon;
  // Stagger each card's problem→solved cycle so the column tells a story
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const start = setTimeout(() => setSolved(true), 1800 + index * 800);
    const interval = setInterval(() => {
      setSolved((s) => !s);
    }, 6000 + index * 350);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [index, reduce]);

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.25 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex items-start gap-4"
    >
      {/* Node on the spine — flips state with the card */}
      <div className="relative z-10 mt-2.5 shrink-0">
        <motion.div
          animate={
            reduce
              ? {}
              : solved
              ? { backgroundColor: "rgb(4,102,200)", scale: 1 }
              : { backgroundColor: "rgb(255,255,255)", scale: 0.95 }
          }
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid size-[30px] place-items-center rounded-full ring-1 ring-primary/30 shadow-[0_8px_20px_-10px_rgba(4,102,200,0.5)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {solved ? (
              <motion.span
                key="ok"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.35 }}
              >
                <CheckCircle2 className="size-4 text-white" />
              </motion.span>
            ) : (
              <motion.span
                key="warn"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.35 }}
              >
                <Icon className="size-3.5 text-primary/80" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        whileHover={reduce ? undefined : { y: -2 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="group flex-1 rounded-2xl border border-[color:var(--border)] bg-white/85 px-4 py-2.5 shadow-[0_18px_45px_-25px_rgba(2,18,78,0.28)] backdrop-blur-xl ring-1 ring-white/65 transition-shadow duration-500 hover:shadow-[0_24px_55px_-22px_rgba(4,102,200,0.32)]"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-ink-deep/45">
            {pain.meta}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            {solved ? (
              <motion.span
                key="s-tag"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-emerald-600"
              >
                <span className="size-1 rounded-full bg-emerald-500" />
                resolved
              </motion.span>
            ) : (
              <motion.span
                key="p-tag"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-amber-600"
              >
                <AlertTriangle className="size-2.5" />
                pain
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-1.5 h-[22px] overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {solved ? (
              <motion.div
                key="solved"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 font-display text-[14px] font-semibold tracking-[-0.01em] text-ink-deep"
              >
                {pain.solved}
              </motion.div>
            ) : (
              <motion.div
                key="problem"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 font-display text-[14px] font-medium tracking-[-0.01em] text-ink-deep/55 line-through decoration-amber-500/60 decoration-[1.5px]"
              >
                {pain.problem}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.li>
  );
}
