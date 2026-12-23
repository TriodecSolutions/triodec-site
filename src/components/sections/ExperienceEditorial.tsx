import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import { clutchUrl } from "@/data/testimonials";
import { homepageWhyPoints } from "@/data/homepage";

export function ExperienceEditorial() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer />
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="editorial-eyebrow">Why Triodec</div>
            <h2 className="display-section mt-5 text-ink-deep">
              A software partner
              <br />
              that stays close
              <br />
              <span className="text-gradient-brand">to the work.</span>
            </h2>
            <p className="lede mt-8">
              Clients usually want the same few things: a clear conversation, software that matches
              the real process, and a team that does not disappear after the first release. These
              are the working habits we can point to.
            </p>
            <a
              href={clutchUrl}
              className="mt-8 inline-block text-sm font-medium text-primary hover:underline"
            >
              Read client reviews on Clutch
            </a>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-12">
            <ul className="divide-y divide-[color:var(--border)]">
              {homepageWhyPoints.map((point, i) => (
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
