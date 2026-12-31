import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

type TraceStep = {
  id: string;
  label: string;
  state: string;
  detail: string;
};

type Trace = {
  id: string;
  label: string;
  request: string;
  steps: TraceStep[];
};

/**
 * Illustrative traces. Each one follows a real control path, not a live system
 * and not a client project. Nothing here is a measurement.
 */
const traces: Trace[] = [
  {
    id: "answer",
    label: "Same questions",
    request:
      "Customers keep asking whether a part fits, and whether they can return it. The support team looks up the same answer many times a day.",
    steps: [
      {
        id: "ask",
        label: "The question",
        state: "A customer asks in their own words",
        detail:
          "The question arrives on the website or in the help desk. The team does not have to stop and search for it.",
      },
      {
        id: "find",
        label: "Find the answer",
        state: "The product sheet and the returns policy",
        detail:
          "The chatbot looks in the documents the business has approved. It does not answer from memory, and it does not open files this customer should not see.",
      },
      {
        id: "reply",
        label: "Reply",
        state: "A clear answer, with the page it came from",
        detail:
          "The customer gets the fit and the return rule in plain language. The reply can point to the page, so the answer can be checked.",
      },
      {
        id: "unsure",
        label: "When unsure",
        state: "No guessing",
        detail:
          "If the documents do not cover the question, the chatbot says so. It does not invent a fit or a return rule.",
      },
      {
        id: "person",
        label: "A person",
        state: "The harder question goes to the team",
        detail:
          "The team receives the conversation and the pages already checked. The customer does not have to start again.",
      },
    ],
  },
  {
    id: "act",
    label: "A stuck task",
    request:
      "A customer says two items arrived damaged. Someone has to find the order, check the return window, and prepare a credit before anyone can reply.",
    steps: [
      {
        id: "read",
        label: "Read the request",
        state: "The message and the invoice",
        detail:
          "The work starts from the customer message. Nothing on the account is changed yet.",
      },
      {
        id: "find",
        label: "Find the records",
        state: "The order and the return window",
        detail:
          "The system looks up only the records this task needs. It does not browse the rest of the account.",
      },
      {
        id: "prepare",
        label: "Prepare the credit",
        state: "Amount, reason, and the records used",
        detail:
          "The credit is drafted and left for review. The invoice stays as it was until someone agrees.",
      },
      {
        id: "approve",
        label: "Ask first",
        state: "A person approves or rejects it",
        detail:
          "A credit changes what the customer is owed, so it waits. The person sees the amount and the reason before anything is posted.",
      },
      {
        id: "done",
        label: "Finish",
        state: "One credit, and a record of the decision",
        detail:
          "Once approved, the credit is posted once. The same request cannot create a second credit, and the team can see who approved it.",
      },
    ],
  },
  {
    id: "document",
    label: "Typing invoices",
    request:
      "Supplier invoices arrive as scans, each in a different layout. Someone types the supplier, the date, and the total into the accounts, and a mistyped total is easy to miss.",
    steps: [
      {
        id: "read",
        label: "Read the scan",
        state: "The invoice is read from the scan",
        detail:
          "The invoice is read from the scan. If the page cannot be read, a person gets the image. The system does not guess the figures.",
      },
      {
        id: "pick",
        label: "Pick out the details",
        state: "Supplier, date, invoice number, and total",
        detail:
          "The details that have to be typed today are taken from the page. Nobody has to retype a clear invoice.",
      },
      {
        id: "check",
        label: "Check the figures",
        state: "The total, and whether this invoice is new",
        detail:
          "The total is checked against the lines on the invoice. The invoice number is checked so the same bill is not paid twice.",
      },
      {
        id: "review",
        label: "Hold the unclear ones",
        state: "A person sees the scan and the figures",
        detail:
          "If a figure is hard to read, or the total does not match, the invoice waits. The person sees the scan beside the figures and the reason it stopped.",
      },
      {
        id: "post",
        label: "Update the accounts",
        state: "A checked invoice is entered once",
        detail:
          "An invoice that passes is entered in the accounting system. A checked invoice is not typed in a second time.",
      },
    ],
  },
  {
    id: "embed",
    label: "Long tickets",
    request:
      "A support ticket has a long history. The person answering has to read all of it before they can write a reply, and the next person has to read it again.",
    steps: [
      {
        id: "open",
        label: "Open the ticket",
        state: "The reply starts on the same screen",
        detail:
          "The person stays in the help desk. They do not copy the ticket into another tool.",
      },
      {
        id: "summary",
        label: "Sum it up",
        state: "What the customer asked, and what was already said",
        detail:
          "A short summary sits on the ticket. The person can see the point of the conversation without rereading every message.",
      },
      {
        id: "draft",
        label: "Draft the reply",
        state: "A suggested answer, not yet sent",
        detail:
          "A reply is drafted from the ticket and its history. It waits in the reply box. It is not sent on its own.",
      },
      {
        id: "review",
        label: "The person decides",
        state: "Edit, accept, or discard",
        detail:
          "The person answering still owns the reply. They can change the wording, use it, or throw it away.",
      },
      {
        id: "sent",
        label: "Send",
        state: "The customer hears back, and the ticket stays the record",
        detail:
          "The reply goes out only after the person approves it. The ticket still shows what was sent.",
      },
    ],
  },
];

