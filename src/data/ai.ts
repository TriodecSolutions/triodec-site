import type { LucideIcon } from "lucide-react";
import { Bot, BrainCircuit, Workflow, Plug, Sparkles, Lightbulb } from "lucide-react";

/** A heading split into plain leading words and a gradient accent. */
export type AIHeading = {
  eyebrow?: string;
  prefix: string;
  accent: string;
  lead?: string;
};

export type AIRelatedLink = {
  label: string;
  to: "/ai/$slug" | "/solutions/$slug" | "/industries/$slug" | "/blog/$slug";
  slug: string;
};

type AIItem = { title: string; description: string };

export type AIService = {
  slug: string;
  title: string;
  /** Document title for the service page. */
  seoTitle: string;
  /** Plain leading words of the H1 (no gradient). May be empty. */
  titlePrefix: string;
  /** Trailing word(s) of the H1 rendered with the brand gradient. */
  titleAccent: string;
  /** Navigation description. Keep to 90 characters or fewer. */
  short: string;
  /** Card copy on /ai and the page description. */
  summary: string;
  long: string;
  icon: LucideIcon;
  overviewHeading: AIHeading;
  tldr: string;
  /** 2-4 paragraph long-form narrative for SEO and depth */
  overview: string[];
  team: AIItem;
  capabilitiesHeading: AIHeading;
  capabilities: AIItem[];
  processHeading: AIHeading;
  process: { step: string; title: string; description: string }[];
  deliverablesHeading: AIHeading;
  /** Possible artifacts, depending on the agreed scope */
  deliverables: string[];
  useCasesHeading: AIHeading;
  /** Real-world use cases / triggers */
  useCases: string[];
  /** Short principles shown in the overview card */
  outcomes: { value: string; label: string }[];
  related: { lead: string; links: AIRelatedLink[] };
  technicalHeading: AIHeading;
  technical: AIItem[];
  stackLabel: string;
  stack: string[];
  faqHeading: AIHeading;
  faqs: { q: string; a: string }[];
  projects: AIHeading & { slugs: string[] };
  cta: { eyebrow: string; title: string; lead: string };
};

const steps = (items: [string, string][]) =>
  items.map(([title, description], i) => ({
    step: String(i + 1).padStart(2, "0"),
    title,
    description,
  }));

