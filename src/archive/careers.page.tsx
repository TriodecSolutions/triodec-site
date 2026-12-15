/**
 * Archived careers page. Kept for later. Not a live route.
 * To restore: move this file back to src/routes/careers.tsx
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { jobs } from "@/data/jobs";
import { Heart, Globe, GraduationCap, Coffee, ArrowUpRight, MapPin } from "lucide-react";
import { absoluteUrl, canonicalLink, jobPostingJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Triodec. Open roles in cloud, security, web, and mobile" },
      { name: "description", content: "Open roles in cloud, security, web, and mobile. Remote and New York. The team is small." },
      { property: "og:title", content: "Careers at Triodec" },
      { property: "og:description", content: "Open roles in cloud, security, web, and mobile. The team is small." },
      { property: "og:url", content: absoluteUrl("/careers") },
      { name: "robots", content: "noindex" },
      ...(jobs.some((job) => job.posted)
        ? [
            {
              "script:ld+json": {
                "@context": "https://schema.org",
                "@graph": jobs.flatMap((job) =>
                  job.posted
                    ? [
                        jobPostingJsonLd({
                          title: job.title,
                          description: job.description,
                          location: job.location,
                          employmentType: job.type,
                          datePosted: job.posted,
                        }),
                      ]
                    : [],
                ),
              },
            },
          ]
        : []),
    ],
    links: [canonicalLink("/careers")],
  }),
  component: CareersPage,
});

const perks = [
  { icon: Globe, title: "Remote-first", desc: "Work from anywhere. Hours are flexible, and a lot of the day is written, not on a call." },
  { icon: Heart, title: "Health cover", desc: "Health, mental health, and dental, in every place we hire." },
  { icon: GraduationCap, title: "Learning budget", desc: "$3,000 annually for courses, conferences and certifications." },
  { icon: Coffee, title: "Time off", desc: "Unlimited time off, with a 4-week minimum. People are expected to take it." },
];

function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={<>Careers. <span className="text-gradient-brand">Open roles.</span></>}
        lead="Senior engineers, designers, and analysts. The team stays small, and you work with the same people."
      />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Why Triodec" title="What comes with the job." />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <StaggerItem key={p.title}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <SectionHeading eyebrow="Open roles" title="Where we're hiring." />
          <Stagger className="mt-12 space-y-3">
            {jobs.map((j) => (
              <StaggerItem key={j.title}>
                <Link
                  to="/contact"
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevate md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{j.team}</div>
                    <h3 className="mt-1 font-display text-lg font-semibold">{j.title}</h3>
                    <p className="mt-1 max-w-xl text-sm text-muted-foreground">{j.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5" /> {j.location}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                      {j.type}
                    </span>
                    <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABanner
        eyebrow="Don't see your role?"
        title="Send a note about yourself."
        lead="Say what you do and where you are. If there's a role, we'll write back."
        ctaLabel="Introduce yourself"
      />
    </>
  );
}
