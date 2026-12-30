import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { submitContact } from "@/lib/submit-contact";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  Mail,
  Sparkles,
  Bot,
  Cloud,
  Shield,
  Cpu,
  Workflow,
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  Server,
  MessagesSquare,
  Link2,
  CircleHelp,
  RefreshCw,
} from "lucide-react";
import { ContactDataNotice } from "@/components/sections/ContactDataNotice";
import type { LegalContent } from "@/data/legal/shared";
import { site } from "@/data/site";
import { useSiteStatus } from "@/lib/use-site-status";

const interests = [
  { id: "ai-agents", label: "AI Agents", icon: Bot },
  { id: "automation", label: "Automation", icon: Workflow },
  { id: "cloud", label: "Cloud", icon: Cloud },
  { id: "security", label: "Cyber Security", icon: Shield },
  { id: "engineering", label: "Engineering", icon: Cpu },
  { id: "custom-software", label: "Custom software development", icon: Code2 },
  { id: "web", label: "Web development", icon: Globe },
  { id: "mobile", label: "Mobile app development", icon: Smartphone },
  { id: "existing-systems", label: "Existing system improvements", icon: RefreshCw },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "consulting", label: "Technology consulting", icon: MessagesSquare },
  { id: "managed-it", label: "Managed IT services", icon: Server },
  { id: "other", label: "Not sure yet", icon: CircleHelp },
];

const budgets = [
  { value: "< $25K", label: "< $25K" },
  { value: "$25K to $75K", label: "$25K to $75K" },
  { value: "$75K to $250K", label: "$75K to $250K" },
  { value: "$250K+", label: "$250K+" },
  { value: "Not sure yet", label: "Not sure yet" },
];

