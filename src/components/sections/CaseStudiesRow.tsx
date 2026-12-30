import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/case-studies";

export function CaseStudiesRow({
  limit = 4,
  slugs,
  eyebrow = "Recent work",
  title = "A few projects",
  titleAccent = "we can talk about.",
  lead,
}: {
  limit?: number;
  slugs?: string[];
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  lead?: string;
}) {
  const items = slugs
    ? slugs.flatMap((slug) => caseStudies.filter((study) => study.slug === slug))
    : caseStudies.slice(0, limit);
  const [featured, ...rest] = items;
  if (!featured) return null;

  return (
    <section className="relative section-breathe">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">{eyebrow}</div>
            <h2 className="display-section mt-5 text-ink-deep">
              {title}
              {lead ? " " : <br />}
              <span className="text-gradient-brand">{titleAccent}</span>
            </h2>
            {lead && <p className="lede mt-7">{lead}</p>}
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

        {/* Oversized featured */}
        <Reveal className="mt-20">
          <Link
            to="/case-studies/$slug"
            params={{ slug: featured.slug }}
            className="group grid gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="relative overflow-hidden rounded-[32px] lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden bg-[color:var(--surface)]">
                <img
                  src={featured.cover}
                  alt={featured.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/30" />
              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 caption-mono shadow-[0_8px_24px_-8px_rgba(17,50,91,0.25)]">
                <span>01</span> · {featured.category}
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-6">
              <div className="caption-mono">Featured · {featured.duration}</div>
              <h3 className="display-section mt-5 max-w-[18ch] text-[length:clamp(32px,3.6vw,52px)] leading-[1.05] text-ink-deep transition group-hover:text-primary">
                {featured.title}
              </h3>
              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-ink-deep/70">
                {featured.excerpt}
              </p>
              {featured.results?.length ? (
                <div className="mt-7 grid grid-cols-3 gap-4">
                  {featured.results.slice(0, 3).map((r) => (
                    <div key={r.label}>
                      <div className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
                        {r.metric}
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-ink-deep/55">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
              <div className="mt-9 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Read story <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Compact secondary rows */}
        <div className={rest.length ? "mt-20 border-t border-[color:var(--border)]" : "hidden"}>
          {rest.map((cs, idx) => (
            <Reveal key={cs.slug} delay={idx * 0.05}>
              <Link
                to="/case-studies/$slug"
                params={{ slug: cs.slug }}
                className="group grid grid-cols-12 items-center gap-6 border-b border-[color:var(--border)] py-10 transition hover:bg-[#FCFDFF]"
              >
                <div className="col-span-1 caption-mono">0{idx + 2}</div>
                <div className="col-span-12 sm:col-span-3">
                  <div className="caption-mono text-primary">{cs.category}</div>
                  <div className="mt-1 text-[11px] text-ink-deep/55">{cs.duration}</div>
                </div>
                <div className="col-span-12 sm:col-span-7">
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink-deep transition group-hover:text-primary">
                    {cs.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-[60ch] text-sm text-ink-deep/65">
                    {cs.excerpt}
                  </p>
                </div>
                <div className="col-span-12 flex items-center justify-end sm:col-span-1">
                  <ArrowUpRight className="size-5 text-ink-deep/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
