import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import { Layout, Server, Database, Cloud, ShieldCheck, Sparkles } from "lucide-react";

type Category = {
  id: string;
  label: string;
  icon: typeof Layout;
  blurb: string;
  items: string[];
};

const categories: Category[] = [
  {
    id: "web",
    label: "Web",
    icon: Layout,
    blurb:
      "React, Next.js, TypeScript, and related frontend tools for sites, portals, and product screens. The aim is a clear interface that a team can keep extending.",
    items: ["React", "Next.js", "TypeScript", "Angular", "Vue", "Tailwind"],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Layout,
    blurb:
      "iOS and Android apps, native or in shared code. We choose Swift, Kotlin, React Native, or Flutter according to the product, the devices, and the features required.",
    items: ["iOS", "Android", "Swift", "Kotlin", "React Native", "Flutter"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    blurb:
      "Node.js, Python, Ruby on Rails, and other backend stacks used for APIs, background work, and the rules a business application has to follow. Public projects include Rails platforms and a Django application with mailbox add-ins.",
    items: [
      "Node.js",
      "Python",
      "Django",
      "FastAPI",
      "Flask",
      ".NET",
      "Java",
      "Ruby on Rails",
      "PHP",
    ],
  },
  {
    id: "database",
    label: "Data",
    icon: Database,
    blurb:
      "PostgreSQL and other databases, plus search where the product needs it. The data model is part of the product, especially for jobs, bookings, invoices, and accounts.",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "MongoDB",
      "Cassandra",
      "Elasticsearch",
      "Redis",
      "pgvector",
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    blurb:
      "Cloud platforms including AWS and Azure, with containers, pipelines, and infrastructure written down so a release can be repeated.",
    items: [
      "AWS",
      "Azure",
      "Cloudflare",
      "Vercel",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
    ],
  },
  {
    id: "ai",
    label: "AI",
    icon: Sparkles,
    blurb:
      "AI development is not one pattern. RAG lets a model answer from your own documents, tickets, or product data. A small, stable set of files can sometimes sit in a long context window instead. GraphRAG helps when the questions depend on how records connect. Agentic RAG lets the model search again when the first result is thin. We also integrate language models into products people already use, build agents that carry a defined task with approval on risky steps, and use evaluations and guardrails so the work can be checked.",
    items: [
      "RAG",
      "GraphRAG",
      "Agentic RAG",
      "Long context",
      "AI agents",
      "LLM integration",
      "Fine-tuning",
      "Evaluations",
    ],
  },
  {
    id: "qa",
    label: "Quality",
    icon: ShieldCheck,
    blurb:
      "Testing, access control, secrets handling, and notes for a review are part of delivery when the project needs them. This work sits inside the software we build.",
    items: ["Vitest", "Playwright", "Jest", "Mocha", "JMeter", "SoapUI", "Appium", "Postman"],
  },
];

export function TechStack() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active)!;

  return (
    <section className="relative overflow-hidden section-breathe">
      <AtmosphereLayer variant="soft" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="editorial-eyebrow">Technology</div>
            <h2 className="display-section mt-5 text-ink-deep">
              The stack follows
              <br />
              <span className="text-gradient-brand">the project.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              We choose languages, frameworks, and cloud services for the product, the existing
              systems, and the team that will live with the result. A long list of tools is not the
              same as project experience. The categories below are technologies we work with. The
              case studies show the kind of software those choices support.
            </p>
          </Reveal>
        </div>

        {/* Tab strip */}
        <div className="mt-16 flex flex-wrap gap-2">
          {categories.map((c) => {
            const isActive = c.id === active;
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={[
                  "group inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_rgba(4,102,200,0.55)]"
                    : "border border-[color:var(--border)] bg-white text-ink-deep/70 hover:border-primary/40 hover:text-primary",
                ].join(" ")}
                aria-pressed={isActive}
              >
                <Icon className="size-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Content panel */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="caption-mono text-primary">
                0{categories.findIndex((c) => c.id === current.id) + 1} · {current.label}
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink-deep">
                {current.label}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-deep/70">{current.blurb}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + "-grid"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-8"
            >
              <div className="surface-floating relative overflow-hidden rounded-[28px] p-8 md:p-10">
                {/* light grid backdrop */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-50 grid-pattern-blue"
                  style={{
                    maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
                  }}
                />
                <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {current.items.map((it, i) => (
                    <motion.div
                      key={it}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative rounded-2xl border border-[color:var(--border)] bg-white/80 px-4 py-5 text-center backdrop-blur transition hover:border-primary/40 hover:shadow-[0_12px_30px_-15px_rgba(4,102,200,0.45)]"
                    >
                      <div className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-deep">
                        {it}
                      </div>
                      <span className="absolute right-3 top-3 size-1.5 rounded-full bg-emerald-500/80 opacity-0 transition group-hover:opacity-100" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="mt-12">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            See the technologies in context of the work
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
