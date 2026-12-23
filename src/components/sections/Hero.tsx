import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FlowField } from "@/components/system-visuals/FlowField";
import { ProblemSolveStack } from "@/components/system-visuals/ProblemSolveStack";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Cinematic atmosphere — fills the entire hero canvas */}
      <FlowField />
      <div aria-hidden className="absolute inset-0 -z-10 grain opacity-40" />

      <div className="container-wide relative grid min-h-[88vh] items-center pt-32 pb-24 md:min-h-[92vh] md:pt-36 md:pb-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* ── Text column ──────────────────────────────────────────── */}
          <div className="relative lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="editorial-eyebrow inline-flex items-center gap-2"
            >
              <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
              Triodec · Software engineering · Since 2022
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="display-hero-sm mt-7 text-ink-deep"
            >
              Custom software for the product you need{" "}
              <span className="text-gradient-brand">and the systems you already run</span>.
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-ink-deep/65 mx-auto lg:mx-0"
            >
              Triodec designs and builds applications, websites, mobile apps, and practical AI. We
              also work on cloud, integrations, and the engineering that keeps a system reliable.
              You can start with an idea, a product already in use, or a process that still lives
              across spreadsheets and email.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
            >
              <Link
                to="/contact"
                className="cta-pill group transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_22px_55px_-14px_rgba(4,102,200,0.50)]"
              >
                Start a conversation
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/case-studies"
                className="group inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-ink-deep/85 underline-offset-[6px] transition-all duration-300 hover:text-primary hover:underline"
              >
                See recent work
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.95 }}
              className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.28em] text-ink-deep/45 lg:justify-start"
            >
              <span>Custom software</span>
              <span className="size-0.5 rounded-full bg-ink-deep/30" />
              <span>Web and mobile apps</span>
              <span className="size-0.5 rounded-full bg-ink-deep/30" />
              <span>AI and automation</span>
              <span className="size-0.5 rounded-full bg-ink-deep/30" />
              <span>Cloud and integrations</span>
            </motion.div>
          </div>

          {/* ── Sculpture column — problem → solved ─────────────────── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <ProblemSolveStack />
          </motion.div>
        </div>
      </div>

      {/* Soft bottom fade into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}
