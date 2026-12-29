import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { motion } from "framer-motion";
import {
  Clock,
  MessageSquare,
  FileCheck2,
  Map as MapIcon,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";
import { site } from "@/data/site";
import { contactFaqs } from "@/data/faqs";
import { absoluteUrl, canonicalLink, faqJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Triodec | Tell us what you're trying to build, improve, or figure out" },
      {
        name: "description",
        content:
          "Tell us what you're trying to build, improve, or figure out. A short note is enough. You don't need a finished brief to start.",
      },
      { property: "og:title", content: "Contact Triodec" },
      {
        property: "og:description",
        content: "Tell us what you're working on. A team member replies within one business day.",
      },
      { property: "og:url", content: absoluteUrl("/contact") },
      { "script:ld+json": faqJsonLd(contactFaqs) },
    ],
    links: [canonicalLink("/contact")],
  }),
  component: ContactPage,
});

const expectations = [
  {
    icon: Clock,
    title: "Reply within one business day",
    desc: "The reply comes by email, to the address you give in the form.",
  },
  {
    icon: MessageSquare,
    title: "A team member writes back",
    desc: "The first reply comes from someone who can understand and scope the problem. The same person tends to stay on the work.",
  },
  {
    icon: FileCheck2,
    title: "A next step",
    desc: "A few questions, an honest take on whether Triodec should do the work, and a next step such as a call, a short scoping session, or written options.",
  },
];

const goodFit = [
  "You have a specific problem, idea, or project to discuss.",
  "You want a team that understands the work and stays involved.",
  "You want the person in the first conversation to understand the actual work, and to stay on it.",
  "You can describe what success should look like, even if the path is still open.",
];

const notQuite = [
  "Pure resale or licence procurement, with no defined software project. We don't sell other people's software.",
  "Requests for additional people, with no defined piece of work.",
  "An AI project discussion with no problem, no possible user, and no question to explore. An early AI idea is still welcome. We can help you work out the question first.",
];

const officeAddress = `${site.address}, India`;
const officeMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;
const officeHours = "Monday to Friday, 9:00 to 18:00";

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Tell us what you're trying to{" "}
            <span className="text-gradient-brand">build, improve, or figure out.</span>
          </>
        }
        lead="It could be a new product idea, an existing system that needs attention, or a process that takes too much time. Tell us what you're working on and what you know so far. You don't need a finished brief to start."
      />

      <ContactForm id="contact-form" />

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
              What happens after you <span className="text-gradient-brand">get in touch?</span>
            </h2>
            <p className="lede mx-auto mt-6 max-w-xl">
              We'll take a look at your message and get back to you with a useful next step. You
              don't need to prepare a lengthy brief or presentation before contacting us.
            </p>
          </div>

          <div className="relative mt-16">
            {/* connecting rail */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-[44px] hidden md:block"
            >
              <div className="mx-auto h-px max-w-[78%] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>

            {/* Cards stay in normal document flow so they remain visible even if a scroll animation has not run. */}
            <div className="grid gap-6 md:grid-cols-3 md:gap-5">
              {expectations.map((e, i) => (
                <div key={e.title} className="group relative flex h-full flex-col">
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
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Fit + not-fit + how to write a good message */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Fit
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                It tends to work when…
              </h2>
              <ul className="mt-6 space-y-3">
                {goodFit.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft"
                  >
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm leading-relaxed text-foreground/85">{g}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 font-display text-xl font-semibold">
                …and probably not the right call when
              </h3>
              <ul className="mt-4 space-y-3">
                {notQuite.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-3 rounded-xl border border-dashed border-border bg-surface p-4"
                  >
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
                    <span className="text-sm leading-relaxed text-muted-foreground">{g}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-foreground/85">
                Not sure whether your idea is ready? That's fine. Tell us what you're thinking about
                and we can help you work out what needs to be understood first.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Write us a useful message
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    You don't need a complete brief. Start with what you're trying to achieve,
                    what's happening today and anything you already know could affect the work. A
                    rough explanation is enough to begin.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    If you can, a line on each of these makes the reply sharper. Leave out anything
                    you don't know yet:
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-foreground/85">
                    <li>
                      <div className="font-semibold text-foreground">The outcome you want</div>
                      <div className="mt-0.5 leading-relaxed">
                        In plain language. You can describe a system, a constraint, a business
                        problem, or an idea that is still taking shape.
                      </div>
                    </li>
                    <li>
                      <div className="font-semibold text-foreground">A rough timeline</div>
                      <div className="mt-0.5 leading-relaxed">
                        This quarter, this year, or still exploratory.
                      </div>
                    </li>
                    <li>
                      <div className="font-semibold text-foreground">A budget range, if known</div>
                      <div className="mt-0.5 leading-relaxed">
                        Even an order of magnitude is useful. It's fine if you don't have one yet.
                      </div>
                    </li>
                    <li>
                      <div className="font-semibold text-foreground">
                        Constraints or existing systems
                      </div>
                      <div className="mt-0.5 leading-relaxed">
                        One or two things we should know about, if you have them.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Prefer to speak with us directly?
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    You can also reach us by email or phone, or visit our office in Ahmedabad.
                  </p>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Mail className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Email</div>
                        <a
                          href={`mailto:${site.email}`}
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          {site.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Phone className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Phone</div>
                        <a
                          href={`tel:${site.phone.replace(/\s/g, "")}`}
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          {site.phone}
                        </a>
                        <div className="mt-1 text-xs text-muted-foreground">{officeHours}</div>
                        <div className="text-xs text-muted-foreground">
                          India Standard Time (IST, UTC+5:30)
                        </div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <MapIcon className="size-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">Office</div>
                        <a
                          href={officeMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          {officeAddress}
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FAQ
        items={contactFaqs}
        eyebrow="Questions"
        title={
          <>
            The ones that come up <span className="text-gradient-brand">before a project.</span>
          </>
        }
        lead="Pricing, who does the work, and what happens after launch."
      />

      <section className="py-20 md:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-deep md:text-4xl">
              Ready to talk about{" "}
              <span className="text-gradient-brand">what you're working on?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              You don't need a complete plan to get started. Tell us what you want to build, improve
              or understand better. We'll help you work out a sensible next step.
            </p>
            <a
              href="#contact-form"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:bg-primary/90"
            >
              Start a conversation
              <ArrowRight className="size-4" />
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
