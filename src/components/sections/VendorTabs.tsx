import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { vendorCategories } from "@/data/vendors";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function VendorTabs() {
  const [active, setActive] = useState(vendorCategories[0].id);
  const current = vendorCategories.find((c) => c.id === active)!;

  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Platforms we work with"
          title={
            <>
              Named platforms, <span className="text-gradient-brand">chosen for the job.</span>
            </>
          }
          lead="Choose the service above first. These platforms are the ones we can name. We start from the systems you already run, and a tool is listed here only when a service page or a public project already names it."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="space-y-2">
              {vendorCategories.map((c) => {
                const isActive = c.id === active;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={cn(
                      "group block w-full rounded-xl border border-border p-5 text-left transition-all",
                      isActive
                        ? "border-primary/40 bg-primary-soft shadow-soft"
                        : "bg-card hover:border-primary/30 hover:bg-surface",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-display text-base font-semibold">{c.title}</div>
                      <span
                        className={cn(
                          "size-2 rounded-full transition",
                          isActive ? "bg-primary" : "bg-border group-hover:bg-primary/50",
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Platforms we can name
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {current.description}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                  {current.vendors.map((v) => (
                    <div
                      key={v}
                      className="bg-card p-4 text-sm font-medium text-foreground/80 transition hover:bg-surface"
                    >
                      {v}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
