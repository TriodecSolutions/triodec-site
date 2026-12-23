import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { industries } from "@/data/industries";
import { homepageIndustryIllustrations, homepageNamedIndustries } from "@/data/homepage";

export function HomeIndustries() {
  return (
    <section className="relative overflow-hidden section-breathe">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">Industries</div>
            <h2 className="display-section mt-5 max-w-[16ch] text-ink-deep">
              Software for different kinds{" "}
              <span className="text-gradient-brand">of operating work.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              The same kind of software shows up in different sectors: a record of the work, a
              booking, a payment, a connected system, or a site that explains the business.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
            Named project work
          </h3>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-deep/65">
            These are public projects, grouped by the work they support.
          </p>
        </Reveal>

        <ul className="mt-8 divide-y divide-[color:var(--border)] border-y border-[color:var(--border)]">
          {homepageNamedIndustries.map((item, index) => (
            <Reveal key={item.sector} delay={index * 0.03}>
              <li className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline">
                <div className="caption-mono text-primary md:col-span-3">{item.sector}</div>
                <p className="text-sm leading-relaxed text-ink-deep/70 md:col-span-6">
                  {item.text}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 md:col-span-3 md:justify-end">
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: item.slug }}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {item.label}
                  </Link>
                  {"extraSlug" in item ? (
                    <Link
                      to="/case-studies/$slug"
                      params={{ slug: item.extraSlug }}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {item.extraLabel}
                    </Link>
                  ) : null}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
            Other sectors we describe
          </h3>
          <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-ink-deep/70">
            We also write about software for manufacturing, logistics, healthcare, banks and
            insurance, consulting firms, and non-profits, where the work involves jobs, orders,
            bookings, records, or billing. Those pages describe typical needs. Named projects are
            listed in the case studies.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              to="/industries/$slug"
              params={{ slug: industry.slug }}
              className="rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-sm text-ink-deep/75 transition hover:border-primary/40 hover:text-primary"
            >
              {industry.title}
            </Link>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink-deep">
            Examples of how the work can apply
          </h3>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-deep/65">
            These are illustrations, not completed client projects.
          </p>
        </Reveal>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {homepageIndustryIllustrations.map((example) => (
            <li
              key={example}
              className="rounded-[20px] border border-[color:var(--border)] bg-[#FCFDFF] p-6 text-sm leading-relaxed text-ink-deep/70"
            >
              {example}
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[64ch] text-sm leading-relaxed text-ink-deep/55">
          These sector examples show how the software can apply. They are not a list of completed
          projects.
        </p>

        <Reveal className="mt-10">
          <Link
            to="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Browse industries
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
