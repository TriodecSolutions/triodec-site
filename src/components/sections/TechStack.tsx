import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { AtmosphereLayer } from "@/components/system-visuals/AtmosphereLayer";
import {
  Layout, Server, Database, Cloud, ShieldCheck, GitBranch, Sparkles,
} from "lucide-react";

type Category = {
  id: string;
  label: string;
  icon: typeof Layout;
  blurb: string;
  items: string[];
};

const categories: Category[] = [
  {
    id: "ai",
    label: "AI",
    icon: Sparkles,
    blurb: "Models and tools we pick for the job, not because of a partnership.",
    items: ["OpenAI", "Anthropic", "LangChain", "LlamaIndex", "Pinecone", "Weaviate", "Hugging Face"],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: Layout,
    blurb: "Marketing sites, product UI, and the screens operators stare at all day.",
    items: ["React", "Next.js", "Angular", "Vue", "TypeScript", "React Native", "Flutter", "Tailwind"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    blurb: "APIs, background jobs, and the services that have to stay up.",
    items: ["Node.js", "Python", "Django", "FastAPI", "Flask", ".NET", "Java", "Ruby on Rails", "PHP"],
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    blurb: "Whatever fits the workload. Transactions, search, and vector search, wired together.",
    items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Cassandra", "Elasticsearch", "Redis", "pgvector"],
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    blurb: "AWS and Azure for the systems a company already runs. We watch the bill.",
    items: ["AWS", "Azure", "Cloudflare", "Vercel"],
  },
  {
    id: "qa",
    label: "Quality",
    icon: ShieldCheck,
    blurb: "Unit, integration, load, and checks on the AI answers before a release.",
    items: ["Vitest", "Playwright", "Jest", "Mocha", "JMeter", "SoapUI", "Appium", "Postman"],
  },
  {
    id: "devops",
    label: "DevOps",
    icon: GitBranch,
    blurb: "Pipelines, Terraform, containers, and enough logging to see what broke.",
    items: ["GitHub Actions", "Jenkins", "CircleCI", "AWS CodePipeline", "Terraform", "Docker", "Kubernetes", "Bitbucket"],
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
            <div className="editorial-eyebrow">The stack</div>
            <h2 className="display-section mt-5 text-ink-deep">
              Tools we
              <br />
              <span className="text-gradient-brand">work with.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="lede">
              Platforms we use on the work: cloud, apps, data, and the tools
              around a release.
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
                {current.label} layer
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-deep/70">
                {current.blurb}
              </p>
              <div className="mt-6 caption-mono text-ink-deep/50">
                {current.items.length} platforms shipped
              </div>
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
                  style={{ maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)" }}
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
                      <div className="mt-1.5 caption-mono text-ink-deep/45 normal-case tracking-wider">
                        in production
                      </div>
                      <span className="absolute right-3 top-3 size-1.5 rounded-full bg-emerald-500/80 opacity-0 transition group-hover:opacity-100" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
