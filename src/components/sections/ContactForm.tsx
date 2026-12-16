import { useState, type FormEvent } from "react";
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
  MapPin,
  Phone,
  Sparkles,
  Bot,
  Cloud,
  Shield,
  Cpu,
  Workflow,
  ArrowRight,
} from "lucide-react";
import { site } from "@/data/site";

const interests = [
  { id: "ai-agents", label: "AI Agents", icon: Bot },
  { id: "automation", label: "Automation", icon: Workflow },
  { id: "cloud", label: "Cloud", icon: Cloud },
  { id: "security", label: "Cyber Security", icon: Shield },
  { id: "engineering", label: "Engineering", icon: Cpu },
];

const budgets = ["< $25K", "$25K to $75K", "$75K to $250K", "$250K+"];
export function ContactForm({ id }: { id?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>(["ai-agents"]);
  const [budget, setBudget] = useState<string>("$25K to $75K");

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
    <section id={id} className="relative overflow-hidden py-24 md:py-32">
      {/* ambient blobs */}
      <div aria-hidden className="absolute -left-32 top-10 -z-10 size-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="absolute -right-32 bottom-10 -z-10 size-[420px] rounded-full bg-primary-light/20 blur-3xl" />
      <div aria-hidden className="absolute inset-0 -z-10 grid-pattern-blue opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* LEFT. Narrative + contact rails */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" />
              We reply within 1 business day
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Tell us what you're <span className="text-gradient-brand">trying to ship.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              No discovery decks. No 20-page RFPs. An engineer reads the message. A team member will reply within one business day.
            </p>

            {/* example of a message and the email reply */}
            <div className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Mail className="size-3.5" />
                An example
              </div>
              <div className="mt-4 space-y-3">
                <ChatBubble side="them" name="Your message">
                  The platform that runs orders and billing can't take a change without an outage. I need one workflow off it, with the rest of the business still running.
                </ChatBubble>
                <ChatBubble side="us" name={site.name}>
                  Thanks. This is enough to start. We'll write back with a couple of questions, and two times for a short call if that would help.
                </ChatBubble>
                <div className="font-mono text-[11px] text-muted-foreground">
                  We reply by email within one business day.
                </div>
              </div>
            </div>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Mail className="size-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">Email</div>
                  <a href={`mailto:${site.email}`} className="text-sm text-muted-foreground hover:text-primary">
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Phone className="size-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">Phone</div>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-primary">
                    {site.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">Office</div>
                  <div className="text-sm text-muted-foreground">{site.address}</div>
                </div>
              </li>
            </ul>
          </Reveal>

          {/* RIGHT. Creative form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-brand opacity-20 blur-2xl" />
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
                        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">Message received.</h3>
                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                          One of our engineers is reading it now. You'll hear back within one business day,
                          usually a lot sooner.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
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
                        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                          <label>
                            Website
                            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                          </label>
                        </div>
                        {/* step 1. Interest chips */}
                        <FieldGroup
                          step="01"
                          label="What do you want to build?"
                          help="Pick one or many. We'll route to the right team."
                        >
                          <div className="flex flex-wrap gap-2">
                            {interests.map(({ id: i, label, icon: Icon }) => {
                              const on = picked.includes(i);
                              return (
                                <button
                                  type="button"
                                  key={i}
                                  onClick={() => toggle(i)}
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
                            <Input required name="firstName" placeholder="First name" className="rounded-xl" />
                            <Input required name="lastName" placeholder="Last name" className="rounded-xl" />
                          </div>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            <Input required type="email" name="email" placeholder="Work email" className="rounded-xl" />
                            <Input name="company" placeholder="Company" className="rounded-xl" />
                          </div>
                        </FieldGroup>

                        {/* step 3. Budget */}
                        <FieldGroup step="03" label="Estimated budget">
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {budgets.map((b) => {
                              const on = budget === b;
                              return (
                                <button
                                  type="button"
                                  key={b}
                                  onClick={() => setBudget(b)}
                                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                                    on
                                      ? "border-primary bg-primary-soft text-primary"
                                      : "border-border text-foreground hover:border-primary/40"
                                  }`}
                                >
                                  {b}
                                </button>
                              );
                            })}
                          </div>
                        </FieldGroup>

                        {/* step 4. Message */}
                        <FieldGroup step="04" label="A few details">
                          <Textarea
                            required
                            name="message"
                            rows={5}
                            placeholder="What are you trying to get done?"
                            className="rounded-xl"
                          />
                        </FieldGroup>

                        <div className="flex flex-col gap-3 pt-2">
                          {error && (
                            <p role="alert" className="text-sm text-destructive">
                              {error}
                            </p>
                          )}
                          <div className="flex items-center justify-between gap-4">
                            <p className="text-xs text-muted-foreground">
                              By submitting you agree to our privacy policy.
                            </p>
                            <Button
                              type="submit"
                              size="lg"
                              disabled={pending || picked.length === 0}
                              className="group rounded-full bg-primary px-6 text-primary-foreground shadow-glow hover:bg-primary/90"
                            >
                              {pending ? "Sending…" : "Send message"}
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
      <div className="mb-3 flex items-baseline gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
          {step}
        </span>
        <span className="text-sm font-semibold text-foreground">{label}</span>
        {help && <span className="text-xs text-muted-foreground">· {help}</span>}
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
        <div className={`mb-1 text-[10px] font-semibold uppercase tracking-wider ${us ? "text-primary" : "text-muted-foreground"}`}>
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