export function ContactForm({ id, notice }: { id?: string; notice?: LegalContent | null }) {
  const { legalPaths } = useSiteStatus();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("Not sure yet");

  function toggle(idv: string) {
    setPicked((p) => (p.includes(idv) ? p.filter((x) => x !== idv) : [...p, idv]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = new FormData(e.currentTarget);
    setError(null);
    setPending(true);
    try {
      const result = await submitContact({
        data: {
          firstName: String(form.get("firstName") ?? ""),
          lastName: String(form.get("lastName") ?? ""),
          email: String(form.get("email") ?? ""),
          company: String(form.get("company") ?? ""),
          companyWebsite: String(form.get("companyWebsite") ?? ""),
          message: String(form.get("message") ?? ""),
          interests: picked,
          budget,
          website: String(form.get("website") ?? ""),
        },
      });
      if (result.ok) {
        setSubmitted(true);
      } else {
        setError(result.error);
      }
    } catch {
      setError(`We couldn't send your message. Please try again, or email ${site.email}.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <section id={id} className="relative scroll-mt-28 overflow-hidden py-24 md:py-32">
      {/* ambient blobs */}
      <div
        aria-hidden
        className="absolute -left-32 top-10 -z-10 size-[420px] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-10 -z-10 size-[420px] rounded-full bg-primary-light/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 grid-pattern-blue opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* LEFT. Narrative + contact rails */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" />
              We reply within 1 business day
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Tell us what you're <span className="text-gradient-brand">working on.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              You don't need to prepare a formal proposal or a lengthy brief. A little context is
              enough to begin. Tell us what you want to build, what needs to improve, or where
              you're running into difficulty.
            </p>

            {/* illustrative example of a message and a reply */}
            <div className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Mail className="size-3.5" />
                An example
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                These are illustrative examples, not customer conversations.
              </p>
              <div className="mt-4 space-y-3">
                <ChatBubble side="them" name="Your message">
                  The platform that runs orders and billing can't take a change without an outage. I
                  need one workflow off it, with the rest of the business still running.
                </ChatBubble>
                <ChatBubble side="us" name={site.name}>
                  Thanks. This is enough to start. We'll write back with a couple of questions, and
                  two times for a short call if that would help.
                </ChatBubble>
                <div className="font-mono text-[11px] text-muted-foreground">
                  The reply comes by email.
                </div>
              </div>
              <div className="mt-5 space-y-3 border-t border-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Another example, if the idea is still taking shape
                </p>
                <ChatBubble side="them" name="Your message">
                  I have an idea for a booking app. Right now we take requests by phone and
                  spreadsheet. I'm not sure what to build first.
                </ChatBubble>
                <ChatBubble side="us" name={site.name}>
                  Thanks. A rough description is enough. We'll ask a few questions and help you work
                  out a sensible first step.
                </ChatBubble>
              </div>
            </div>

            <a
              href={`mailto:${site.email}`}
              className="group mt-10 flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft transition hover:border-primary/30 hover:shadow-[0_24px_48px_-28px_rgba(4,102,200,0.35)]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary transition-transform duration-500 group-hover:scale-105">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Or write directly
                </span>
                <span className="mt-1.5 block truncate font-display text-lg font-semibold tracking-tight text-foreground group-hover:text-primary">
                  {site.email}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  A team member replies within one business day.
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
            </a>
          </Reveal>

          {/* RIGHT. Creative form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-brand opacity-20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/95 shadow-elevate backdrop-blur">
                {/* top accent bar */}
                <div className="h-1.5 w-full bg-gradient-brand" />

                <div className="p-7 md:p-10">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-16 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 220, damping: 14 }}
                          className="grid size-16 place-items-center rounded-full bg-gradient-brand text-white shadow-glow"
                        >
                          <Check className="size-7" />
                        </motion.div>
                        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                          Message received.
                        </h3>
                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                          Thanks for getting in touch. A team member will reply by email within one
                          business day.
                        </p>
                        <button
                          onClick={() => {
                            setPicked([]);
                            setBudget("Not sure yet");
                            setError(null);
                            setSubmitted(false);
                          }}
                          className="mt-6 text-sm font-medium text-primary hover:underline"
                        >
                          Send another →
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={onSubmit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-7"
                      >
                        <div
                          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                          aria-hidden="true"
                        >
                          <label>
                            Leave this field empty
                            <input
                              name="website"
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                              aria-hidden="true"
                            />
                          </label>
                        </div>
                        {/* step 1. Interest chips */}
                        <FieldGroup
                          step="01"
                          label="What would you like help with?"
                          help="Choose at least one area that's close to what you need, including improvements to software you already use. If the work isn't fully defined yet, choose 'Not sure yet'."
                        >
                          <div className="flex flex-wrap gap-2">
                            {interests.map(({ id: i, label, icon: Icon }) => {
                              const on = picked.includes(i);
                              return (
                                <button
                                  type="button"
                                  key={i}
                                  onClick={() => toggle(i)}
                                  aria-pressed={on}
                                  className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition ${
                                    on
                                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                                      : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary-soft"
                                  }`}
                                >
                                  <Icon className="size-3.5" />
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                        </FieldGroup>

                        {/* step 2. About you */}
                        <FieldGroup step="02" label="About you">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="firstName"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                              >
                                First name
                              </label>
                              <Input
                                required
                                id="firstName"
                                name="firstName"
                                autoComplete="given-name"
                                className="rounded-xl"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="lastName"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                              >
                                Last name
                              </label>
                              <Input
                                required
                                id="lastName"
                                name="lastName"
                                autoComplete="family-name"
                                className="rounded-xl"
                              />
                            </div>
                          </div>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="email"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                              >
                                Email address
                              </label>
                              <Input
                                required
                                id="email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                className="rounded-xl"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="company"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                              >
                                Company{" "}
                                <span className="font-normal text-muted-foreground">
                                  (optional)
                                </span>
                              </label>
                              <Input
                                id="company"
                                name="company"
                                autoComplete="organization"
                                className="rounded-xl"
                              />
                            </div>
                          </div>
                          <div className="mt-3">
                            <label
                              htmlFor="companyWebsite"
                              className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                              Website{" "}
                              <span className="font-normal text-muted-foreground">(optional)</span>
                            </label>
                            <Input
                              id="companyWebsite"
                              name="companyWebsite"
                              type="text"
                              inputMode="url"
                              autoComplete="url"
                              placeholder="https://"
                              className="rounded-xl"
                            />
                          </div>
                        </FieldGroup>

                        {/* step 3. Budget */}
                        <FieldGroup
                          step="03"
                          label="Estimated budget"
                          help="Optional. If you have a range in mind, even an order of magnitude helps. If you don't know yet, leave Not sure yet selected."
                        >
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {budgets.map((b) => {
                              const on = budget === b.value;
                              return (
                                <button
                                  type="button"
                                  key={b.value}
                                  onClick={() => setBudget(b.value)}
                                  aria-pressed={on}
                                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                                    on
                                      ? "border-primary bg-primary-soft text-primary"
                                      : "border-border text-foreground hover:border-primary/40"
                                  }`}
                                >
                                  {b.label}
                                </button>
                              );
                            })}
                          </div>
                        </FieldGroup>

                        {/* step 4. Message */}
                        <FieldGroup
                          step="04"
                          label="A few details"
                          help="Tell us what you're trying to achieve, what's happening today, or what isn't working as expected. You don't need to know the technical solution yet."
                        >
                          <label htmlFor="message" className="sr-only">
                            A few details
                          </label>
                          <Textarea
                            required
                            id="message"
                            name="message"
                            rows={6}
                            placeholder="What are you trying to get done?"
                            className="min-h-[140px] rounded-xl"
                          />
                        </FieldGroup>

                        <div className="flex flex-col gap-3 pt-2">
                          {error && (
                            <p role="alert" className="text-sm text-destructive">
                              {error}
                            </p>
                          )}
                          {notice ? <ContactDataNotice notice={notice} /> : null}
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              When you submit this form, Triodec uses the information you provide to
                              respond to your enquiry and discuss your requirements.
                              {legalPaths.includes("/privacy") ? (
                                <>
                                  {" "}
                                  Read our{" "}
                                  {/* Opens in a new tab so a half-written enquiry isn't lost. */}
                                  <Link
                                    to="/privacy"
                                    hash="contact-form-data"
                                    target="_blank"
                                    className="text-primary underline underline-offset-4 hover:no-underline"
                                  >
                                    Privacy Policy
                                    <span className="sr-only"> (opens in a new tab)</span>
                                  </Link>
                                  .
                                </>
                              ) : null}
                            </p>
                            <Button
                              type="submit"
                              size="lg"
                              disabled={pending || picked.length === 0}
                              className="group rounded-full bg-primary px-6 text-primary-foreground shadow-glow hover:bg-primary/90"
                            >
                              {pending ? "Sending…" : "Send enquiry"}
                              <ArrowRight className="ml-1 size-4 transition group-hover:translate-x-0.5" />
                            </Button>
                          </div>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FieldGroup({
  step,
  label,
  help,
  children,
}: {
  step: string;
  label: string;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            {step}
          </span>
          <span className="text-sm font-semibold text-foreground">{label}</span>
        </div>
        {help && <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{help}</p>}
      </div>
      {children}
    </div>
  );
}

function ChatBubble({
  side,
  name,
  children,
}: {
  side: "us" | "them";
  name: string;
  children: React.ReactNode;
}) {
  const us = side === "us";
  return (
    <div className={`flex ${us ? "justify-start" : "justify-end"}`}>
      <div className="max-w-[85%]">
        <div
          className={`mb-1 text-[10px] font-semibold uppercase tracking-wider ${us ? "text-primary" : "text-muted-foreground"}`}
        >
          {name}
        </div>
        <div
          className={`rounded-2xl px-3.5 py-2 text-sm ${
            us
              ? "bg-primary text-primary-foreground rounded-bl-sm"
              : "bg-surface text-foreground rounded-br-sm"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
