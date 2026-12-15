import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { faqs as defaultFaqs } from "@/data/faqs";
import { Plus } from "lucide-react";

type FAQItem = { q: string; a: string };

type Props = {
  items?: FAQItem[];
  eyebrow?: string;
  title?: React.ReactNode;
  lead?: React.ReactNode;
  /** When true, omits the surface background (useful when nested inside an alt-bg page). */
  flat?: boolean;
};

export function FAQ({
  items,
  eyebrow = "Questions",
  title = (
    <>
      The ones that come up <span className="text-gradient-brand">before a project.</span>
    </>
  ),
  lead = "Pricing, who does the work, and what happens after launch.",
  flat = false,
}: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const data = items ?? defaultFaqs;

  return (
    <section className={flat ? "py-24 md:py-32" : "bg-surface py-24 md:py-32"}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />

        <Reveal className="mt-14 max-w-3xl">
          <ul className="space-y-3">
            {data.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={i}>
                  <motion.div
                    layout
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
                      isOpen
                        ? "border-primary/30 shadow-[0_18px_40px_-24px_rgba(4,102,200,0.35)]"
                        : "border-border hover:border-primary/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-5 px-6 py-5 text-left md:px-7 md:py-6"
                    >
                      <span
                        className={`caption-mono shrink-0 transition-colors ${
                          isOpen ? "text-primary" : "text-ink-deep/40"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-base font-semibold tracking-[-0.01em] text-ink-deep md:text-[17px]">
                        {f.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-ink-deep/60"
                        }`}
                      >
                        <Plus className="size-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="grid grid-cols-[auto_1fr] gap-5 px-6 pb-6 pt-0 md:px-7 md:pb-7">
                            <span className="caption-mono shrink-0 opacity-0">00</span>
                            <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-deep/70">
                              {f.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
