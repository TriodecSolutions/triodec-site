import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/case-studies";
import { homepageProjects } from "@/data/homepage";

export function HomeProjects() {
  const featured = homepageProjects
    .map((project) => {
      const study = caseStudies.find((item) => item.slug === project.slug);
      return study ? { ...project, study } : null;
    })
    .filter((project): project is NonNullable<typeof project> => project !== null);

  return (
    <section className="relative section-breathe">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <div className="editorial-eyebrow">Work we can talk about</div>
            <h2 className="display-section mt-5 max-w-[16ch] text-ink-deep">
              A few products that show{" "}
              <span className="text-gradient-brand">the range of the work.</span>
            </h2>
            <p className="lede mt-8 max-w-[62ch]">
              These public projects cover operations, bookings, billing, and a product built from
              the start. Each one describes the problem, the software, and the practical result.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-3 lg:col-start-10 lg:text-right">
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              All case studies <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 space-y-8">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <article className="surface-floating overflow-hidden rounded-[28px]">
                <div className="grid lg:grid-cols-12">
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: project.slug }}
                    className="group relative block overflow-hidden lg:col-span-5"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[color:var(--surface)] lg:aspect-auto lg:h-full">
                      <img
                        src={project.study.cover}
                        alt={project.study.coverAlt ?? project.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                  <div className="p-7 md:p-10 lg:col-span-7">
                    <div className="caption-mono text-primary">
                      0{index + 1} · {project.study.category}
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink-deep">
                      <Link
                        to="/case-studies/$slug"
                        params={{ slug: project.slug }}
                        className="transition hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <dl className="mt-6 space-y-4 text-sm leading-relaxed text-ink-deep/70">
                      <div>
                        <dt className="caption-mono text-ink-deep/45">Challenge</dt>
                        <dd className="mt-1">{project.challenge}</dd>
                      </div>
                      <div>
                        <dt className="caption-mono text-ink-deep/45">Solution</dt>
                        <dd className="mt-1">{project.solution}</dd>
                      </div>
                      <div>
                        <dt className="caption-mono text-ink-deep/45">Practical result</dt>
                        <dd className="mt-1">{project.result}</dd>
                      </div>
                    </dl>
                    <p className="mt-5 text-sm text-ink-deep/55">{project.capabilities}</p>
                    <Link
                      to="/case-studies/$slug"
                      params={{ slug: project.slug }}
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      Read the {project.title} case study
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 max-w-[68ch] text-sm leading-relaxed text-ink-deep/60">
          Other public work includes GMS for regional electronics stores, Dacche for Azure AD to SAP
          access requests, and AAIS for reporting a suspicious email from Gmail or Outlook.
        </p>
      </Container>
    </section>
  );
}
