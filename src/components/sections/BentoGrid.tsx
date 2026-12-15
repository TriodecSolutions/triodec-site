import { Link } from "@tanstack/react-router";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import {
  Bot,
  BrainCircuit,
  Workflow,
  Plug,
  Cloud,
  ShieldCheck,
  Code2,
  Smartphone,
  Sparkles,
  ArrowUpRight,
  Activity,
  Database,
} from "lucide-react";

type Cell = {
  title: string;
  desc: string;
  href?: string;
  to?: string;
  params?: Record<string, string>;
  icon: typeof Bot;
  span?: string;
  metric?: string;
  metricLabel?: string;
  tone?: "light" | "deep" | "soft";
};

const cells: Cell[] = [
  {
    title: "AI Chatbots",
    desc: "RAG-grounded assistants that resolve tickets and qualify leads.",
    icon: Bot,
    to: "/ai/$slug",
    params: { slug: "ai-chatbots" },
    span: "lg:col-span-4 lg:row-span-2",
    metric: "92%",
    metricLabel: "Containment",
    tone: "deep",
  },
  {
    title: "Intelligent Automation",
    desc: "End-to-end workflow automation with reasoning.",
    icon: Workflow,
    to: "/ai/$slug",
    params: { slug: "intelligent-automation" },
    span: "lg:col-span-4",
    tone: "soft",
  },
  {
    title: "AI Agents",
    desc: "Tool-using agents across CRM, ERP and ticketing.",
    icon: BrainCircuit,
    to: "/ai/$slug",
    params: { slug: "ai-agents" },
    span: "lg:col-span-4",
    tone: "light",
  },
  {
    title: "Cyber Security",
    desc: "24/7 SOC, MDR, EDR and SOC 2 readiness.",
    icon: ShieldCheck,
    to: "/solutions/$slug",
    params: { slug: "cyber-security" },
    span: "lg:col-span-3",
    tone: "light",
  },
  {
    title: "Cloud Services",
    desc: "AWS · Azure · GCP migration and FinOps.",
    icon: Cloud,
    to: "/solutions/$slug",
    params: { slug: "cloud-services" },
    span: "lg:col-span-3",
    tone: "light",
  },
  {
    title: "AI Integrations",
    desc: "AI inside Salesforce, HubSpot, Zendesk and Slack.",
    icon: Plug,
    to: "/ai/$slug",
    params: { slug: "ai-integrations" },
    span: "lg:col-span-3",
    metric: "12+",
    metricLabel: "Connectors",
    tone: "soft",
  },
  {
    title: "Generative AI",
    desc: "Bespoke copilots and content engines.",
    icon: Sparkles,
    to: "/ai/$slug",
    params: { slug: "generative-ai-development" },
    span: "lg:col-span-3",
    tone: "light",
  },
  {
    title: "Web & Mobile",
    desc: "React, RN and native apps shipped to App-Store quality.",
    icon: Code2,
    to: "/solutions/$slug",
    params: { slug: "web-development" },
    span: "lg:col-span-4",
    tone: "light",
  },
  {
    title: "Mobile",
    desc: "iOS, Android and React Native.",
    icon: Smartphone,
    to: "/solutions/$slug",
    params: { slug: "mobile-development" },
    span: "lg:col-span-4",
    tone: "light",
  },
  {
    title: "Data & Vector",
    desc: "Pinecone, pgvector, Snowflake and Databricks.",
    icon: Database,
    href: "#",
    span: "lg:col-span-4",
    tone: "soft",
  },
];

export function BentoGrid() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="The full stack"
          title={<>One partner for <span className="text-gradient-brand">AI and the IT</span> that runs it.</>}
          lead="From the agent layer down to the network closet. Designed, integrated and operated by one senior team."
        />
        <Stagger className="mt-14 grid gap-4 lg:grid-cols-12 lg:auto-rows-[180px]">
          {cells.map((c) => (
            <StaggerItem key={c.title} className={c.span}>
              <BentoCard {...c} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

function BentoCard(c: Cell) {
  const isDeep = c.tone === "deep";
  const isSoft = c.tone === "soft";
  const Icon = c.icon;
  const inner = (
    <div
      className={[
        "premium-card group relative h-full overflow-hidden rounded-3xl p-6",
        isDeep ? "gradient-border" : "",
      ].join(" ")}
    >
      {isDeep && (
        <div aria-hidden className="absolute inset-0 grid-pattern-blue opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_75%)]" />
      )}
      {isSoft && (
        <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-primary/10 blur-3xl" />
      )}
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span
            className={[
              "grid size-11 place-items-center rounded-xl shadow-soft",
              isDeep ? "bg-gradient-brand text-white" : "bg-primary-soft text-primary",
            ].join(" ")}
          >
            <Icon className="size-5" />
          </span>
          <ArrowUpRight
            className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </div>

        <div className="mt-auto pt-6">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {c.title}
          </h3>
          <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
            {c.desc}
          </p>

          {c.metric && (
            <div className="mt-4 flex items-baseline gap-2">
              <Activity className="size-4 text-primary" />
              <span className="font-display text-2xl font-semibold text-foreground">{c.metric}</span>
              <span className="text-xs text-muted-foreground">{c.metricLabel}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (c.to) {
    return (
      <Link to={c.to} params={c.params} className="block h-full">
        {inner}
      </Link>
    );
  }
  return <a href={c.href || "#"} className="block h-full">{inner}</a>;
}