const STEP_MS = 2800;

export function AIRequestTrace() {
  const reduce = useReducedMotion();
  const labelId = useId();
  const [traceId, setTraceId] = useState(traces[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const trace = traces.find((item) => item.id === traceId) ?? traces[0];
  const step = trace.steps[stepIndex] ?? trace.steps[0];
  const running = !reduce && !held && !hovered && inView;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % trace.steps.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [running, trace.steps.length, trace.id]);

  const selectTrace = (id: string) => {
    setTraceId(id);
    setStepIndex(0);
    setHeld(true);
  };

  const selectStep = (index: number) => {
    setStepIndex(index);
    setHeld(true);
  };

  return (
    <div
      className="overflow-hidden rounded-[28px] border border-border bg-card shadow-soft"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHeld(true)}
    >
      <div className="flex flex-col gap-4 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <div className="caption-mono text-primary">Example</div>
          <p className="mt-1 text-sm text-muted-foreground">
            A common problem, and the steps AI can take on it.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kind of work">
          {traces.map((item) => {
            const active = item.id === trace.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={labelId}
                onClick={() => selectTrace(item.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background text-foreground/75 hover:border-primary/40 hover:text-primary",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div id={labelId} role="tabpanel">
        <p className="border-b border-border px-5 py-4 text-sm leading-relaxed text-foreground/85 sm:px-7">
          {trace.request}
        </p>
        <div className="grid lg:grid-cols-12">
          <div className="order-2 border-t border-border px-5 py-6 sm:px-7 lg:order-1 lg:col-span-5 lg:border-t-0 lg:border-r">
            <ol className="space-y-1">
              {trace.steps.map((item, index) => {
                const active = index === stepIndex;
                const done = index < stepIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectStep(index)}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition",
                        active ? "bg-primary-soft" : "hover:bg-surface",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 font-mono text-[11px] font-semibold tracking-[0.16em]",
                          active || done ? "text-primary" : "text-muted-foreground",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block text-sm font-semibold",
                            active ? "text-foreground" : "text-foreground/75",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                          {item.state}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <motion.div
            className="relative order-1 px-5 py-6 sm:px-7 lg:order-2 lg:col-span-7"
            onViewportEnter={() => setInView(true)}
            onViewportLeave={() => setInView(false)}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="caption-mono text-muted-foreground">
                Step {String(stepIndex + 1).padStart(2, "0")} of{" "}
                {String(trace.steps.length).padStart(2, "0")}
              </div>
              <div className="caption-mono text-primary">
                {running ? "Playing" : "Paused"}
              </div>
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-surface">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={false}
                animate={{ width: `${((stepIndex + 1) / trace.steps.length) * 100}%` }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${trace.id}-${step.id}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {step.label}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {step.state}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/80">
                  {step.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  After
                </div>
                <p className="mt-1 text-sm leading-snug text-foreground/85">
                  {stepIndex === 0 ? "The problem above" : trace.steps[stepIndex - 1].state}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Next
                </div>
                <p className="mt-1 text-sm leading-snug text-foreground/85">
                  {stepIndex === trace.steps.length - 1
                    ? "The work is done"
                    : trace.steps[stepIndex + 1].label}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
