import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";

export function CTABanner({
  eyebrow = "Let's talk",
  title = "If there's a project, send it over.",
  lead = "A short note is enough. What it is, what's in the way, and when you need it. We reply within a business day.",
  ctaLabel = "Schedule consultation",
  ctaTo = "/contact",
  secondaryLabel = "Or browse case studies",
  helper = "Half an hour. No deck.",
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  helper?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer variant="cinematic" />

      {/* Cinematic topology backdrop */}
      <svg
        aria-hidden
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.45]"
      >
        <defs>
          <linearGradient id="cta-arc" x1="0" x2="1">
            <stop offset="0%" stopColor="#67B7F7" stopOpacity="0" />
            <stop offset="50%" stopColor="#238EE8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#67B7F7" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          "M -100 480 C 280 320, 720 600, 1100 380 S 1500 200, 1600 280",
          "M -100 380 C 220 240, 620 520, 980 300 S 1400 120, 1600 200",
          "M -100 560 C 320 420, 720 720, 1140 480 S 1480 280, 1600 380",
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="url(#cta-arc)"
            strokeWidth={1.2}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2.6, delay: i * 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>

      <Container>
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <div className="editorial-eyebrow inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
            {eyebrow}
          </div>
          <h2 className="display-section mx-auto mt-8 max-w-[20ch] text-ink-deep">
            {title.split(" ").slice(0, -3).join(" ")}{" "}
            <span className="text-gradient-brand">{title.split(" ").slice(-3).join(" ")}</span>
          </h2>
          <p className="lede mx-auto mt-10 text-center">{lead}</p>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Link to={ctaTo} className="cta-pill">
              <Calendar className="size-4" />
              {ctaLabel}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/case-studies"
              className="text-sm font-medium text-ink-deep/70 underline-offset-[6px] hover:text-primary hover:underline"
            >
              {secondaryLabel}
            </Link>
          </div>
          <div className="mt-6 caption-mono">{helper}</div>
        </Reveal>
      </Container>
    </section>
  );
}
