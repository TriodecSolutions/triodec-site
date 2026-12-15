import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { clutchUrl, testimonials } from "@/data/testimonials";
import { motion, AnimatePresence } from "framer-motion";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setI((p) => (p + 1) % testimonials.length);

  return (
    <section className="relative overflow-hidden section-arch">
      <AtmosphereLayer variant="dense" />
      <Container>
        <Reveal className="text-center">
          <div className="editorial-eyebrow inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            On Clutch
          </div>
          <a href={clutchUrl} className="mt-4 inline-block text-sm text-primary hover:underline">
            Read the reviews on Clutch
          </a>
        </Reveal>

        <div className="relative mx-auto mt-16 max-w-[940px]">
          <span aria-hidden className="absolute -left-6 -top-12 font-display text-[200px] leading-none text-primary/10 select-none">
            "
          </span>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative font-display font-medium leading-[1.25] tracking-[-0.02em] text-ink-deep text-[length:clamp(22px,3.2vw,40px)]"
            >
              {t.quote}
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[color:var(--border)] pt-8">
            <div className="flex items-center gap-4">
              <div className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-light font-display text-sm font-semibold text-white">
                {t.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div>
                <div className="font-semibold text-ink-deep">{t.author}</div>
                <div className="text-sm text-ink-deep/60">{t.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="caption-mono">
                {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous"
                  className="grid size-10 place-items-center rounded-full border border-[color:var(--border)] bg-white transition hover:border-primary/40 hover:text-primary"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next"
                  className="grid size-10 place-items-center rounded-full border border-[color:var(--border)] bg-white transition hover:border-primary/40 hover:text-primary"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
