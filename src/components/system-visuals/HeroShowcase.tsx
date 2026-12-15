import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, MessageSquare, TrendingUp, CheckCircle2 } from "lucide-react";

/**
 * Premium, human-centered hero visual.
 * Layered composition: a warm collaborative photograph framed by floating
 * glass UI cards that hint at AI, automation and outcomes — without
 * resorting to engineering dashboards.
 */
export function HeroShowcase() {
  const reduce = useReducedMotion();
  const float = (delay = 0, y = 8) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -y, 0] },
          transition: {
            duration: 6 + delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Soft brand halo */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(60%_55%_at_50%_45%,rgba(4,102,200,0.18),transparent_70%)] blur-2xl"
      />

      {/* Main image card */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.98, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[32px] border border-white/60 bg-white shadow-[0_30px_80px_-20px_rgba(2,18,78,0.25)] ring-1 ring-primary/10"
      >
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
            alt="Team collaborating on modern software and AI strategy"
            className="h-full w-full object-cover"
            loading="eager"
          />
          {/* warm overlay to lift skin tones into brand */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#02124E]/35 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent mix-blend-multiply" />
        </div>

        {/* Caption strip */}
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 backdrop-blur-md ring-1 ring-white/70">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              partnered with your team
            </div>
            <div className="font-display text-[13px] font-medium text-ink-deep">
              From first call to working software.
            </div>
          </div>
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-md">
            <Sparkles className="size-4" />
          </span>
        </div>
      </motion.div>

      {/* Floating card — automation outcome */}
      <motion.div
        {...float(0)}
        initial={reduce ? false : { opacity: 0, x: -20, y: -10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        className="absolute -left-8 top-10 hidden w-[230px] rounded-2xl border border-white/70 bg-white/90 p-4 shadow-[0_18px_50px_-15px_rgba(2,18,78,0.25)] backdrop-blur-xl ring-1 ring-primary/10 sm:block"
      >
        <div className="flex items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <CheckCircle2 className="size-4" />
          </span>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-deep/55">
              this week
            </div>
            <div className="mt-0.5 font-display text-[13px] font-semibold text-ink-deep">
              42 hours of manual work,
              <br />
              automated.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating card — AI assistant chat */}
      <motion.div
        {...float(1.2)}
        initial={reduce ? false : { opacity: 0, x: 24, y: -10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="absolute -right-6 top-24 hidden w-[245px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_18px_50px_-15px_rgba(2,18,78,0.25)] backdrop-blur-xl ring-1 ring-primary/10 sm:block"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary">
              <MessageSquare className="size-3.5" />
            </span>
            <span className="font-display text-[12px] font-semibold text-ink-deep">
              AI assistant
            </span>
          </div>
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="rounded-xl rounded-tl-sm bg-surface px-3 py-2 text-[11.5px] leading-snug text-ink-deep/80">
            Show me last quarter's churn drivers.
          </div>
          <div className="rounded-xl rounded-tr-sm bg-primary/8 px-3 py-2 text-[11.5px] leading-snug text-ink-deep">
            <span className="font-medium text-primary">Found 3 patterns.</span>
            <br />
            Onboarding drop-off after day 4 is the largest.
          </div>
        </div>
      </motion.div>

      {/* Floating card — outcome metric */}
      <motion.div
        {...float(2.4, 6)}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.65 }}
        className="absolute -bottom-6 left-6 hidden w-[210px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_18px_50px_-15px_rgba(2,18,78,0.25)] backdrop-blur-xl ring-1 ring-primary/10 sm:block"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-deep/55">
            customer impact
          </span>
          <TrendingUp className="size-3.5 text-primary" />
        </div>
        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="font-display text-[26px] font-semibold tracking-tight text-ink-deep">
            3.2×
          </span>
          <span className="text-[11px] text-ink-deep/60">faster delivery</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "82%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
            className="h-full bg-gradient-to-r from-primary to-[#7CC4FF]"
          />
        </div>
      </motion.div>

      {/* Soft drifting orbit ring */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -inset-6 -z-10 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
      >
        <defs>
          <linearGradient id="hero-ring" x1="0" x2="1">
            <stop offset="0%" stopColor="#0466C8" stopOpacity="0" />
            <stop offset="50%" stopColor="#0466C8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#7CC4FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.ellipse
          cx="300"
          cy="300"
          rx="280"
          ry="290"
          fill="none"
          stroke="url(#hero-ring)"
          strokeWidth="1"
          initial={reduce ? false : { rotate: 0 }}
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "300px 300px" }}
        />
      </svg>
    </div>
  );
}
