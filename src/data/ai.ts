import type { LucideIcon } from "lucide-react";
import {
  Bot,
  BrainCircuit,
  Workflow,
  Plug,
  Sparkles,
  Lightbulb,
} from "lucide-react";

export type AIService = {
  slug: string;
  title: string;
  /** Plain leading words of the H1 (no gradient). May be empty. */
  titlePrefix: string;
  /** Trailing word(s) of the H1 rendered with the brand gradient. */
  titleAccent: string;
  short: string;
  long: string;
  icon: LucideIcon;
  tldr: string;
  /** 2-3 paragraph long-form narrative for SEO and depth */
  overview: string[];
  capabilities: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  /** Concrete artifacts the engagement leaves behind */
  deliverables: string[];
  /** Real-world use cases / triggers */
  useCases: string[];
  /** Outcome metrics teams typically see */
  outcomes: { value: string; label: string }[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export const aiServices: AIService[] = [
  {
    slug: "ai-chatbots",
    title: "Super intelligent Chatbots",
    titlePrefix: "Super intelligent",
    titleAccent: "Chatbots",
    short:
      "A chatbot that answers from your docs and old tickets, and passes the chat to a person when it should.",
    long:
      "We build chatbots that look up your documentation, closed tickets, and product data before they answer. If the question is odd, or the bot is not sure, a person gets the transcript. We check a set of real questions before each release.",
    icon: Bot,
    tldr:
      "Answers come from your own material. Anything uncertain goes to a person. A first version after the approach and the source material are clear.",
    overview: [
      "The demo is rarely the problem. The real inbox is. People ask half a question, leave out the order number, or phrase the same thing three ways. If the bot invents an answer and someone senior sees it, the project stops.",
      "We start with what you already have: the docs, the closed tickets, the catalog, the runbooks. An answer has to point at something in that material. If it cannot, the chat goes to a person, with the transcript attached.",
      "The bot takes the questions that come in every day. The strange ones still reach someone on the team. Support can see what people keep asking, which is often more useful than the deflection number.",
    ],
    capabilities: [
      { title: "Answers from your material", description: "Docs, tickets, runbooks, and the product catalog, searched with Pinecone, pgvector, or Azure AI Search." },
      { title: "More than the website", description: "The same answers on the site, inside the product, in Slack or Teams, on WhatsApp, and on the phone." },
      { title: "A person takes over", description: "When the bot is unsure, a live agent gets the transcript and a short note on what the question seems to be." },
      { title: "Checks before a release", description: "We grade a fixed set of questions for being right, for tone, for speed, and for whether the ticket closed." },
      { title: "Limits on what it will say", description: "Topics it should refuse, personal details stripped out, and a log of what it told the customer." },
      { title: "A weekly read on the numbers", description: "How many chats it finished, what people asked, and where an answer was wrong." },
    ],
    process: [
      { step: "01", title: "Discover", description: "Which questions come in, where they come from, and which number you want to move." },
      { step: "02", title: "Design", description: "How it should sound, when it should refuse, and when a person should take the chat." },
      { step: "03", title: "Build", description: "Search over your docs, the test questions, the monitoring, and the look of the widget." },
      { step: "04", title: "Deploy", description: "A small group first. We compare the bot with how a person would have answered." },
      { step: "05", title: "Operate", description: "We fill the gaps in the docs and look at the numbers with you." },
    ],
    deliverables: [
      "The chatbot, live on the channels you pick",
      "Your docs and tickets indexed, with a way to refresh them",
      "A set of test questions we run before each release",
      "A dashboard for finished chats, satisfaction, and bad answers",
      "Notes for the support team on what to do when it breaks",
    ],
    useCases: [
      "Customer support for a shop or a software product with a lot of the same tickets",
      "An internal IT or HR desk that outgrew a click-through menu",
      "Questions on the marketing site, with the useful ones written into the CRM",
      "Help for dealers or partners who are not in your time zone",
      "A phone line that sorts the call before a person picks up",
    ],
    outcomes: [
      { value: "From your docs", label: "Answers from your material" },
      { value: "Person takes over", label: "When the bot is unsure" },
      { value: "Checked", label: "Before each release" },
    ],
    stack: ["OpenAI", "Anthropic", "Pinecone", "LangChain", "Zendesk", "Intercom", "Twilio"],
    faqs: [
      { q: "How accurate are the answers?", a: "We run a fixed set of questions before each release. If the bot is not sure, the chat goes to a person." },
      { q: "Can we keep our data private?", a: "Yes. We can run it in your own network, with your own encryption keys, in the EU, and with model providers that do not keep the prompts. Your data stays inside the boundary you set." },
      { q: "How is this different from a bot we could buy?", a: "A bought bot asks you to fit the company into its screens. We wire the answers to your docs and tickets, decide when a person takes over, and leave you a log of what it said." },
      { q: "Where can it live?", a: "On the website, inside the product, in Slack, in Microsoft Teams, on WhatsApp, by SMS, and on the phone through Twilio or Vonage. Same answers, different places." },
      { q: "How long does a first version take?", a: "We can’t commit a start date or length before the approach is discussed from the first call. That includes the test questions, the monitoring, and the handoff to a person. It is not just a chat window." },
      { q: "Do you stay on after it launches?", a: "If you want us to. That usually means a weekly look at questions the bot could not answer, more test cases, and a longer review every few months." },
    ],
  },
  {
    slug: "ai-agents",
    title: "Super intelligent Agents",
    titlePrefix: "Super intelligent",
    titleAccent: "Agents",
    short:
      "Agents that do a task in your systems, then stop. Anything expensive waits for a person.",
    long:
      "Beyond chat. These are agents that plan, call tools and complete tasks across CRMs, ticketing systems, ERPs and data platforms, with full observability and a human in the loop on the steps that matter.",
    icon: BrainCircuit,
    tldr:
      "Tool-using agents that perform multi-step business work with audit trails, approval gates and a kill switch you can actually find.",
    overview: [
      "Chatbots answer questions. Agents do work. The difference matters because most of the cost in your operations is not the conversation, it is the eight clicks across four systems that follow it.",
      "We build agents that combine an LLM planner with a tightly scoped set of tools: a CRM update, a ticket create, a database read, a refund issued, an email drafted. Each tool is hardened, idempotent and permissioned. Each high-stakes action passes through an approval gate. Every step is traced.",
      "The pattern unlocks a different conversation about ROI. Instead of asking how much faster a person can type with AI, you measure how many full workflows ran end-to-end without intervention, how many escalated cleanly, and how much human time the system gave back this month.",
    ],
    capabilities: [
      { title: "Tool calling", description: "Hardened JSON-schema tools across CRM, ERP, ticketing and internal APIs with retries and idempotency." },
      { title: "Planner-executor", description: "Decompose tasks into verifiable subtasks with checkpoints and replay." },
      { title: "Memory layers", description: "Episodic, semantic and procedural memory with TTL, scoping and PII rules." },
      { title: "Approval gates", description: "Human review for high-stakes actions, with full audit trails and one-click rollback." },
      { title: "Observability", description: "Trace every prompt, tool call and decision in OpenTelemetry. Replay failed runs deterministically." },
      { title: "Cost controls", description: "Per-task budgets, model routing and aggressive cache reuse to keep run-rate predictable." },
    ],
    process: [
      { step: "01", title: "Map workflow", description: "Identify the highest-leverage repeatable process and write down what 'done' looks like." },
      { step: "02", title: "Tool design", description: "Define schemas, permissions, idempotency and retry semantics for every action the agent can take." },
      { step: "03", title: "Agent build", description: "Plan, evaluate and harden. Run in shadow mode against historical work before any production traffic." },
      { step: "04", title: "Deploy", description: "Roll out with observability, kill-switches, approval flows and a clear escalation path." },
      { step: "05", title: "Iterate", description: "Expand the toolset and reduce the approval surface as trust and ROI compound." },
    ],
    deliverables: [
      "Production agent with full tool inventory and permissions",
      "Trace-level observability dashboard",
      "Approval workflow plumbed into Slack, Teams or email",
      "Eval suite with 100+ historical workflow replays",
      "Operating runbook with kill-switch and rollback procedures",
    ],
    useCases: [
      "Sales-ops agent that enriches leads, drafts outreach and updates CRM",
      "Support agent that triages, refunds and resolves tier-one tickets end-to-end",
      "Finance agent that reconciles invoices against POs and flags anomalies",
      "IT agent that handles access requests, password resets and JML workflows",
      "Research agent that monitors competitors, summarises filings and posts to a channel",
    ],
    outcomes: [
      { value: "Time back", label: "On the workflow" },
      { value: "Person", label: "On risky steps" },
      { value: "Logged", label: "Every action" },
    ],
    stack: ["LangGraph", "OpenAI", "Anthropic", "Temporal", "Vercel", "Supabase", "Datadog"],
    faqs: [
      { q: "Are agents safe in production?", a: "When engineered correctly, yes. Tool sandboxing, approval gates, kill-switches and observability are non-negotiable on every build we ship." },
      { q: "What ROI should we expect?", a: "We measure time on the workflow from day one, and share that view with you so the conversation stays honest." },
      { q: "Can agents access our existing systems?", a: "Yes, through your existing APIs, with scoped service accounts and a complete audit trail. No magic, no shadow IT." },
      { q: "What if an agent makes a mistake?", a: "Approval gates intercept high-risk actions before they execute. Every step is logged, every action is reversible, and the kill switch is one click." },
      { q: "How do you measure success?", a: "Per-workflow KPIs: time saved, completion rate, human override rate and downstream business impact. We share the dashboard, you see what we see." },
      { q: "Is this just RPA with a new label?", a: "No. Classic RPA executes brittle scripts that break the moment a UI shifts. Agents reason about intent, recover from edge cases and ask for help when they're not sure. Different tool, different problem." },
    ],
  },
  {
    slug: "ai-integrations",
    title: "Super intelligent Integrations",
    titlePrefix: "Super intelligent",
    titleAccent: "Integrations",
    short:
      "AI inside Salesforce, Zendesk, Slack, Notion, and the other tools your team already opens.",
    long:
      "We integrate AI deeply into your existing SaaS stack, surfacing summaries, drafting responses, classifying tickets and unlocking insights without forcing a platform change or another login.",
    icon: Plug,
    tldr:
      "Native AI features inside Salesforce, HubSpot, Slack, Notion and your internal apps. No platform swap required.",
    overview: [
      "The biggest blocker to AI adoption inside an enterprise is rarely the model. It is the workflow change. Asking a sales team to leave Salesforce, a support team to leave Zendesk, or a knowledge worker to leave Notion just to use a new chat window is a guaranteed loss.",
      "We meet teams inside the tools they already open every morning. AI surfaces as a sidebar, a slash command, a smart field, a workflow trigger. The model layer is pluggable, the integration is permission-aware, and every artifact the AI produces writes back into your system of record so nothing lives in a side channel.",
      "Done well, this is the fastest path from board approval to actual usage. We ship one or two integrations end-to-end first, prove the time saved with hard data, then expand into the rest of the stack on the same platform.",
    ],
    capabilities: [
      { title: "Native UX", description: "AI lives inside the tools your team already opens, not in a parallel app nobody remembers." },
      { title: "Workflow triggers", description: "Auto-classify, auto-summarise, auto-route on every event your platform emits." },
      { title: "Bidirectional sync", description: "AI-generated artifacts write back to your system of record with provenance and audit trails." },
      { title: "Permission-aware", description: "Integrations respect SSO, RBAC and field-level security. The AI sees what the user sees, nothing more." },
      { title: "Observability", description: "Per-action logs, per-team cost attribution and one-click rollback for every change." },
      { title: "Vendor-flexible", description: "A pluggable model layer so you can swap providers as the market and your contracts evolve." },
    ],
    process: [
      { step: "01", title: "Audit", description: "Inventory tools, data flows and the high-leverage moments where AI changes the day." },
      { step: "02", title: "Prioritise", description: "Score by value, complexity and time-to-impact. Pick the two that move first." },
      { step: "03", title: "Build", description: "Ship the top one or two integrations end-to-end, with adoption analytics in place." },
      { step: "04", title: "Measure", description: "Adoption, time-saved and satisfaction reviewed weekly with real users." },
      { step: "05", title: "Scale", description: "Roll out additional integrations on the same platform and pattern." },
    ],
    deliverables: [
      "Two production integrations live inside your existing stack",
      "Adoption and time-saved dashboard per team",
      "Pluggable model gateway with cost reporting",
      "Architecture notes and a privacy note when a review asks for them",
      "Pattern library for the next wave of integrations",
    ],
    useCases: [
      "Salesforce: lead enrichment, call summaries, next-best-action suggestions",
      "Zendesk and Intercom: macro generation, ticket triage, multilingual replies",
      "Notion and Confluence: knowledge synthesis and Q&A across the workspace",
      "Slack and MS Teams: channel digests, action-item extraction, decision logs",
      "Microsoft 365: meeting summaries, email triage, document drafting",
    ],
    outcomes: [
      { value: "Inside your tools", label: "Same apps the team opens" },
      { value: "Same login", label: "SSO and permissions respected" },
      { value: "First value", label: "On one workflow" },
    ],
    stack: ["Salesforce", "HubSpot", "Zendesk", "Notion", "Slack", "MS Teams", "Workato"],
    faqs: [
      { q: "Will this disrupt our team's workflow?", a: "No, that's the point. AI surfaces inside the tools they already open, with opt-in adoption and a clear off switch." },
      { q: "Do we need to change vendors?", a: "Almost never. We work with the SaaS estate you already have." },
      { q: "How do you handle PII?", a: "Field-level redaction, BYO-key encryption and zero-retention model endpoints. Your security team sees the full data flow before anything ships." },
      { q: "Can we phase the rollout?", a: "Yes, and we recommend it. Launch one or two integrations, prove value with usage data, then expand." },
      { q: "What about security review?", a: "We provide architecture notes and a privacy note when a review asks for them. Your reviewers get a clear picture of the data path." },
      { q: "What if a vendor changes their API?", a: "Our integration layer is versioned and tested. We monitor the upstream and ship fixes before most teams notice." },
    ],
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Automation",
    titlePrefix: "Intelligent",
    titleAccent: "Automation",
    short:
      "Automation for the repeat steps, with a person still on the cases a script cannot finish.",
    long:
      "We automate the work that shows up every day: reading an invoice, starting an onboarding, sorting a claim. The normal case runs on its own. When the document is odd, or the decision is unclear, a person gets the item and the context. We count the time saved and the mistakes.",
    icon: Workflow,
    tldr:
      "A script for the normal case. A person for the except. A first workflow on work you already do a lot.",
    overview: [
      "The normal path is the easy part. Then a PDF arrives in a different layout, someone writes a note in the margin, or the case is one nobody wrote down. A fixed script stops there, and the work comes back to a person anyway.",
      "We build the workflow on Temporal or n8n. It reads the document, follows the steps you already use, and writes back to the systems you already have. When it is not sure, the item goes to a person with the document and a suggested next step.",
      "For each workflow you can see the time it saved, how often it was wrong, and how many items it finished. That is how you decide what to automate next.",
    ],
    capabilities: [
      { title: "Reading the documents", description: "Pulls the fields out of invoices, contracts, and forms, and says how sure it is." },
      { title: "The workflow", description: "Runs on Temporal or n8n, with retries, timeouts, and a record of each step." },
      { title: "The decisions in the middle", description: "Sorting, routing, and approvals on the cases a fixed rule cannot cover." },
      { title: "A person for the odd ones", description: "If it is unsure, a reviewer gets the document, a suggested next step, and a way to send it on." },
      { title: "Your existing systems", description: "NetSuite, SAP, Salesforce, Workday, and the rest of the back office." },
      { title: "The numbers", description: "Time saved, mistakes, and how many items finished, for each workflow." },
    ],
    process: [
      { step: "01", title: "Find the work", description: "Look at how many items come through and how long each step takes. Pick the one worth doing first." },
      { step: "02", title: "Design", description: "Write down the steps, the decisions, the exceptions, and who owns each one." },
      { step: "03", title: "Build", description: "Run it next to the current process and compare it with how a person did the same items." },
      { step: "04", title: "Deploy", description: "A small slice first, with a way to turn it off and a named person for the exceptions." },
      { step: "05", title: "Keep going", description: "New odd cases show up. We add them as the systems around the workflow change." },
    ],
    deliverables: [
      "The workflow, live",
      "A way to read the documents, with a check on how often the fields are right",
      "A screen for the people reviewing exceptions",
      "A dashboard for time saved and mistakes",
      "Notes for the team that has to run it",
    ],
    useCases: [
      "Accounts payable: read the invoice, match it, and send it for approval",
      "Insurance claims: sort them, read the documents, and flag the ones that look off",
      "HR onboarding: the contract, the accounts, and the first-week calendar",
      "Procurement: new vendors, contract markup, and a risk score",
      "Signing up customers where identity checks are required",
    ],
    outcomes: [
      { value: "Person", label: "For the exceptions" },
      { value: "Clear finish", label: "On a workflow you already do" },
      { value: "Keeps running", label: "After it goes live" },
    ],
    stack: ["Temporal", "n8n", "UiPath", "Azure AI", "Google Document AI", "Snowflake", "Databricks"],
    faqs: [
      { q: "How is this different from RPA?", a: "A normal bot follows a script and stops when the screen or the document changes. This still uses those scripts for the steps that never change, and sends the real exceptions to a person." },
      { q: "What should we automate first?", a: "Something you do a lot, with a clear finish. Invoices, claims, onboarding, or sorting tickets." },
      { q: "How long until it pays for itself?", a: "We count time saved from the start, and share that number with you." },
      { q: "Do you replace the bots we already have?", a: "No. They can stay. A bot you already run becomes one step the workflow can call." },
      { q: "What happens when it is not sure?", a: "A person gets the item, what the system thinks should happen next, and a way to take it from there." },
      { q: "Does it run in our own network?", a: "It can. AWS, Azure, your own servers, or a locked-down network. The workflow is the same." },
    ],
  },
  {
    slug: "ai-consulting",
    title: "Super intelligent Consulting",
    titlePrefix: "Super intelligent",
    titleAccent: "Consulting",
    short:
      "Help deciding what to build, what to buy, and what to leave alone. We don't resell the tools.",
    long:
      "We help leadership teams make confident decisions about where AI moves the needle, what to build versus buy, and how to measure success, independent of any vendor.",
    icon: Lightbulb,
    tldr:
      "Vendor-independent AI strategy, governance and enablement that translates the hype into measurable business outcomes.",
    overview: [
      "Boards are asking for an AI strategy. Vendors are pitching every week. Internal teams are running side experiments. Somewhere in the middle, a leadership team has to decide what is real, what to fund, and what to walk away from.",
      "Our consulting practice exists to make that decision easier. We are not a reseller, we are not pre-committed to a stack, and we have no incentive to recommend the largest contract. We assess your business, score the AI use cases that actually matter, write a roadmap your CFO can defend, and stay close as the first wins go live.",
      "When we hand off, you have a portfolio you can govern, a governance framework that holds up to audit, and a team that knows how to keep the work moving without us.",
    ],
    capabilities: [
      { title: "Opportunity mapping", description: "Workshops to identify and rank AI use-cases by value, feasibility and downside risk." },
      { title: "Governance frameworks", description: "Written rules for how AI is chosen, checked, and run." },
      { title: "Build vs. buy", description: "Honest analysis with no resale incentive. We tell you when off-the-shelf wins." },
      { title: "Vendor selection", description: "RFP design, structured evaluations and contract review for AI platforms." },
      { title: "Team enablement", description: "Hands-on training for engineering, product and analytics teams. Code reviews, pair sessions, certifications." },
      { title: "Executive briefings", description: "Quarterly board-ready briefings on AI trends, threats and opportunities specific to your sector." },
    ],
    process: [
      { step: "01", title: "Discover", description: "Stakeholder interviews and a current-state assessment across people, data and process." },
      { step: "02", title: "Map", description: "A use-case portfolio scored on value, risk, effort and dependency on data you actually have." },
      { step: "03", title: "Recommend", description: "Phased roadmap with ROI projections, governance and a clear sequence of wins." },
      { step: "04", title: "Enable", description: "Hands-on support through the first wins so the team builds muscle, not just slides." },
      { step: "05", title: "Govern", description: "Ongoing advisory and quarterly portfolio reviews as the landscape and your priorities shift." },
    ],
    deliverables: [
      "Use-case portfolio scored on value, risk and effort",
      "Phased AI roadmap with budget and ownership",
      "Written rules for how AI is chosen, checked, and run",
      "Vendor evaluation pack and contract redlines where relevant",
      "Enablement curriculum for your engineering and product teams",
    ],
    useCases: [
      "Board-level AI strategy and quarterly briefings",
      "Use-case discovery across a complex portfolio",
      "Build-vs-buy analysis for a major AI platform decision",
      "Governance and risk framework ahead of regulator review",
      "Advisory support for leadership on the first AI work",
    ],
    outcomes: [
      { value: "Approach first", label: "Then a start date" },
      { value: "0", label: "Vendor commissions in our pocket" },
      { value: "Quarterly", label: "Portfolio reviews post-engagement" },
    ],
    stack: ["OpenAI", "Anthropic", "AWS", "Azure"],
    faqs: [
      { q: "Are you tied to specific vendors?", a: "No. We are independent by design: we advise, we do not resell. Our incentives are aligned to your outcomes, not someone else's quota." },
      { q: "Can you join our board or leadership team?", a: "Yes. We offer advisory support for leadership, with a clear list of what we will deliver." },
      { q: "How fast can we get started?", a: "The approach comes first. A start date is shared after that." },
      { q: "Do you train our team?", a: "Yes. Workshops, code reviews, pair-programming and certifications. The goal is muscle in your team, not dependency on ours." },
      { q: "What about AI safety and ethics?", a: "Our governance practice covers risk, fairness, transparency and incident response, with policies that map to the standards your auditors care about." },
      { q: "What deliverables can we expect?", a: "Strategy decks, written roadmaps, governance policies, vendor evaluations and enablement curricula. Things your team can use after we leave the room." },
    ],
  },
  {
    slug: "generative-ai-development",
    title: "Generative super intelligent Development",
    titlePrefix: "Generative super intelligent",
    titleAccent: "Development",
    short:
      "Tools that draft from your own material, with a check on quality and cost.",
    long:
      "From copilots that draft proposals to engines that produce marketing assets at scale, we design, build and operate bespoke generative AI products with clear cost, latency and quality SLAs.",
    icon: Sparkles,
    tldr:
      "Drafting tools on your own material, with clear notes on quality, speed, and cost.",
    overview: [
      "Every team has a thousand-page document, a brand book, a proposal template, a creative brief. Generative AI changes the economics of producing more of that work, well, at speed. The question is no longer whether the model can do it. The question is whether you can ship a product around it that hits brand, holds up under load and respects your cost ceiling.",
      "We build that product. The wedge, the prompt architecture, the eval suite, the guardrails, the routing layer, the cost dashboard. We treat quality the way a software team treats latency: a measurable SLO with a target and an alert.",
      "What you get is a generative product your team is proud to put their name on, with the operational backbone to keep improving it after launch.",
    ],
    capabilities: [
      { title: "Copilots", description: "In-product assistants that draft, summarise and reason inside your domain UI." },
      { title: "Content engines", description: "High-volume generation with brand, tone and quality guardrails." },
      { title: "Multimodal", description: "Text, image, audio and video generation pipelines with provenance tracking." },
      { title: "Fine-tuning", description: "LoRA, instruction tuning and distillation when off-the-shelf is genuinely not enough." },
      { title: "Evals", description: "Custom eval suites for factuality, tone, safety and brand fit, run on every release." },
      { title: "Cost & latency SLAs", description: "Caching, model routing and quantisation engineered for production economics." },
    ],
    process: [
      { step: "01", title: "Define", description: "The product wedge, success metrics and the quality bar you'd put your name on." },
      { step: "02", title: "Prototype", description: "A first draft the team can review on real inputs." },
      { step: "03", title: "Harden", description: "Evals, guardrails, observability and load testing before any external traffic." },
      { step: "04", title: "Launch", description: "Phased rollout with feature flags, monitoring and a clear rollback plan." },
      { step: "05", title: "Operate", description: "Tuning, cost management and roadmap evolution as the model layer keeps moving." },
    ],
    deliverables: [
      "Production generative AI product live to your users",
      "Brand and safety guardrail layer with audit logs",
      "Eval suite with quality, factuality and tone benchmarks",
      "Cost and latency dashboard with per-feature attribution",
      "Documentation and handoff for your in-house team",
    ],
    useCases: [
      "Sales copilot that drafts personalised proposals from your CRM",
      "Marketing engine that produces campaign assets on brand at scale",
      "Internal research copilot grounded in your data warehouse",
      "Creative tool for a customer-facing product (apparel, design, media)",
      "Vertical AI product for a regulated industry where off-the-shelf will not pass review",
    ],
    outcomes: [
      { value: "First draft", label: "On real inputs" },
      { value: "Careful on cost", label: "Routing and caching from day one" },
      { value: "You keep the IP", label: "Code and prompts are yours" },
    ],
    stack: ["OpenAI", "Anthropic", "Llama", "Stable Diffusion", "Vercel AI SDK", "Replicate", "Modal"],
    faqs: [
      { q: "Do we need to fine-tune a model?", a: "Usually no. Strong prompts plus retrieval beat fine-tuning for most use cases. We tune when the eval data demands it, not because it sounds impressive." },
      { q: "Can we use open-source models?", a: "Yes. Llama, Mistral, Qwen and others when cost, control or sovereignty matters. We benchmark per use case and let the data decide." },
      { q: "How do you handle copyright?", a: "We use models with commercial licenses and configure outputs to respect IP. For training data we keep clear provenance and avoid grey areas." },
      { q: "What does it cost to run?", a: "We plan for cost from day one: routing, caching, and smaller models where they fit." },
      { q: "Can we own the IP?", a: "Yes. Code, prompts and any fine-tuned weights are owned by you, with vendor licenses where applicable clearly documented." },
      { q: "What if model providers change pricing?", a: "Our model layer abstracts providers. Switching is a configuration change, not a rewrite, and we monitor pricing on your behalf." },
    ],
  },
];
