import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Industries. Software built around the way your industry works | Triodec" },
      { name: "description", content: "Custom software for manufacturing, logistics, healthcare, financial services, consulting and non-profits. New products, existing systems, and the work in between." },
      { property: "og:title", content: "Industries. Software built around the way your industry works | Triodec" },
      { property: "og:description", content: "Every industry has its own processes, challenges and ways of working. We build software that helps bring those moving parts together." },
      { property: "og:url", content: absoluteUrl("/industries") },
    ],
    links: [canonicalLink("/industries")],
  }),
  component: IndustriesHub,
});

function IndustriesHub() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title={<>Software built around the way <span className="text-gradient-brand">your industry works.</span></>}
        lead="Every industry has its own processes, challenges and ways of working. We build software that helps bring those moving parts together, whether you're developing a new product, improving an existing system or finding a better way to manage everyday work."
      />

      {/* Intro narrative */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How we help</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Different industries. <span className="text-gradient-brand">Different kinds of work.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85">
                <p>
                  We build custom software, web applications, cloud platforms and AI-powered tools. Some people come
                  with a new product idea. Others have a specific operational problem, an application that needs
                  improvement, or systems that do not share information.
                </p>
                <p>
                  The six pages below look at manufacturing, logistics, healthcare, banks and insurance, consulting,
                  and non-profits. Each one describes the everyday work, the points where that work gets messy, and
                  the kind of software that can help.
                </p>
                <p>
                  AI can be part of a project when it helps with a real task. The main job is still software that
                  fits the people using it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 grid gap-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 md:p-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">What that can include</div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> A new product, portal, or internal tool.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> An existing application that needs improvement.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Systems that need to share information.</li>
                    <li className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" /> Automation, cloud, or AI, when it helps a real task.</li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <div className="font-display text-2xl font-semibold text-foreground">6</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Industries</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Each page covers the everyday work, the common problems, and the software that can help.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <IndustriesGrid />
      <CTABanner
        eyebrow="Let's talk"
        title="Tell us what your business needs."
        lead="A short note about the work, the people involved, and what you want the software to do is enough. We reply within a business day."
      />
    </>
  );
}