export const aiServices: AIService[] = [
  {
    slug: "ai-chatbots",
    title: "AI Chatbots",
    seoTitle: "AI Chatbot Development | Triodec",
    titlePrefix: "Give customers and employees better answers with",
    titleAccent: "AI chatbots.",
    short:
      "Chatbots that answer questions and pass a conversation to a person when needed.",
    summary:
      "Chatbots that answer questions using the information you provide, help people find what they need and pass a conversation to a person when necessary.",
    long: "A chatbot can answer questions using the information you provide, help people find what they need, and pass a conversation to a person when necessary. That can be for a first website, a new product, or a support team that already handles the same questions.",
    icon: Bot,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "Answers grounded in",
      accent: "the information you provide.",
    },
    tldr: "A chatbot is most useful when it works with information you can provide and trust. That might include product documentation, help articles, internal guides, or material gathered for a new product.",
    overview: [
      "We connect the chatbot to the relevant information, test how it responds to realistic questions and define what it should do when it can't find a reliable answer. That could mean asking a follow-up question, saying it doesn't know or passing the conversation to a person.",
      "The quality of the answers depends on the quality of that information. If a returns policy is out of date or two guides contradict each other, the chatbot is likely to repeat the problem. Part of the work is spotting those gaps before people do.",
      "Some situations don't need a chatbot at all. If people ask the same handful of questions, a clearer help page or a better search box may be enough. A chatbot earns its place when there's a lot of information and people ask about it in their own words.",
    ],
    team: {
      title: "Work with the people preparing your answers",
      description:
        "A chatbot is only as reliable as the documents and handover rules behind it. We work through those with the people who know the questions customers and staff actually ask.",
    },
    outcomes: [
      { value: "Facts", label: "From approved sources" },
      { value: "People", label: "For harder questions" },
      { value: "Tests", label: "Realistic questions" },
    ],
    capabilitiesHeading: {
      eyebrow: "Capabilities",
      prefix: "What your chatbot",
      accent: "can do.",
      lead: "We agree which of these your chatbot needs. A small internal help assistant will look different from one that serves customers.",
    },
    capabilities: [
      {
        title: "Answer from approved information",
        description:
          "The chatbot draws on the documents and knowledge you've approved, and can point to the source behind an answer.",
      },
      {
        title: "Search catalogues and support knowledge",
        description:
          "People can ask in everyday language and find the right product detail, guide or past solution without knowing the exact wording.",
      },
      {
        title: "Meet people where they ask",
        description:
          "The same chatbot can work on your website, inside an application or in supported messaging channels such as Slack or Microsoft Teams.",
      },
      {
        title: "Hand over to a person, with context",
        description:
          "When a question needs attention, a person receives the conversation so far and a short summary, so the customer doesn't have to start again.",
      },
      {
        title: "Stay within agreed topics",
        description:
          "You decide which subjects the chatbot should leave alone, such as refunds outside policy or advice that needs a specialist.",
      },
      {
        title: "Get tested and keep improving",
        description:
          "We check responses against realistic questions, then look at wrong or incomplete answers and fix the gaps in the source information.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "From your first questions",
      accent: "to a working chatbot.",
    },
    process: steps([
      [
        "Understand the questions",
        "We find out what people are likely to ask, and where the answers will come from.",
      ],
      [
        "Prepare the information",
        "We identify and organise the documents, product details and knowledge sources the chatbot will use.",
      ],
      [
        "Build and test",
        "We develop the chatbot and check its answers against realistic examples.",
      ],
      [
        "Introduce it gradually",
        "We start with an agreed group or channel and review how it performs before going wider.",
      ],
      [
        "Improve over time",
        "Unanswered questions, incorrect responses and changes to your source material guide what to fix next.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where chatbots",
      accent: "can help.",
      lead: "Chatbots tend to work best where people ask similar questions often and the answers can be written down.",
    },
    useCases: [
      "Customer support teams answering the same questions about products, orders or services",
      "Employees looking for IT help or HR policies without raising a ticket",
      "Website visitors comparing products or services before they get in touch",
      "Dealers and partners who need product or process information in their own time zone",
      "Users who want guidance inside a website or application, including a product still being built",
      "New starters looking for how things are done in their first weeks",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What we'll build",
      accent: "and hand over.",
      lead: "A typical project can include the following. We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A chatbot for the channels we agree on",
      "Connections to your approved information sources, with a way to keep them up to date",
      "A defined process for handing conversations to a person",
      "A set of test questions and the results of that testing",
      "Documentation for the people who will maintain the chatbot",
      "Reporting or monitoring features, where they're part of the scope",
    ],
    related: {
      lead: "If you need the chatbot to carry out tasks, or want help with the website or app around it, these pages may be useful.",
      links: [
        { label: "AI Agents", to: "/ai/$slug", slug: "ai-agents" },
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Mobile Development", to: "/solutions/$slug", slug: "mobile-development" },
        { label: "Consulting Providers", to: "/industries/$slug", slug: "consulting-providers" },
        {
          label: "Transportation & Logistics",
          to: "/industries/$slug",
          slug: "transportation-logistics",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "How a chatbot finds",
      accent: "the right answer.",
      lead: "For readers who want to know what happens behind the chat window. The exact setup depends on the information available, the systems involved and where the data is allowed to go.",
    },
    technical: [
      {
        title: "Retrieval-augmented generation (RAG)",
        description:
          "RAG, or retrieval-augmented generation, means the chatbot looks up relevant passages in the information it has been given before it answers, then uses those passages to write the reply. Answers stay tied to that material, and updated documents can be used without retraining a model.",
      },
      {
        title: "Search and indexing",
        description:
          "Indexing means organising the documents so the chatbot can search by topic and meaning, not just exact keywords. Depending on the project, this may use a search service or a database designed for this kind of search. A vector store, such as pgvector, Pinecone or Azure AI Search, is one way to store that searchable index. A small, stable set of documents can sometimes go straight into the model's context.",
      },
      {
        title: "Access and guardrails",
        description:
          "Guardrails are the rules and checks that keep answers on topic. Internal chatbots can also filter results by user role, so people only see what they're allowed to. Personal details can be removed from logs where the project requires it.",
      },
      {
        title: "Evaluation",
        description:
          "Evaluation means checking the chatbot against a fixed set of questions with expected answers. We rerun that set whenever content, prompts or models change, and we look at whether the right source was found, whether the answer matches it and whether the handover happened when it should.",
      },
    ],
    stackLabel: "Tools we may consider",
    stack: ["OpenAI", "Anthropic", "Pinecone", "LangChain", "Zendesk", "Intercom", "Twilio"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "AI chatbots.",
      lead: "What teams usually want to know before putting a chatbot in front of customers or staff.",
    },
    faqs: [
      {
        q: "How accurate will the answers be?",
        a: "That depends mostly on your source information and the kinds of questions people ask, so we don't promise a fixed percentage. We agree a set of test questions with you and measure results against it. No chatbot gets everything right, which is why it needs a clear way to say it doesn't know and pass the conversation on.",
      },
      {
        q: "What if our documentation is messy or out of date?",
        a: "That's common, and it doesn't have to stop the project. We can start with the topics that are well documented and help identify what needs cleaning up. If very little is written down, it may be better to capture that knowledge first, including for a new product that is still taking shape.",
      },
      {
        q: "Can we keep our data private?",
        a: "We agree up front what the chatbot can access, where that data is processed and how long conversations are kept. We can choose model providers and hosting that suit your requirements, including your own cloud environment where needed. Your security team can review how data moves before launch.",
      },
      {
        q: "How is this different from a chatbot we could buy?",
        a: "A ready-made chatbot can be the right choice, especially if a help desk already offers one. A custom build makes more sense when answers are spread across several systems, access rules are specific to the organisation or the chatbot needs to fit closely into a product.",
      },
      {
        q: "Where can the chatbot be available?",
        a: "Common places are a website, an application, Slack and Microsoft Teams. Other messaging channels, such as WhatsApp, can be considered depending on the provider's requirements and the agreed scope.",
      },
      {
        q: "How long does a first version take, and what does it cost?",
        a: "Both depend on how much content there is, its condition, the number of channels and how handover works. We share a timeline and budget once the approach is clear. After launch, expect ongoing costs for model usage, hosting and keeping the content current.",
      },
      {
        q: "Can you support the chatbot after launch?",
        a: "Yes, if you'd like us to. Support can include reviewing unanswered questions, adding test cases and updating sources. We agree how often that happens, or your own team can take it on.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "AI-drafted replies,",
      accent: "reviewed by people.",
      lead: "AR Workflow is related AI work in production, not a chatbot. When a customer replies to an invoice reminder, AI drafts an answer and the team approves it before it's sent. It shows a different application of AI from answering questions in a chat window.",
      slugs: ["ar-workflow"],
    },
    cta: {
      eyebrow: "Discuss your chatbot",
      title: "Give people a better way to find the answers they need.",
      lead: "Tell us who the chatbot is for and what people need to find out. A rough idea is enough to start.",
    },
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    seoTitle: "AI Agent Development | Triodec",
    titlePrefix: "AI agents that carry out defined tasks",
    titleAccent: "across your business systems.",
    short: "AI agents that carry out defined tasks and ask for approval when needed.",
    summary:
      "AI agents that can carry out defined tasks, work with connected tools and ask for approval when a person needs to step in.",
    long: "An AI agent can do more than answer a question. It can check information, update a record, create a request or move work between tools, then ask for approval when a person needs to decide. Agents can sit inside existing business systems, or be built into a new application or product.",
    icon: BrainCircuit,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "From answering questions",
      accent: "to completing tasks.",
    },
    tldr: "A chatbot mainly helps people find information. An AI agent can go further by using connected tools to carry out defined tasks.",
    overview: [
      "For example, an agent might look up a customer record, prepare an update, create a support ticket or draft an email. Each action has clear permissions and boundaries, so the agent only does what it's allowed to do.",
      "How much freedom an agent gets depends on the risk. It can handle routine, low-risk steps on its own, such as tagging a ticket. For sensitive or high-impact actions, like changing a customer's billing details, a person reviews and approves the next step.",
      "Agents suit work where the inputs vary and someone has to read, interpret and decide what to do next. If every step follows the same fixed rules, ordinary automation is usually simpler and cheaper to run. The same approach can be designed into a new product, with the actions, permissions and review points agreed up front.",
    ],
    team: {
      title: "Agree what the agent may do",
      description:
        "An agent can look up records, prepare updates and create requests. The useful conversation is about permissions, which actions need approval, and how your team can see what happened.",
    },
    outcomes: [
      { value: "Limits", label: "Set for each action" },
      { value: "Review", label: "Of sensitive actions" },
      { value: "Logs", label: "Of agent activity" },
    ],
    capabilitiesHeading: {
      eyebrow: "Capabilities",
      prefix: "What an AI agent",
      accent: "can handle.",
      lead: "Each agent is built around one workflow. These are the building blocks we draw on.",
    },
    capabilities: [
      {
        title: "Work in approved systems",
        description:
          "The agent connects only to the systems and APIs that are approved, and reads or updates information within the permissions that are set.",
      },
      {
        title: "Break a task into steps",
        description:
          "A larger job, such as preparing for a sales call, is split into smaller steps that can each be checked.",
      },
      {
        title: "Prepare requests and drafts",
        description:
          "It can open a ticket, fill in a request or draft an email, leaving the finished item ready for someone to send or approve.",
      },
      {
        title: "Ask before sensitive actions",
        description:
          "Actions you mark as sensitive wait for approval. Unclear cases go to a named person or team.",
      },
      {
        title: "Keep a record of its activity",
        description:
          "The steps an agent takes are recorded, so your team can see what happened and why a task stopped.",
      },
      {
        title: "Stay visible and stoppable",
        description:
          "You can monitor errors, completed tasks and running costs, and your team has a way to pause or stop the agent and review its work.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "How we build and introduce",
      accent: "AI agents.",
    },
    process: steps([
      [
        "Choose the workflow",
        "We pick a defined task, whether it already happens today or is being designed for a new product, and agree what a successful result looks like.",
      ],
      [
        "Define the boundaries",
        "Together we decide which systems the agent can access and which actions it can perform.",
      ],
      [
        "Build and test",
        "We test the agent on past or realistic tasks before it touches live work.",
      ],
      [
        "Introduce controls",
        "We add approvals, activity records and a clear way to stop the process.",
      ],
      [
        "Review and improve",
        "We monitor the results and widen the agent's responsibilities only when that makes sense.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Business tasks AI agents",
      accent: "can help with.",
      lead: "These are examples. What's possible depends on the integrations available, the permissions that are granted and the rules of the product or organisation.",
    },
    useCases: [
      "Preparing sales records and drafting follow-up messages after a call",
      "Categorising incoming support requests and routing them to the right queue",
      "Checking invoice details against purchase orders and flagging differences",
      "Preparing IT access requests for a manager to review",
      "Gathering research from approved sources and preparing a summary",
      "Collecting figures from several systems to prepare a status report",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What your team",
      accent: "gets.",
      lead: "Depending on the workflow and scope, an agent project can include:",
    },
    deliverables: [
      "An AI agent built for the agreed workflow",
      "A list of connected tools and the permissions for each",
      "Approval and escalation steps",
      "Activity records and monitoring suited to the workflow",
      "Test results and documentation for running the agent",
      "A process for reviewing and improving the agent",
    ],
    related: {
      lead: "Agents depend on sound access controls and reliable infrastructure. These related pages cover that ground.",
      links: [
        { label: "Intelligent Automation", to: "/ai/$slug", slug: "intelligent-automation" },
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
        {
          label: "Industry & Manufacturing",
          to: "/industries/$slug",
          slug: "industry-manufacturing",
        },
        {
          label: "Transportation & Logistics",
          to: "/industries/$slug",
          slug: "transportation-logistics",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "What keeps an agent",
      accent: "under control.",
      lead: "A few terms come up often in agent projects. Each one is explained in plain language first.",
    },
    technical: [
      {
        title: "Tool calling",
        description:
          'Tool calling means the agent can ask to use a specific action, such as "look up order" or "create ticket". Our code checks each request and runs it with a restricted account, so the limits sit outside the model.',
      },
      {
        title: "Orchestration and retries",
        description:
          "Orchestration is the part that tracks each step, waits where it should, and retries if a system is briefly unavailable. Actions are designed so a retry doesn't create a duplicate record.",
      },
      {
        title: "Memory",
        description:
          "Memory is the information an agent keeps between steps or tasks, such as earlier messages or reference notes. We agree what it stores, for how long and which personal details stay out.",
      },
      {
        title: "Monitoring what the agent does",
        description:
          "Monitoring, sometimes called observability, means being able to see what the agent did, how long it took and what it cost, through logs and traces. Evaluation means rerunning a set of representative tasks before changes go live, to check behaviour hasn't slipped.",
      },
    ],
    stackLabel: "Tools we may consider",
    stack: ["LangGraph", "OpenAI", "Anthropic", "Temporal", "Vercel", "Supabase", "Datadog"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "AI agents.",
      lead: "Control, access and what happens when an agent gets something wrong.",
    },
    faqs: [
      {
        q: "Are AI agents safe to use in production?",
        a: "No agent is risk-free. Safety comes from how it's set up: a narrow set of allowed actions, approval for high-stakes steps, monitoring and a way to stop it. We recommend starting with low-risk work and expanding carefully.",
      },
      {
        q: "Can an agent access our existing systems?",
        a: "Usually, if those systems offer an API or another supported way to connect. The agent gets its own account, limited to what the task needs. Older systems without an interface may need extra integration work or may not be suitable.",
      },
      {
        q: "What happens if an agent makes a mistake?",
        a: "Risky actions are held for approval so many mistakes are caught early. If one gets through, the activity record helps your team find it and stop further runs. Some changes can be reversed automatically, but others, like a sent email, can't. We plan for that when choosing which actions need approval.",
      },
      {
        q: "Does a person have to approve everything?",
        a: "No. Approving every step would remove much of the benefit. We agree with you which low-risk steps can run on their own and which need a person, based on the cost of getting each one wrong.",
      },
      {
        q: "How is an agent different from RPA?",
        a: "Robotic process automation (RPA) follows a fixed script, which works well for predictable steps. An agent uses an AI model to interpret varied input and choose among allowed actions. That flexibility is useful, but it also needs more testing and oversight. Many workflows combine both.",
      },
      {
        q: "How do you measure whether an agent is worthwhile?",
        a: "Before building, we agree on measures such as how often tasks finish correctly, how often a person has to step in, time spent on the workflow and running cost. Where the work already happens today, we compare against that. We don't promise a return before there's real data.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Agents and approvals",
      accent: "in practice.",
      lead: "Role agents is ongoing work we are still developing. AI agents take on development tasks and a person merges the work. AR Workflow is in production: it uses AI to draft replies for the team to approve, and it is not itself an AI agent implementation.",
      slugs: ["role-agents", "ar-workflow"],
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Have a task in mind? Let's explore it.",
      lead: "Tell us the task, even if the systems and approval points aren't chosen yet. We'll help you judge whether an agent is a good fit.",
    },
  },
  {
    slug: "ai-integrations",
    title: "AI Integrations",
    seoTitle: "AI Integration Services | Triodec",
    titlePrefix: "Bring AI into the tools",
    titleAccent: "your team already uses.",
    short: "Bring AI into websites, applications and the software people already use.",
    summary:
      "Bring AI into websites, applications and the software people already use, without making them switch between different tools.",
    long: "AI can sit inside a website, a new product, or software people already use. It can help summarise information, draft responses, organise requests and find relevant details within an application, without making someone switch between different tools.",
    icon: Plug,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "AI that fits into",
      accent: "the application itself.",
    },
    tldr: "An AI integration adds a useful capability inside an application. That might be a CRM or help desk someone already uses, or a product that is still being designed.",
    overview: [
      "In practice, that might be a summary at the top of a long support ticket, a suggested reply in the help desk or a button in a CRM that prepares call notes. The person using it stays in the same screen and decides what to keep.",
      "The aim is to make everyday tasks easier while respecting access rules and the information the application already holds. Permissions don't carry over on their own, so we design and test them for each integration.",
      "We also check the simpler routes first. The software may already include an AI feature that does the job. And if the real need is moving data from one system to another, a standard integration without AI is often the better answer.",
    ],
    team: {
      title: "Work through access with the people who know the application",
      description:
        "An AI feature inside a CRM, help desk or new product has to respect the access rules of that application. We work through those rules with the people who look after it, or who are designing it.",
    },
    outcomes: [
      { value: "In place", label: "Inside the application" },
      { value: "Access", label: "Designed and tested" },
      { value: "Phased", label: "One workflow first" },
    ],
    capabilitiesHeading: {
      eyebrow: "Capabilities",
      prefix: "Ways AI can work inside",
      accent: "an application.",
      lead: "Most integrations do one or two of these well. What we build depends on the application and what its interface allows.",
    },
    capabilities: [
      {
        title: "Summarise conversations",
        description:
          "Turn a long email thread, call transcript or ticket history into a short summary on the customer record.",
      },
      {
        title: "Draft support responses",
        description:
          "Offer a suggested reply that a support colleague can edit, accept or discard.",
      },
      {
        title: "Classify and route requests",
        description:
          "Recognise what an incoming request is about and send it to the right team or queue.",
      },
      {
        title: "Capture action items and updates",
        description:
          "Pull action items out of discussions and prepare updates to existing records for someone to confirm.",
      },
      {
        title: "Search internal knowledge",
        description:
          "Let staff find answers in company wikis and shared documents from the tool they're working in.",
      },
      {
        title: "Connect safely and keep records",
        description:
          "Link AI to approved APIs and business systems, and keep an appropriate record of changes that AI suggested or made.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "From choosing a workflow",
      accent: "to putting AI to work.",
    },
    process: steps([
      [
        "Review the application",
        "We learn which application the AI should sit in, including a product still being designed, and where AI could help.",
      ],
      [
        "Choose a starting point",
        "We select one workflow based on its value and technical requirements.",
      ],
      ["Build the integration", "We connect the AI capability to the chosen application."],
      [
        "Test permissions and results",
        "We check access, review outputs and see how the existing workflow is affected.",
      ],
      [
        "Expand where useful",
        "What we learn from the first integration helps identify others worth doing.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where AI integrations",
      accent: "make a difference.",
      lead: "These are examples of what's possible. Availability depends on each product's plan, API and your own setup.",
    },
    useCases: [
      "Salesforce or HubSpot: lead summaries and follow-up drafts",
      "Zendesk or Intercom: ticket summaries and suggested replies",
      "Notion or Confluence: knowledge search and page summaries",
      "Slack or Microsoft Teams: meeting summaries and action items",
      "Microsoft 365: help with drafting documents and organising information",
      "Your own internal software: record summaries and suggested next steps",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What we'll integrate",
      accent: "and document.",
      lead: "The scope of each engagement is agreed individually and may include:",
    },
    deliverables: [
      "An integration for the agreed business application",
      "AI capabilities within the selected workflow",
      "Permission and access controls suited to that integration",
      "Testing and evaluation of the generated content",
      "Technical documentation for your administrators and developers",
      "Monitoring and cost reporting, where included in scope",
    ],
    related: {
      lead: "For the wider engineering around an integration, or a closer look at connecting AI with business systems, start here.",
      links: [
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        {
          label: "Industry & Manufacturing",
          to: "/industries/$slug",
          slug: "industry-manufacturing",
        },
        { label: "Consulting Providers", to: "/industries/$slug", slug: "consulting-providers" },
        {
          label: "Guide to AI in ERP and CRM",
          to: "/blog/$slug",
          slug: "integrating-ai-with-erp-crm-systems",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "How the connection",
      accent: "is put together.",
      lead: "The design follows what each application supports. These are the parts we usually consider.",
    },
    technical: [
      {
        title: "APIs, webhooks and middleware",
        description:
          "An API is the supported way one system asks another for information or an update. A webhook is a notice sent when something changes. Middleware is the connecting piece: a small service that passes information between the application and the AI system. It can run in a cloud account or on an integration platform.",
      },
      {
        title: "Where the feature appears",
        description:
          "Depending on the product, that can be a sidebar, a custom field, a chat command or a background step that runs when a record changes.",
      },
      {
        title: "Identity and permissions",
        description:
          "Access permissions decide which records a person can see and which actions they can take. Single sign-on (SSO) lets people use the same login they already have. We map that login, their roles and which records they can see into the integration. Some APIs act with broader rights than an individual user, so those gaps have to be handled in the design and tested.",
      },
      {
        title: "Data handling and change",
        description:
          "Only the fields needed for the task are sent to the model, and sensitive fields can be masked. Keeping model calls in one layer makes it easier to change providers or adapt when a vendor updates its API.",
      },
    ],
    stackLabel: "Example platforms",
    stack: ["Salesforce", "HubSpot", "Zendesk", "Notion", "Slack", "MS Teams", "Workato"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "AI integrations.",
      lead: "Practical concerns about adding AI to an application people rely on.",
    },
    faqs: [
      {
        q: "Will this disrupt our team's workflow?",
        a: "We try to keep disruption low by placing the feature where people already work and starting with a small group. Where the application allows it, the feature can be optional and switched off.",
      },
      {
        q: "Will the AI respect our existing user permissions?",
        a: "It can, but that has to be built and verified. Each application exposes permissions differently. We review what the integration can access, restrict it to what each user should see and test that before rollout.",
      },
      {
        q: "Do we need to change software vendors?",
        a: "Usually not. The point is to work with what you have. If a product doesn't offer the access an integration needs, we'll tell you early and discuss alternatives.",
      },
      {
        q: "How do you handle personal and sensitive data?",
        a: "We limit what reaches the model, mask fields where needed and follow the retention rules you set. We also review the AI provider's data terms with you, and your security team can see how data flows before launch.",
      },
      {
        q: "Can you help with our security review?",
        a: "Yes. We can provide architecture notes and a description of how data is handled. Whether a particular requirement can be met depends on the systems and providers involved.",
      },
      {
        q: "Can we roll this out in phases?",
        a: "Yes, and that's what we recommend. Starting with one workflow lets you gather feedback and usage data before deciding on the next.",
      },
      {
        q: "What if a vendor changes its API?",
        a: "Integrations need upkeep. We use supported API versions and test the connection. Monitoring for vendor changes and applying updates can be covered by a support agreement or handled by your team.",
      },
    ],
    projects: {
      eyebrow: "Related software projects",
      prefix: "Integration work",
      accent: "behind our projects.",
      lead: "AR Workflow is in production. It connects to QuickBooks Online and includes AI-drafted replies. AAIS is a software integration example, not an AI project. It shows work inside tools people already use, through Gmail and Outlook add-ins.",
      slugs: ["ar-workflow", "aais"],
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Want AI inside an application? Let's talk.",
      lead: "Tell us about the application and the task you have in mind. We'll look at whether an AI integration would help, or whether a standard connection is enough.",
    },
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Automation",
    seoTitle: "Intelligent Automation Services | Triodec",
    titlePrefix: "Automate repetitive work without",
    titleAccent: "losing control of the process.",
    short: "Make repetitive tasks easier, with people involved when something needs attention.",
    summary:
      "Make repetitive tasks easier to manage, from handling documents to moving information between systems, with people involved when something needs attention.",
    long: "Repetitive work can be made easier to manage, whether the process already runs today or is being designed for a new product. We build automation that can read information, follow agreed rules, update systems and move work forward. When something doesn't fit, it goes to a person for review.",
    icon: Workflow,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "Automating the steps that",
      accent: "take up time.",
    },
    tldr: "Some tasks follow a clear set of rules. Others involve documents, varied formats or decisions that need more context.",
    overview: [
      "Rules-based automation does exactly what it is told: when an invoice is approved, post it to the accounting system. It's predictable and inexpensive, and it's the right tool whenever the input is structured and the rules are stable. Not every automation requirement needs AI.",
      "AI-assisted processing helps with the messier parts, such as reading a supplier invoice in an unfamiliar layout or working out what an email is asking for. Because AI can misread things, we check its output against the agreed rules and send doubtful cases to a person.",
      "We combine workflow automation, document processing and AI only where each is useful. Routine steps move forward automatically. Unusual cases reach a reviewer with the information they need, and sensitive decisions stay with a person.",
    ],
    team: {
      title: "Map the process with the people who know it",
      description:
        "The useful detail is in the steps, the exceptions and who reviews them. We work that out with the people who handle the process today, or with the people designing it for a new product.",
    },
    outcomes: [
      { value: "Rules", label: "For routine steps" },
      { value: "AI", label: "Where inputs vary" },
      { value: "Review", label: "For exceptions" },
    ],
    capabilitiesHeading: {
      eyebrow: "Capabilities",
      prefix: "What we can",
      accent: "automate.",
      lead: "A workflow can cover a whole process or just the one step that causes the most delay.",
    },
    capabilities: [
      {
        title: "Read documents and extract fields",
        description:
          "Take details such as dates, amounts and reference numbers from invoices, forms and other documents.",
      },
      {
        title: "Check against business rules",
        description:
          "Compare the information with your rules, for example whether a purchase order exists or a total is within limits.",
      },
      {
        title: "Route approvals",
        description:
          "Start the right approval flow and send each item to the person responsible for it.",
      },
      {
        title: "Update connected systems",
        description:
          "Enter approved information into your accounting, ERP, CRM or other systems so nobody types it twice.",
      },
      {
        title: "Send exceptions to a reviewer",
        description:
          "Missing details, mismatches and unclear cases go to a person along with the original document.",
      },
      {
        title: "Record and monitor activity",
        description:
          "Keep a history of each item and track how many are completed, where errors occur and how long processing takes.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "From a manual process",
      accent: "to a working automation.",
    },
    process: steps([
      [
        "Find the right process",
        "We look at how often the work happens and how much effort it takes.",
      ],
      [
        "Map the steps",
        "We write down the rules, decisions, exceptions and the people responsible.",
      ],
      [
        "Build and compare",
        "We test the automation against realistic cases and compare the results with the intended process.",
      ],
      [
        "Introduce it carefully",
        "We begin with an agreed part of the workflow and give you a way to stop it.",
      ],
      [
        "Keep improving",
        "Exceptions show what to refine, and the workflow is adapted as your requirements change.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Everyday processes that",
      accent: "can be automated.",
      lead: "In each case, automation prepares and moves the work. Decisions about claims, payments, employment or a customer's eligibility remain with authorised people.",
    },
    useCases: [
      "Accounts payable: read invoices and prepare them for matching and approval",
      "Insurance administration: organise claim documents and flag cases for a handler to review",
      "HR: prepare onboarding tasks and route them to the right people",
      "Procurement: collect supplier information and organise approval requests",
      "Customer registration: organise submitted details for the required checks",
      "Shared inboxes: sort incoming emails and pass them to the right team",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What your team can",
      accent: "use and manage.",
      lead: "What we deliver depends on the process. It commonly includes some or all of these:",
    },
    deliverables: [
      "An automated workflow for the agreed process",
      "Document reading and data extraction, where required",
      "A review process for exceptions",
      "Connections to the agreed business systems",
      "Monitoring and workflow documentation",
      "A clear handover for whoever runs it day to day",
    ],
    related: {
      lead: "These pages cover related services and the kinds of operations where this work often comes up.",
      links: [
        { label: "AI Agents", to: "/ai/$slug", slug: "ai-agents" },
        { label: "Managed Services", to: "/solutions/$slug", slug: "managed-services" },
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Banks & Insurance", to: "/industries/$slug", slug: "banks-insurance" },
        {
          label: "Industry & Manufacturing",
          to: "/industries/$slug",
          slug: "industry-manufacturing",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "The parts of an",
      accent: "automated workflow.",
      lead: "We choose components to match expected volumes, document types and the systems involved. RPA, or robotic process automation, is software that clicks through an application the way a person would, and is sometimes used when an older system has no API.",
    },
    technical: [
      {
        title: "Workflow orchestration",
        description:
          "Orchestration means running the steps in order, waiting for approvals and retrying temporary failures. This might be a workflow tool such as Temporal or n8n, or background jobs inside an application.",
      },
      {
        title: "Document processing",
        description:
          "OCR, or optical character recognition, reads text from scanned documents and PDFs. AI can then identify details such as invoice numbers, dates and amounts. Checks decide which information is ready to move forward and which needs a person to review it. A confidence threshold is one of those checks: if the reading is too uncertain, the item waits for a person. Exception handling is the path those uncertain or mismatched items take.",
      },
      {
        title: "System connections",
        description:
          "We prefer APIs for systems such as an ERP or CRM. An API is the supported way one system asks another for information or an update. Where an older application has no API, an existing RPA bot or a file exchange can sometimes fill the gap.",
      },
      {
        title: "Review queues and audit trail",
        description:
          "Exceptions land in a queue, which may be a simple screen or a view in a connected tool. Status changes and reviewer decisions are stored so each item can be traced.",
      },
    ],
    stackLabel: "Tools we may consider",
    stack: [
      "Temporal",
      "n8n",
      "UiPath",
      "Azure AI",
      "Google Document AI",
      "Snowflake",
      "Databricks",
    ],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "intelligent automation.",
      lead: "Choosing a process, handling exceptions and judging whether it's worth it.",
    },
    faqs: [
      {
        q: "How is this different from RPA?",
        a: "Robotic process automation (RPA) copies fixed steps, often through the same screens a person uses. Intelligent automation keeps that kind of rule-following and adds AI for inputs that vary, like documents and emails. If your process is fully predictable, RPA or a simple integration may be all you need.",
      },
      {
        q: "What should we automate first?",
        a: "Look for work that happens often, has reasonably clear rules and a defined outcome. Processing supplier invoices or sorting incoming requests are common candidates. A process that changes every week or is poorly understood is better fixed first.",
      },
      {
        q: "How long until it pays for itself?",
        a: "We can't promise a payback period. Before building, we estimate effort and running costs against the time the process takes now. Once it's live, you can compare actual handling time and error rates with that starting point.",
      },
      {
        q: "Do we have to replace our existing bots?",
        a: "Not necessarily. A bot that works well can remain one step in a larger workflow. We'll suggest replacing it only if it's fragile or costly to maintain.",
      },
      {
        q: "What happens when the system isn't sure?",
        a: "The item goes to a reviewer with the source document, the extracted details and the reason it was flagged. Some exceptions will always need human judgement, and we don't try to automate those away.",
      },
      {
        q: "Can it run in our own environment?",
        a: "Often, yes. Workflows can run in your cloud account or on your own servers. Some AI and document services are only available as cloud services, so we confirm early what your data policies allow.",
      },
    ],
    projects: {
      eyebrow: "Related software projects",
      prefix: "Workflow projects with",
      accent: "people in control.",
      lead: "AR Workflow is in production. It automates scheduled invoice reminders and uses AI to draft replies for approval. Dacche is a rules-based approval workflow, not an AI project. It connects Azure AD and SAP, and a person still approves or rejects the request. Not every workflow needs AI.",
      slugs: ["ar-workflow", "dacche"],
    },
    cta: {
      eyebrow: "Discuss your process",
      title: "Which repetitive work would you like to make easier?",
      lead: "Describe the work, roughly how often it happens and where it tends to get stuck. A rough outline is plenty, including for a process that is still being designed.",
    },
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    seoTitle: "AI Consulting & Advisory | Triodec",
    titlePrefix: "Know where AI makes sense",
    titleAccent: "before you invest in it.",
    short: "Help exploring where AI fits, what's practical and what is worth building.",
    summary:
      "Not sure where AI fits? We can help you explore the options, understand what's practical and decide what is worth building.",
    long: "Not every business problem needs AI, and not every AI product is worth buying. If you're exploring an idea, unsure where to begin, or weighing a specific decision, we can help you see whether AI is suitable, compare build, buy and adapt options, and decide on a sensible first step.",
    icon: Lightbulb,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "Start with the business need,",
      accent: "not the AI tool.",
    },
    tldr: "New AI products appear constantly, and it can be hard to tell which ones solve a real problem and which add complexity. Consulting is also a place to start if you only have an idea.",
    overview: [
      "We look at the idea or problem, the information that would be needed, the available AI options and how a solution would be managed. Sometimes a custom AI solution is the right answer. Other times an existing product or a simpler software change is better. Not every situation will benefit from AI.",
      "That might mean exploring a new product idea, looking at why support questions take so long to answer, or checking whether information spread across several places is usable yet. You come away with a clearer view of what to do first, what to postpone and what to leave alone.",
      "Our advice covers technology and project planning. You can take the plan to developers you already work with, to another vendor, or ask us to help build it. A technology team is not a requirement for starting.",
    ],
    team: {
      title: "Advice tied to what a build would take",
      description:
        "The assessment covers use cases, data, build-versus-buy options and the risks of each path. You can take the recommendations to your own team or another vendor.",
    },
    outcomes: [
      { value: "Need", label: "Business problem first" },
      { value: "Choice", label: "Build, buy or adapt" },
      { value: "Plan", label: "Clear next steps" },
    ],
    capabilitiesHeading: {
      eyebrow: "Advisory areas",
      prefix: "The decisions we can",
      accent: "help you make.",
      lead: "You might come to us with one specific decision or a broad set of questions. We shape the engagement around that.",
    },
    capabilities: [
      {
        title: "Where AI could help",
        description:
          "Explore an idea, identify possible uses and weigh each one for value and feasibility.",
      },
      {
        title: "What information and technical pieces are needed",
        description:
          "This means checking what information exists or would need to be gathered, where it would sit, who can access it and whether it is good enough for the job.",
      },
      {
        title: "Build, buy or adapt",
        description:
          "Compare a custom solution, an off-the-shelf product and extending software that already exists.",
      },
      {
        title: "Which platform or vendor",
        description:
          "Evaluate AI platforms and vendors against your requirements, including fit, running costs and lock-in.",
      },
      {
        title: "What could go wrong",
        description:
          "Consider operational, security and privacy risks, and where human review is needed.",
      },
      {
        title: "What to do first, and who needs to know",
        description: "Set out a phased roadmap and a sensible first step, including who needs to understand the chosen approach.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "From AI ideas to",
      accent: "a practical roadmap.",
    },
    process: steps([
      ["Understand the idea or need", "We discuss your goals, what you know so far, and any systems or constraints that already exist."],
      ["Identify opportunities", "We look at ideas, problems and processes where AI may help."],
      ["Compare options", "We review costs, risks, data needs and technical choices."],
      ["Set priorities", "We prepare a practical sequence of work based on value and feasibility."],
      [
        "Support the first steps",
        "Where agreed, we help move from planning into implementation.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "When AI consulting",
      accent: "can help.",
      lead: "It's most useful when a decision is needed and the options aren't yet clear. These are some common situations.",
    },
    useCases: [
      "You have an idea and want to know whether AI is a good fit",
      "You're comparing AI vendors or platforms and want a technical view",
      "Several ideas are on the table but there's no agreed priority",
      "You need to choose between building a solution and buying one",
      "You want to know what information and technical pieces a first version would need",
      "People are already using AI tools and you need practical guidelines",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "A clearer plan for",
      accent: "moving forward.",
      lead: "We agree the deliverables before starting. They may include:",
    },
    deliverables: [
      "A list of possible AI use cases",
      "A prioritised roadmap",
      "Build-versus-buy recommendations",
      "Technology and vendor comparisons",
      "Practical guidance on AI usage and governance",
      "Training or ongoing advisory support, where agreed",
    ],
    related: {
      lead: "If the question goes beyond AI, or you'd like to read more before talking, these are good next steps.",
      links: [
        {
          label: "IT Consulting & Advisory",
          to: "/solutions/$slug",
          slug: "it-consulting-advisory",
        },
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        { label: "Banks & Insurance", to: "/industries/$slug", slug: "banks-insurance" },
        { label: "Non-Profit", to: "/industries/$slug", slug: "non-profit" },
        {
          label: "When to buy or build AI",
          to: "/blog/$slug",
          slug: "buying-vs-building-in-the-age-of-ai",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "What we look at in",
      accent: "a technical assessment.",
      lead: "We look at the idea or problem, the information that would be needed, the available AI options and how a solution would be managed. The depth depends on the decision in front of you.",
    },
    technical: [
      {
        title: "Data and integration readiness",
        description:
          "This is a check of source systems, data quality, available APIs, access controls and how information would reach an AI application. An API is the supported way one system requests data or an update from another. If the product is new, this can also cover what information would need to be collected.",
      },
      {
        title: "Choice of approach",
        description:
          "We compare prompting, retrieval-augmented generation (RAG), fine-tuning, classic machine learning and plain business rules. RAG means looking up relevant material before the model answers. Fine-tuning means training a model further on your examples, which most projects do not need.",
      },
      {
        title: "Models and hosting",
        description:
          "Hosted model APIs compared with models run in your own cloud, considering data location, expected volume, latency and operating cost. Latency is how long a response takes. Hosting is where the model runs and where the data is processed.",
      },
      {
        title: "Evaluation and governance",
        description:
          "Evaluation is how quality will be measured before and after launch. Governance is who owns each system, what gets logged, which uses require human sign-off and what staff are allowed to do with the tools.",
      },
    ],
    stackLabel: "Platforms we may assess",
    stack: ["OpenAI", "Anthropic", "AWS", "Azure", "Google Cloud"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "AI consulting.",
      lead: "How our advice works and where its limits are.",
    },
    faqs: [
      {
        q: "Are you tied to particular vendors?",
        a: "Our recommendations start from your requirements, existing systems and budget. Triodec also builds software, so if we suggest custom development, you're free to have another team deliver it. Ask us about any vendor relationships relevant to your decision.",
      },
      {
        q: "Will you tell us if we don't need AI?",
        a: "Yes. If a process change, a standard integration or an ordinary software feature would solve the problem more simply, that will be our recommendation.",
      },
      {
        q: "Do you advise leadership teams?",
        a: "Yes. We explain options, trade-offs and risks in plain language so decision-makers can choose what to prioritise and fund. This is technology planning, and we don't provide financial or investment advice.",
      },
      {
        q: "Can you review vendor contracts?",
        a: "We can comment on technical and commercial points, such as usage limits, data handling terms, service levels and how easily you could leave. That isn't legal advice, so your legal counsel should review the contract itself.",
      },
      {
        q: "What about AI safety, ethics and regulation?",
        a: "We help you write practical guidelines on acceptable use, fairness, transparency and human oversight. We don't certify compliance. For legal or regulatory obligations, we work alongside your legal or compliance advisers.",
      },
      {
        q: "Do you train our team or stay involved afterwards?",
        a: "We can. Workshops for staff, hands-on sessions for developers and periodic reviews of the roadmap can be included or added later if you want them.",
      },
      {
        q: "How soon can we start?",
        a: "It depends on the scope of the engagement and our current availability. Once we understand the decisions you need to make, we'll confirm a start date.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Examples of where",
      accent: "AI fits in.",
      lead: "AR Workflow is in production: AI drafts replies and the team approves them. Role agents is ongoing work, in which AI agents take on defined tasks while a person merges the work. Neither project is a consulting engagement, and neither shows every AI service.",
      slugs: ["ar-workflow", "role-agents"],
    },
    cta: {
      eyebrow: "Start a conversation",
      title: "Exploring an idea, or facing an AI decision? Let's work through it.",
      lead: "Share what you're thinking about or the decision you're facing. We'll reply by email and suggest how we could help, or tell you if you may not need us.",
    },
  },
  {
    slug: "generative-ai-development",
    title: "Generative AI Development",
    seoTitle: "Generative AI Development | Triodec",
    titlePrefix: "Build AI applications that turn information into",
    titleAccent: "useful drafts, summaries and tools.",
    short: "Applications that draft, summarise, analyse information or support a task.",
    summary:
      "Build applications and features that use AI to create drafts, summaries, analyse information or support a particular task.",
    long: "We build applications and features that use AI to create drafts, summaries, analyse information or support a particular task. That can be a new AI-powered product, or a feature added to software you already have. We focus on useful outputs, a way for people to review them, and the cost of running the product over time.",
    icon: Sparkles,
    overviewHeading: {
      eyebrow: "Overview",
      prefix: "Turning generative AI into",
      accent: "a product people can use.",
    },
    tldr: "Generative AI can help people create, summarise and work with information. A useful product, though, needs more than access to an AI model.",
    overview: [
      "It needs to understand the task, use the right information, produce output that meets the requirements and give people a way to review the result. We bring those parts together in an application, whether the product is new or already in use.",
      "Picture a proposal tool. It pulls approved service descriptions and past examples, fills in a template and marks anything it couldn't support with a source. A person then edits and approves the draft.",
      "Generated content can be wrong or off-tone, so testing and human review are part of the design. If an off-the-shelf writing assistant already covers the need, or a fixed template would do, we'll say so.",
    ],
    team: {
      title: "Review real output as the product takes shape",
      description:
        "A drafting or summary tool has to be judged on the work it produces. We review sample outputs with the people who will use the application, including tone, missing sources and running cost.",
    },
    outcomes: [
      { value: "Focus", label: "A clearly defined task" },
      { value: "Review", label: "Built into the product" },
      { value: "Cost", label: "Planned from the start" },
    ],
    capabilitiesHeading: {
      eyebrow: "Capabilities",
      prefix: "What we can build with",
      accent: "generative AI.",
      lead: "We can build a new standalone product or add a generative feature to software you already offer.",
    },
    capabilities: [
      {
        title: "Drafting assistants",
        description:
          "Tools that prepare first drafts of proposals, reports and other documents in your format.",
      },
      {
        title: "Summaries and research",
        description:
          "Applications that condense long documents or help people explore approved information, with links back to sources.",
      },
      {
        title: "Content tools with a house style",
        description:
          "Generation that follows your brand and tone guidelines and passes through editorial review.",
      },
      {
        title: "Work with more than text",
        description:
          "Applications that read or produce images and other media, where a suitable model supports the format you need.",
      },
      {
        title: "AI features in your software",
        description: "Writing, rewriting or summarising features built into a new or existing product.",
      },
      {
        title: "Quality, cost and speed controls",
        description:
          "Evaluation of generated content, plus monitoring of usage costs and response times once people rely on it.",
      },
    ],
    processHeading: {
      eyebrow: "How we work together",
      prefix: "From the first prototype",
      accent: "to a working AI product.",
    },
    process: steps([
      [
        "Define the use case",
        "We learn who will use the application and what it needs to produce.",
      ],
      ["Build a prototype", "People who will use it try an early version using realistic information."],
      [
        "Check quality and safeguards",
        "We review factual accuracy, tone, permissions and expected behaviour.",
      ],
      ["Prepare for release", "We put monitoring, access controls and a rollout plan in place."],
      [
        "Improve over time",
        "Feedback, output quality, usage and running costs shape later changes.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where generative AI",
      accent: "can help.",
      lead: "These are good fits when people spend a lot of time drafting or reading and can review the result.",
    },
    useCases: [
      "Sales tools that prepare proposal drafts from approved material",
      "Marketing applications that create content within brand guidelines",
      "Internal assistants that summarise company documents",
      "Research tools that help organise findings",
      "Writing or summary features inside customer-facing applications",
      "Applications that generate or interpret images and other supported media",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What your AI product",
      accent: "includes.",
      lead: "Each product is scoped on its own. These are the usual components:",
    },
    deliverables: [
      "A custom generative AI application or feature",
      "Connections to the agreed data sources and models",
      "Quality and safety checks on the output",
      "Monitoring and cost controls appropriate to the product",
      "Technical documentation",
      "Handover and support arranged to suit the agreed scope",
    ],
    related: {
      lead: "A generative AI product still needs solid software around it. Explore the related work below.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Mobile Development", to: "/solutions/$slug", slug: "mobile-development" },
        { label: "AI Chatbots", to: "/ai/$slug", slug: "ai-chatbots" },
        { label: "Consulting Providers", to: "/industries/$slug", slug: "consulting-providers" },
        {
          label: "From AI pilot to production",
          to: "/blog/$slug",
          slug: "ai-pilot-to-production-roadmap",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "Technical approach",
      prefix: "The techniques behind",
      accent: "the product.",
      lead: "We use the simplest combination that meets your quality bar. Many products need only some of these.",
    },
    technical: [
      {
        title: "Retrieval",
        description:
          "Retrieval-augmented generation (RAG) means the application looks up relevant material in the information it has been given and hands it to the model with the request. This is a common way to work with private or frequently changing information.",
      },
      {
        title: "Fine-tuning",
        description:
          "Fine-tuning trains an existing model further on a set of examples. It can help with a consistent style or a narrow, repeated task. Most projects don't need it, and it's a poor way to keep facts current.",
      },
      {
        title: "Model routing and caching",
        description:
          "Model routing means using a less expensive model for straightforward tasks and a more capable one when the task needs it. This helps balance output quality and running costs. Caching reuses results or repeated input so the same work is not paid for twice.",
      },
      {
        title: "Evaluation and guardrails",
        description:
          "Evaluation means scoring outputs against agreed examples, using automated checks and human review. Guardrails are the filters and limits that check inputs and outputs, enforce formats and restrict what users can ask the system to do.",
      },
    ],
    stackLabel: "Tools we may consider",
    stack: [
      "OpenAI",
      "Anthropic",
      "Llama",
      "Stable Diffusion",
      "Vercel AI SDK",
      "Replicate",
      "Modal",
    ],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Common questions about",
      accent: "generative AI development.",
      lead: "Models, ownership, running costs and the quality of what gets produced.",
    },
    faqs: [
      {
        q: "Do we need to fine-tune a model?",
        a: "Usually not. Clear instructions and retrieval from your own content cover many use cases. We consider fine-tuning only when testing shows those approaches fall short and you have enough good examples.",
      },
      {
        q: "Can we use open-source models?",
        a: "Yes. Open-weight models can be a good fit when you need more control over hosting or cost. They also bring infrastructure work and their own licence terms, so we compare them with commercial models on your actual tasks.",
      },
      {
        q: "Will the output always be correct?",
        a: "No. Any generative model can produce mistakes. Grounding it in your sources, testing and output checks reduce them, and content that matters should be reviewed by a person before it's used.",
      },
      {
        q: "What does it cost to run?",
        a: "Running costs depend on the model, how much content goes in and out, and how many people use it. We estimate them during prototyping and can add usage limits and alerts. Any targets for cost, speed or quality are agreed for your project.",
      },
      {
        q: "Who owns what you build?",
        a: "Ownership of the custom code and other deliverables is set out in your signed agreement. Third-party models, APIs and open-source components remain under their own licences.",
      },
      {
        q: "How do you handle copyright concerns?",
        a: "We check the commercial terms of the models we use and keep track of the source material the application draws on. Questions about rights in generated content should go to your legal counsel.",
      },
      {
        q: "What if a model provider changes its pricing or retires a model?",
        a: "We keep the model-specific parts reasonably separate so switching is possible. A new model still needs testing and some prompt changes, and the effort depends on the product.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Generated drafts that",
      accent: "people review.",
      lead: "AR Workflow is in production and uses AI to draft replies that the team approves. LinkedIn prospects is ongoing internal tool development. It prepares a suggested solution for a person to assess, and it is not a completed customer product.",
      slugs: ["ar-workflow", "linkedin-prospects"],
    },
    cta: {
      eyebrow: "Discuss your idea",
      title: "Have an idea for an AI-powered product? Let's explore it.",
      lead: "Tell us who it's for and what it should help them produce. We'll talk through whether generative AI is the right fit and what a first version could include.",
    },
  },
];
