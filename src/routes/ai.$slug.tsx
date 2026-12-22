import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Check, Target, Package } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { CaseStudiesRow } from "@/components/sections/CaseStudiesRow";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientTitle } from "@/components/layout/GradientTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { aiServices, type AIService } from "@/data/ai";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { aiKeywordGroups, keywordMetaContent } from "@/data/keywords";
export const Route = createFileRoute("/ai/$slug")({
  loader: ({ params }) => {
    const service = aiServices.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    const { icon: _icon, ...data } = service;
    return { service: data };
  },
  head: ({ loaderData }) => {
    const service = loaderData?.service;
    const path = service ? `/ai/${service.slug}` : "/ai";
    return {
      meta: [
        { title: `${service?.title ?? "AI"} services | Triodec` },
        { name: "description", content: service?.short ?? "" },
        { name: "keywords", content: keywordMetaContent(aiKeywordGroups()) },
        { property: "og:title", content: `${service?.title ?? ""} | Triodec` },
        { property: "og:description", content: service?.short ?? "" },
        { property: "og:url", content: absoluteUrl(path) },
        {
          "script:ld+json": serviceJsonLd({
            name: service?.title ?? "AI",
            description: service?.short ?? "",
            url: absoluteUrl(path),
          }),
        },
        ...(service?.faqs?.length ? [{ "script:ld+json": faqJsonLd(service.faqs) }] : []),
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "AI", path: "/ai" },
            { name: service?.title ?? "AI", path },
          ]),
        },
      ],
      links: [canonicalLink(path)],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center text-center">
      <div>
        <div className="font-display text-5xl font-semibold">AI service not found</div>
        <Link to="/ai" className="mt-6 inline-block text-primary hover:underline">
          Back to AI services
        </Link>
      </div>
    </div>
  ),
  component: AIDetail,
});

function AIDetail() {
  const { service } = Route.useLoaderData();
  const Icon = aiServices.find((s) => s.slug === service.slug)?.icon ?? Bot;
  return (
    <>
      <PageHeader
        eyebrow="AI"
        title={<GradientTitle prefix={service.titlePrefix} accent={service.titleAccent} />}
        lead={service.long}
      >
        <Container className="!px-0">
          <Breadcrumbs items={[{ label: "AI", to: "/ai" }, { label: service.title }]} />
        </Container>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-glow hover:bg-primary/90">
            <Link to="/contact">Book a 30-minute call <ArrowRight className="ml-1 size-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/ai">All AI services</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Overview narrative + sticky aside */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Overview</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                What the work <span className="text-gradient-brand">comes down to.</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/85">{service.tldr}</p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                {service.overview.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">Who does the work</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A small team, and you meet them. The person on the first call stays on the project. We don't hand the work to another group after the contract is signed.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {service.outcomes.map((o: { value: string; label: string }) => (
                    <div key={o.label} className="rounded-xl border border-border bg-surface p-3 text-center">
                      <div className="font-display text-lg font-semibold text-foreground">{o.value}</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground leading-tight">{o.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-border pt-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Stack</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.stack.map((s: string) => (
                      <span key={s} className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground/80">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow="Included"
            title={<>What it <span className="text-gradient-brand">includes.</span></>}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((b: AIService["capabilities"][number]) => (
              <div key={b.title} className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  <h4 className="font-display font-semibold">{b.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="The steps"
            title={<>How a project <span className="text-gradient-brand">goes.</span></>}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {service.process.map((p: AIService["process"][number]) => (
              <div key={p.step} className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevate">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">{p.step}</div>
                <h4 className="mt-3 font-display text-lg font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Use cases + Deliverables grid */}
      <section className="bg-surface py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                  <Target className="size-4" />
                </span>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">In practice</div>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                Where this <span className="text-gradient-brand">gets used.</span>
              </h3>
              <ul className="mt-6 space-y-3">
                {service.useCases.map((u: string) => (
                  <li key={u} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{u}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                  <Package className="size-4" />
                </span>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">At the end</div>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                What you <span className="text-gradient-brand">leave with.</span>
              </h3>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((d: string) => (
                  <li key={d} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQs — reuse the global FAQ component */}
      <FAQ
        items={service.faqs}
        eyebrow="FAQ"
        title={<>Questions about <span className="text-gradient-brand">{service.titleAccent.toLowerCase()}.</span></>}
        lead="The ones that come up before a project starts."
        flat
      />

      <CaseStudiesRow
        slugs={service.slug === "ai-agents" ? ["role-agents", "ar-workflow"] : ["ar-workflow", "role-agents"]}
      />
      <CTABanner
        eyebrow="If this is the work"
        title={
          service.slug === "ai-chatbots"
            ? "Send a note about the inbox."
            : service.slug === "intelligent-automation"
              ? "Send a note about the process."
              : "If you want this built, send a note."
        }
        lead={
          service.slug === "ai-chatbots"
            ? "What people ask, where the answers live today, and when you need a first version. We reply within a business day."
            : service.slug === "intelligent-automation"
              ? "Which steps repeat, where a script breaks, and when you want a first version. We reply within a business day."
              : "A short note is enough. What it has to do, where it has to live, and when you need it. We reply within a business day."
        }
      />
    </>
  );
}
