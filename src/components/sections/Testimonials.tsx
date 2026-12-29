import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { clutchUrl, testimonials } from "@/data/testimonials";
import { homepageTrustFacts } from "@/data/homepage";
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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">About the company</div>
            <h2 className="display-section mt-5 max-w-[18ch] text-ink-deep">
              A team that stays with the work{" "}
              <span className="text-gradient-brand">and keeps getting better.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              We care about the people we build for. The work is helping a client through a real
              problem, taking on the challenge in front of us, and learning from each project so
              the next one is clearer.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
            What we believe
          </h3>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {homepageTrustFacts.map((fact) => (
              <li
                key={fact}
                className="rounded-[20px] border border-[color:var(--border)] bg-white/80 p-5 text-sm leading-relaxed text-ink-deep/70"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <Reveal className="text-center">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
              Notes from the people we have worked with
            </h3>
            <a href={clutchUrl} className="mt-4 inline-block text-sm text-primary hover:underline">
              Read the reviews on Clutch
            </a>
          </Reveal>

          <div className="relative mx-auto mt-16 max-w-[940px]">
            <span
              aria-hidden
              className="absolute -left-6 -top-12 font-display text-[200px] leading-none text-primary/10 select-none"
            >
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
                  {t.author
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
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
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-5">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            About Triodec
            <ArrowRight className="size-4" />
          </Link>
          <a href={clutchUrl} className="text-sm font-medium text-primary hover:underline">
            Read the reviews on Clutch
          </a>
        </div>
      </Container>
    </section>
  );
}
