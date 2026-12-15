import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { motion } from "framer-motion";
import { Clock, MessageSquare, FileCheck2, Map as MapIcon, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { faqs } from "@/data/faqs";
import { absoluteUrl, canonicalLink, faqJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Triodec | Book a 30-minute call" },
      { name: "description", content: "A short note is enough. What the problem is, and when you need it. An engineer replies within a business day." },
      { property: "og:title", content: "Contact Triodec" },
      { property: "og:description", content: "Book a 30-minute call. We reply within one business day, usually sooner." },
      { property: "og:url", content: absoluteUrl("/contact") },
      { "script:ld+json": faqJsonLd(faqs) },
    ],
    links: [canonicalLink("/contact")],
  }),
  component: ContactPage,
});

const expectations = [
  {
    icon: Clock,
    title: "Reply within one business day",
    desc: "A team member will reply within one business day.",
  },
  {
    icon: MessageSquare,
    title: "An engineer writes back",
    desc: "The first reply comes from someone who can scope the problem. The same person tends to stay on the work.",
  },
  {
    icon: FileCheck2,
    title: "A next step",
    desc: "A few questions, an honest take on whether we should do it, and a next step: a call, a short scoping session, or a written set of options.",
  },
];

const goodFit = [
  "You have a problem in front of you.",
  "You want a small team that stays.",
  "You want the person on the first call to stay on the work.",
  "You can describe success in something other than 'modernise everything'.",
];

const notQuite = [
  "Pure resale or licence procurement (we don't sell other people's software).",
  "Extra people, with no defined piece of work.",
  "An AI idea with no data, no users, and no question to answer.",
];

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Tell us about <span className="text-gradient-brand">the problem.</span></>}
        lead="A short note is enough. What the problem is, and when you need it. An engineer replies within a business day. No slide deck."
      />

      <ContactForm />

      {/* What happens next — connected timeline */}
      <section className="relative overflow-hidden bg-surface py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-px bg-gradient-to-r from-transparent via-[color:var(--border)] to-transparent" />
        <Container className="relative">
          <div className="mx-auto max-w-2xl text-center">
            <div className="editorial-eyebrow inline-flex items-center justify-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              After you send it
            </div>
            <h2 className="mt-5 display-section text-ink-deep">
              What happens <span className="text-gradient-brand">next.</span>
            </h2>
            <p className="lede mx-auto mt-6 max-w-xl">
              You hear back within a business day. Then a few questions, then a next step.
            </p>
          </div>

          <div className="relative mt-16">
            {/* connecting rail */}
            <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-[44px] hidden md:block">
              <div className="mx-auto h-px max-w-[78%] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>

            <Stagger className="grid gap-6 md:grid-cols-3 md:gap-5">
              {expectations.map((e, i) => (
                <StaggerItem key={e.title}>
                  <div className="group relative flex h-full flex-col">
                    {/* node on rail */}
                    <div className="relative mx-auto mb-6 hidden md:block">
                      <span className="block size-[22px] rounded-full border border-primary/30 bg-white shadow-[0_4px_12px_-4px_rgba(4,102,200,0.4)] transition-transform duration-500 group-hover:scale-110" />
                      <span className="absolute inset-1.5 rounded-full bg-primary transition-all duration-500 group-hover:inset-[5px]" />
                      <motion.span
                        aria-hidden
                        className="absolute -inset-2 rounded-full border border-primary/40"
                        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                      />
                    </div>

                    <div className="relative h-full overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white/70 p-7 shadow-soft backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_24px_48px_-28px_rgba(4,102,200,0.35)] md:p-8">
                      {/* hover hairline */}
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary via-primary/60 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

                      <div className="flex items-center justify-between">
                        <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary transition-transform duration-500 group-hover:scale-105">
                          <e.icon className="size-[18px]" />
                        </span>
                        <span className="caption-mono text-ink-deep/40">step 0{i + 1}</span>
                      </div>
                      <h3 className="mt-6 font-display text-[19px] font-semibold tracking-[-0.01em] text-ink-deep">
                        {e.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-ink-deep/65">{e.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* Fit + not-fit + how to write a good message */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Fit</div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                It tends to work when…
              </h2>
              <ul className="mt-6 space-y-3">
                {goodFit.map((g) => (
                  <li key={g} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{g}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 font-display text-xl font-semibold">…and probably not the right call when</h3>
              <ul className="mt-4 space-y-3">
                {notQuite.map((g) => (
                  <li key={g} className="flex items-start gap-3 rounded-xl border border-dashed border-border bg-surface p-4">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
                    <span className="text-sm leading-relaxed text-muted-foreground">{g}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Write us a useful message</div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    The most useful first message is short and specific. If you can include a line on each of these, the reply you get back will be sharper:
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                    <li>· The outcome you want, in plain language</li>
                    <li>· A rough timeline (this quarter, this year, exploratory)</li>
                    <li>· A budget range, even an order of magnitude</li>
                    <li>· One or two constraints we should know about</li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Talk to us another way</div>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Mail className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Email</div>
                        <a href={`mailto:${site.email}`} className="text-sm text-muted-foreground hover:text-primary">{site.email}</a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Phone className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Phone</div>
                        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-primary">{site.phone}</a>
                        <div className="mt-1 text-xs text-muted-foreground">{site.hours}</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <MapIcon className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Office</div>
                        <div className="text-sm text-muted-foreground">{site.address}</div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FAQ />
    </>
  );
}
