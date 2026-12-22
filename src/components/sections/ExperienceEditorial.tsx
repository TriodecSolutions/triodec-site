import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";

const points = [
  {
    title: "Started in 2022",
    text: "Triodec began in 2022, building software, cloud platforms, and AI.",
  },
  {
    title: "The same people",
    text: "The person on the first call stays involved in the work from start to finish.",
  },
  {
    title: "A reply within one business day",
    text: "Send a short note about the work. A team member replies within one business day.",
  },
  {
    title: "The approach comes first",
    text: "We share a timeline, and confirm who will do the work, once the approach is agreed.",
  },
];

export function ExperienceEditorial() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer />
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="editorial-eyebrow">Company started in 2022</div>
            <h2 className="display-section mt-5 text-ink-deep">
              The people you meet
              <br />
              <span className="text-gradient-brand">stay on the work.</span>
            </h2>
            <p className="lede mt-8">
              We build software, cloud systems, and AI.
            </p>
            <p className="lede mt-4">
              We write down who owns the system, what to do when something
              breaks, and how your team can run it after handover.
            </p>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-12">
            <ul className="divide-y divide-[color:var(--border)]">
              {points.map((point, i) => (
                <Reveal key={point.title} delay={i * 0.06}>
                  <li className="grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-7 md:py-8">
                    <span className="caption-mono col-span-12 text-ink-deep/45 sm:col-span-2">
                      0{i + 1}
                    </span>
                    <h3 className="col-span-12 font-display text-2xl font-semibold tracking-tight text-ink-deep sm:col-span-10">
                      {point.title}
                    </h3>
                    <p className="col-span-12 max-w-[52ch] text-sm leading-relaxed text-ink-deep/65 sm:col-span-10 sm:col-start-3 md:text-[15px]">
                      {point.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
