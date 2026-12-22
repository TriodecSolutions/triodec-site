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
    title: "AI Chatbots",
    titlePrefix: "AI",
    titleAccent: "Chatbots",
    short:
      "A chatbot that answers from your docs and old tickets, and passes the chat to a person when it should.",
    long:
      "We build chatbots that look up your documentation, closed tickets, and product data before they answer. If the question is odd, or the bot is not sure, a person gets the transcript. We check a set of real questions before each release.",
    icon: Bot,
    tldr:
      "Answers come from your own material. We share a first version once the approach and the source material are clear.",
    overview: [
      "The demo is rarely the problem. The real inbox is. People ask half a question, leave out the order number, or phrase the same thing three ways. If the bot invents an answer and someone senior sees it, the project stops.",
      "We start with your docs, closed tickets, catalog, and runbooks. An answer has to point at something in that material, so your team can see where it came from.",
      "The bot takes the questions that come in every day. The strange ones still reach someone on the team. Support can see what people keep asking, which helps show where the docs need more detail.",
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
      { value: "Source shown", label: "Beside each answer" },
      { value: "Checked", label: "Before each release" },
    ],
    stack: ["OpenAI", "Anthropic", "Pinecone", "LangChain", "Zendesk", "Intercom", "Twilio"],
    faqs: [
      { q: "How accurate are the answers?", a: "We run a fixed set of questions before each release. If the bot is not sure, the chat goes to a person." },
      { q: "Can we keep our data private?", a: "We design for the boundary you set: your own network when needed, retention rules you choose, and model providers that match your review. Your security team sees the data path before anything ships." },
      { q: "How is this different from a bot we could buy?", a: "A bought bot asks you to fit the company into its screens. We wire the answers to your docs and tickets, decide when a person takes over, and leave you a log of what it said." },
      { q: "Where can it live?", a: "On the website, inside the product, in Slack, and in Microsoft Teams. WhatsApp, SMS, or phone can be added when the project needs them. Same answers, different places." },
      { q: "How long does a first version take?", a: "We can't commit a start date or length before the approach is discussed. That includes the test questions, the monitoring, and the handoff to a person. It is not just a chat window." },
      { q: "Do you stay on after it launches?", a: "If you want us to. That usually means a weekly look at questions the bot could not answer, more test cases, and a longer review every few months." },
    ],
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    titlePrefix: "AI",
    titleAccent: "Agents",
    short:
      "Agents that do a task in your systems, then stop. Anything expensive waits for a person.",
    long:
      "We build agents that plan a task and carry it out in your CRM, ticketing system, ERP, or data platform. Each step is recorded, and a person approves the steps that are expensive or hard to undo.",
    icon: BrainCircuit,
    tldr:
      "Agents that complete work across several steps in your systems. Each action is recorded, important steps wait for approval, and you can stop the agent.",
    overview: [
      "A chatbot answers a question. An agent carries out the work that follows, such as updating a record, creating a ticket, or drafting an email. That follow-up often means moving between several systems.",
      "We give each agent a limited set of actions: updating a CRM record, creating a ticket, reading a database, issuing a refund, or drafting an email. Each action has its own permissions, and repeating it does not create a duplicate. Actions that are expensive or hard to undo wait for a person to approve them. Every step is recorded.",
      "We look at how many workflows finish from start to end, how many go to a person, and how much time the team saves. We share those numbers with you.",
    ],
    capabilities: [
      { title: "Actions in your systems", description: "The agent can act in your CRM, ERP, ticketing system, and internal tools. Each action has set permissions, retries on failure, and protection against duplicate changes." },
      { title: "Steps you can check", description: "A task is split into smaller steps. Each step can be checked, and a run can be paused and continued from a saved point." },
      { title: "What the agent remembers", description: "The agent can keep earlier tasks, reference material, and the steps for a process. We set how long that information is kept, who it applies to, and which personal details are left out." },
      { title: "Approval for important actions", description: "A person reviews actions that are expensive or hard to undo. Each decision is recorded, and a change can be reversed where the system allows it." },
      { title: "A record of each run", description: "We record each prompt, action, and decision, so a failed run can be reviewed and run again." },
      { title: "Cost controls", description: "Each task has a budget. We choose a model that fits the step and reuse earlier results where that is safe, so the running cost is easier to predict." },
    ],
    process: [
      { step: "01", title: "Map workflow", description: "Pick a process that repeats often, and write down what a finished task looks like." },
      { step: "02", title: "Tool design", description: "Define each action the agent can take, who is allowed to use it, what happens if it fails, and how to avoid doing it twice." },
      { step: "03", title: "Agent build", description: "Build the agent and test it against work your team has already completed, before it handles live work." },
      { step: "04", title: "Deploy", description: "Put it into use with a record of each step, a way to stop it, approval for important actions, and a person to send unclear cases to." },
      { step: "05", title: "Iterate", description: "Add actions once the agent is handling the first task reliably. A person keeps approving the steps that need a review." },
    ],
    deliverables: [
      "An agent running on live work, with a list of the actions it can take and their permissions",
      "A dashboard that shows each step of a run",
      "Approval requests sent through Slack, Teams, or email",
      "A set of checks based on work your team has already completed",
      "Notes on how to stop the agent and reverse a change",
    ],
    useCases: [
      "Sales-ops agent that enriches leads, drafts outreach and updates CRM",
      "Support agent that triages, refunds and resolves tier-one tickets end-to-end",
      "Finance agent that reconciles invoices against POs and flags anomalies",
      "IT agent that handles access requests, password resets, and accounts for people joining, moving, or leaving",
      "Research agent that monitors competitors, summarizes filings, and posts to a channel",
    ],
    outcomes: [
      { value: "Time back", label: "On the workflow" },
      { value: "Person", label: "On risky steps" },
      { value: "Logged", label: "Every action" },
    ],
    stack: ["LangGraph", "OpenAI", "Anthropic", "Temporal", "Vercel", "Supabase", "Datadog"],
    faqs: [
      { q: "Are agents safe in production?", a: "Safety depends on limits, approvals, and monitoring. We design for scoped tools, a person on high-stakes steps, a way to stop the agent, and a log of what it did." },
      { q: "How do you talk about value?", a: "We measure time on the workflow from day one and share that view with you. We don't invent an ROI number before the work is live." },
      { q: "Can agents access our existing systems?", a: "Yes, through the APIs your systems provide. Each agent uses an account limited to the actions it needs, and every action is recorded." },
      { q: "What if an agent makes a mistake?", a: "High-risk actions wait for a person. Every step is logged. We design for rollback where the system allows it, and a clear way to stop the agent." },
      { q: "How do you measure success?", a: "Per-workflow numbers: time saved, completion rate, and how often a person had to take over. We share those numbers with you." },
      { q: "Is this just RPA with a new label?", a: "No. Classic RPA follows brittle scripts that break when a screen shifts. Agents work from intent, handle odd cases better, and ask for help when they're not sure." },
    ],
  },
  {
    slug: "ai-integrations",
    title: "AI Integrations",
    titlePrefix: "AI",
    titleAccent: "Integrations",
    short:
      "AI inside Salesforce, Zendesk, Slack, Notion, and the other tools your team opens.",
    long:
      "We add AI to the tools your team uses, such as Salesforce, Zendesk, Slack, and Notion. It can summarize a record, draft a reply, or sort tickets, and people keep using the same login.",
    icon: Plug,
    tldr:
      "AI features inside Salesforce, HubSpot, Slack, Notion, and your internal apps, using the tools and logins your team has today.",
    overview: [
      "People are more likely to use AI when it sits in the tool where the work happens. A sales team works in Salesforce, a support team works in Zendesk, and other teams keep notes in Notion. Asking them to open a separate chat window adds another step to the day.",
      "We put the AI in those tools, as a sidebar, a slash command, a field, or an action that runs when a record changes. It follows the permissions each person has. What it writes is saved back in the system where that record lives, with a note of where it came from.",
      "We start with the integration your team needs first, and check how often people use it and how much time it saves. Further integrations can follow once that one is in use.",
    ],
    capabilities: [
      { title: "Inside your tools", description: "The AI feature appears in the tools your team uses for the work, so they can stay in the same screen." },
      { title: "Actions when a record changes", description: "When a record is created or updated, the integration can sort it, summarize it, and send it to the right person." },
      { title: "Saved back to your records", description: "What the AI writes is saved in the system that holds the record, with a note of its source and a log of the change." },
      { title: "Same permissions", description: "The integration follows your single sign-on, user roles, and field permissions. The AI can see the same information as the person using it." },
      { title: "A record of changes", description: "Each action is logged, cost can be viewed by team, and a change can be reversed where the system allows it." },
      { title: "Choice of model", description: "The model can be changed when the work, the price, or your contract changes." },
    ],
    process: [
      { step: "01", title: "Audit", description: "List the tools, how data moves between them, and the steps where AI could help during the day." },
      { step: "02", title: "Prioritize", description: "Compare the options by value, difficulty, and how soon the team could use them. Choose the first one together." },
      { step: "03", title: "Build", description: "Build the chosen integration from start to finish, and record how often people use it." },
      { step: "04", title: "Measure", description: "Review usage, time saved, and feedback from the people using it each week." },
      { step: "05", title: "Scale", description: "Add further integrations in the same way, once the first one is in use." },
    ],
    deliverables: [
      "The agreed integrations, running inside the tools your team uses",
      "A dashboard for usage and time saved, by team",
      "A connection to the chosen model, with a report of its cost",
      "Architecture notes and a privacy note when a review asks for them",
      "Notes on how the integrations were built, for later integrations",
    ],
    useCases: [
      "Salesforce: extra details on leads, call summaries, and suggestions for the next step",
      "Zendesk and Intercom: macro generation, ticket triage, multilingual replies",
      "Notion and Confluence: summaries and answers drawn from the pages in the workspace",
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
      { q: "Will this disrupt our team's workflow?", a: "The AI feature appears inside the tools the team uses. People can choose to use it, and it can be switched off." },
      { q: "Do we need to change vendors?", a: "We work with the software your team uses today, so a change of vendor is rarely needed." },
      { q: "How do you handle PII?", a: "We limit what the model sees, redact fields when needed, and follow the retention rules your review sets. Your security team sees the data path before anything ships." },
      { q: "Can we phase the rollout?", a: "Yes, and we recommend it. Launch one or two integrations, prove value with usage data, then expand." },
      { q: "What about security review?", a: "We provide architecture notes and a privacy note when a review asks for them. Your reviewers get a clear picture of the data path." },
      { q: "What if a vendor changes their API?", a: "Integrations are versioned and tested. We watch upstream changes and plan updates so the work does not quietly break." },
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
      "A script for the normal case. A person for the exceptions. A first workflow on work your team does often.",
    overview: [
      "The normal path is the easy part. Then a PDF arrives in a different layout, someone writes a note in the margin, or the case is one nobody wrote down. A fixed script stops there, and the work comes back to a person anyway.",
      "We build the workflow on Temporal or n8n. It reads the document, follows the steps your team uses, and writes back to your current systems. When it is not sure, the item goes to a person with the document and a suggested next step.",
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
      { value: "Clear finish", label: "On a workflow your team does often" },
      { value: "Keeps running", label: "After it goes live" },
    ],
    stack: ["Temporal", "n8n", "UiPath", "Azure AI", "Google Document AI", "Snowflake", "Databricks"],
    faqs: [
      { q: "How is this different from RPA?", a: "A normal bot follows a script and stops when the screen or the document changes. This still uses those scripts for the steps that never change, and sends the real exceptions to a person." },
      { q: "What should we automate first?", a: "Something your team does often, with a clear finish. Invoices, claims, onboarding, or sorting tickets." },
      { q: "How long until it pays for itself?", a: "We count time saved from the start, and share that number with you." },
      { q: "Do you replace the bots we have now?", a: "No. They can stay. A bot you run today becomes one step the workflow can call." },
      { q: "What happens when it is not sure?", a: "A person gets the item, what the system thinks should happen next, and a way to take it from there." },
      { q: "Does it run in our own network?", a: "It can. AWS, Azure, Google Cloud, your own servers, or a locked-down network. The workflow is the same." },
    ],
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    titlePrefix: "AI",
    titleAccent: "Consulting",
    short:
      "Help deciding what to build, what to buy, and what to leave alone. Our advice is independent of the tool vendors.",
    long:
      "We help leadership decide where AI is useful, what to build or buy, and how to measure the result. Our advice is independent of the tool vendors.",
    icon: Lightbulb,
    tldr:
      "Help with an AI plan, the rules for using it, and training for your team. We help you decide what to fund, what to buy, and what to leave alone.",
    overview: [
      "Leadership is often asked for an AI plan. Vendors suggest their own products, and teams inside the company try separate experiments. Someone has to decide which ideas are worth funding and which to leave alone.",
      "We recommend tools based on what your business needs, and we take no commission from vendors. We look at how the business works, rank the uses of AI that matter, write a plan in stages, and help while the first pieces go into use.",
      "When we hand off, you have a ranked list of work, written rules for how AI is chosen and checked, and a team that can continue the work.",
    ],
    capabilities: [
      { title: "Opportunity mapping", description: "Workshops to list the ways AI could be used, and rank them by value, whether they can be done, and the risk if they go wrong." },
      { title: "Governance frameworks", description: "Written rules for how AI is chosen, checked, and run." },
      { title: "Build vs. buy", description: "We compare building a tool with buying one, and recommend a product you can buy when it fits the work." },
      { title: "Vendor selection", description: "Help writing a request for proposals, comparing AI platforms, and reviewing their contracts." },
      { title: "Team enablement", description: "Hands-on training for engineering, product, and analytics teams. Workshops, code reviews, and pair sessions." },
      { title: "Leadership briefings", description: "Clear notes for leadership on options, tradeoffs, and what to fund first in your sector." },
    ],
    process: [
      { step: "01", title: "Discover", description: "Talk with the people involved and look at how the work, the data, and the process run today." },
      { step: "02", title: "Map", description: "Rank the possible uses of AI by value, risk, effort, and whether you have the data they need." },
      { step: "03", title: "Recommend", description: "A plan in stages, with an owner for each part, a rough idea of cost, the rules for using AI, and the order of the first pieces of work." },
      { step: "04", title: "Enable", description: "Hands-on support while the first pieces go into use, so your team can run them afterward." },
      { step: "05", title: "Govern", description: "Advice after the project, and a review every quarter as your priorities change." },
    ],
    deliverables: [
      "A list of possible uses of AI, ranked by value, risk, and effort",
      "An AI plan in stages, with a rough budget and an owner for each part",
      "Written rules for how AI is chosen, checked, and run",
      "Vendor evaluation pack and contract redlines where relevant",
      "Training notes your engineering and product teams can keep using",
    ],
    useCases: [
      "Leadership AI strategy and periodic briefings",
      "Finding where AI could be used across a large set of projects",
      "Build-vs-buy analysis for a major AI platform decision",
      "Governance and risk notes ahead of a review",
      "Advisory support for leadership on the first AI work",
    ],
    outcomes: [
      { value: "Approach first", label: "Then a start date" },
      { value: "0", label: "Commission from vendors" },
      { value: "Quarterly", label: "Reviews after the project" },
    ],
    stack: ["OpenAI", "Anthropic", "AWS", "Azure", "Google Cloud"],
    faqs: [
      { q: "Are you tied to specific vendors?", a: "No. We give advice and take no commission from vendors. The recommendation follows the limits and needs of your project." },
      { q: "Do you advise leadership?", a: "Yes. We can brief leadership on options, tradeoffs, and what to fund first, with a clear list of what we will deliver." },
      { q: "How fast can we get started?", a: "The approach comes first. A start date is shared after that." },
      { q: "Do you train our team?", a: "Yes. We run workshops, code reviews, and pair sessions, so your team can continue the work." },
      { q: "What about AI safety and ethics?", a: "We help write practical rules for risk, fairness, transparency, and what happens when something goes wrong, shaped to the review that project needs." },
      { q: "What deliverables can we expect?", a: "A scored use-case list, a phased roadmap, written rules for how AI is chosen and checked, vendor notes when needed, and training material your team can keep using." },
    ],
  },
  {
    slug: "generative-ai-development",
    title: "Generative AI Development",
    titlePrefix: "Generative AI",
    titleAccent: "Development",
    short:
      "Tools that draft from your own material, with a check on quality and cost.",
    long:
      "We design, build, and look after tools that draft proposals, marketing material, and other content from the documents and guidelines you have. We agree how to check quality, speed, and cost.",
    icon: Sparkles,
    tldr:
      "Drafting tools on your own material, with clear notes on quality, speed, and cost.",
    overview: [
      "Teams work from long documents, brand guidelines, proposal templates, and creative briefs. Generative AI can draft more of that material. The product around the model still has to match your brand, work when many people use it, and stay within the cost you set.",
      "We build that product: the task it handles first, the instructions for the model, the checks on its output, the limits on what it can produce, the choice of model, and a view of the cost. We agree a quality target with you and check the output against it before each release.",
      "You receive a drafting tool your team can use, with the checks and cost reporting needed to keep improving it after launch.",
    ],
    capabilities: [
      { title: "Copilots", description: "Assistants inside your product that draft and summarize material from your own field of work." },
      { title: "Content engines", description: "Drafts produced in volume, checked against your brand, tone, and quality rules." },
      { title: "Multimodal", description: "Generation of text, images, audio, and video, with a record of the source material." },
      { title: "Fine-tuning", description: "Training a model further on your examples when prompts and your own material are not enough for the task." },
      { title: "Checks on the output", description: "Checks for accuracy, tone, safety, and fit with your brand, run before every release." },
      { title: "Cost and speed", description: "We reuse earlier results, choose a model that fits each task, and use smaller models where they can do the work, to keep cost and response time within the limits you set." },
    ],
    process: [
      { step: "01", title: "Define", description: "The first task the product will handle, how success will be measured, and the quality you expect before it is used." },
      { step: "02", title: "Prototype", description: "A first draft the team can review on real inputs." },
      { step: "03", title: "Harden", description: "Check the output, set limits on what it can produce, monitor it, and test it under load before people outside the team use it." },
      { step: "04", title: "Launch", description: "Release it to a few users first, watch how it runs, and keep a way to return to the previous version." },
      { step: "05", title: "Operate", description: "Adjust the output, watch the cost, and plan changes as the available models change." },
    ],
    deliverables: [
      "The drafting tool, available to your users",
      "Limits that keep the output on brand and safe, with a log of what it produced",
      "A set of checks for quality, accuracy, and tone",
      "A dashboard for cost and response time, broken down by feature",
      "Documentation and a handoff for your team",
    ],
    useCases: [
      "Sales copilot that drafts personalized proposals from your CRM",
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
      { q: "Do we need to fine-tune a model?", a: "Usually no. Clear instructions and a search over your own material are enough for most uses. We train a model further when the checks on your examples show that it is needed." },
      { q: "Can we use open-source models?", a: "Yes, when cost, control, or where the model runs matters. We compare options on your own cases and pick from that, not from a preferred vendor list." },
      { q: "How do you handle copyright and IP?", a: "We use models with commercial licenses where the product needs them, keep clear notes on what material was used, and avoid grey areas. Legal sign-off stays with your counsel." },
      { q: "What does it cost to run?", a: "We plan for cost from day one: routing, caching, and smaller models where they fit." },
      { q: "Can we own the IP?", a: "Yes. Code, prompts, and any fine-tuned weights you commission are yours, with vendor licenses documented where they apply." },
      { q: "What if model providers change pricing?", a: "We design so a provider swap is possible. How much work that takes depends on the product. We watch pricing and tell you when a change is worth making." },
    ],
  },
];
