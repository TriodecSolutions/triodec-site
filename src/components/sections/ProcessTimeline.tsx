import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  { n: "01", title: "Discover", desc: "Sit with the people who do the work." },
  { n: "02", title: "Design", desc: "A plan you can take to your own leadership." },
  { n: "03", title: "Build", desc: "Weekly releases you can click through." },
  { n: "04", title: "Deploy", desc: "Rolled out in stages, with a way back." },
  { n: "05", title: "Operate", desc: "We can stay on. Once a month we look at what should come next." },
];

export function ProcessTimeline() {
  const reduce = useReducedMotion();
  return (
    <section className="relative section-arch">
      <Container>
        <Reveal>
          <div className="editorial-eyebrow">How a project runs</div>
          <h2 className="display-section mt-5 max-w-[18ch] text-ink-deep">
            Same people,
            <br />
            <span className="text-gradient-brand">start to finish.</span>
          </h2>
          <p className="lede mt-8">
            The engineer on the first call is still on the project months later.
            We don't pass you to another team after the contract is signed.
          </p>
        </Reveal>

        <div className="relative mt-24">
          {/* Connector arc */}
          <svg
            aria-hidden
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 top-12 hidden h-24 w-full md:block"
          >
            <defs>
              <linearGradient id="proc-flow" x1="0" x2="1">
                <stop offset="0%" stopColor="#238EE8" stopOpacity="0" />
                <stop offset="20%" stopColor="#238EE8" stopOpacity="0.7" />
                <stop offset="80%" stopColor="#67B7F7" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#67B7F7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 60 60 C 240 10, 360 110, 540 60 S 840 10, 1020 60 S 1200 90, 1200 90"
              fill="none"
              stroke="url(#proc-flow)"
              strokeWidth="1.5"
              strokeDasharray="3 6"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="relative">
                  <div className="flex items-center gap-3">
                    <span className="relative grid size-12 place-items-center rounded-full bg-white shadow-[0_8px_24px_-12px_rgba(35,142,232,0.45)] ring-1 ring-primary/20">
                      <span className="size-2 rounded-full bg-primary animate-pulse-soft" />
                    </span>
                    <span className="caption-mono">{s.n}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-ink-deep">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-deep/65">
                    {s.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
