import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ContactPreview() {
  return (
    <section className="section-breathe">
      <Container>
        <Reveal className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 shadow-elevate md:p-12">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Start the conversation
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Start with a 30-minute call.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Drop your work email. We'll reply within one business day with a few sharp questions and a suggested next step. No slide deck, no sales loop.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  form.reset();
                }}
                className="mt-6 flex flex-col gap-3 sm:flex-row"
              >
                <Input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="rounded-full"
                />
                <Button type="submit" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Request a call <ArrowRight className="ml-1 size-4" />
                </Button>
              </form>
            </div>
            <div className="md:col-span-5 md:border-l md:border-border md:pl-8">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Have more to share?
              </div>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-2 font-display text-base font-semibold text-foreground hover:text-primary"
              >
                <Mail className="size-4" /> Open the full contact form
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Tell us the problem, the timeline and the budget range. We'll route you to the right team on the first reply.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
