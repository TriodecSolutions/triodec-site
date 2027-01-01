import type { LucideIcon } from "lucide-react";
import { Workflow, Users, ShieldCheck, Code2, Smartphone, CloudCog } from "lucide-react";

export type SolutionHeading = {
  eyebrow?: string;
  prefix: string;
  accent: string;
  lead?: string;
};

export type SolutionRelatedLink = {
  label: string;
  to:
    | "/ai/$slug"
    | "/solutions/$slug"
    | "/industries/$slug"
    | "/blog/$slug"
    | "/case-studies/$slug";
  slug: string;
};

type SolutionItem = { title: string; description: string };

export type Solution = {
  slug: string;
  title: string;
  titlePrefix: string;
  titleAccent: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  headlinePrefix: string;
  headlineAccent: string;
  short: string;
  long: string;
  icon: LucideIcon;
  overviewHeading: SolutionHeading;
  tldr: string;
  overview: string[];
  proofNote?: {
    before: string;
    label: string;
    slug: string;
    after: string;
  };
  team: SolutionItem;
  capabilitiesHeading: SolutionHeading;
  capabilities: SolutionItem[];
  processHeading: SolutionHeading;
  process: { step: string; title: string; description: string }[];
  useCasesHeading: SolutionHeading;
  useCases: string[];
  deliverablesHeading: SolutionHeading;
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  related: { lead: string; links: SolutionRelatedLink[] };
  technicalHeading: SolutionHeading;
  technical: SolutionItem[];
  stackLabel?: string;
  stack?: string[];
  faqHeading: SolutionHeading;
  faqs: { q: string; a: string }[];
  projects: SolutionHeading & { slugs: string[] };
  methodNote?: string;
  cta: { eyebrow: string; title: string; lead: string };
};

const steps = (items: [string, string][]) =>
  items.map(([title, description], i) => ({
    step: String(i + 1).padStart(2, "0"),
    title,
    description,
  }));

export const solutionHubFaqs = [
  {
    q: "How do I choose a service?",
    a: "Start with the job. Build covers websites, web applications and mobile apps. Operate covers ongoing IT support and cloud infrastructure. Advise covers a written options plan, or application security work. If two services seem to fit, say what needs to change first.",
  },
  {
    q: "Can we start with one service?",
    a: "Yes. A first piece of work can be a website, a support agreement, a cloud review or a written plan. Later work can follow once that first scope is clear.",
  },
  {
    q: "Do you replace systems we already use?",
    a: "Not by default. We look at what should stay, what needs to change, and where records currently get copied by hand. Compatibility is confirmed after that review.",
  },
  {
    q: "Do we need AI for this kind of project?",
    a: "No. Most of this work is ordinary software, support or infrastructure. AI can be added later if it helps a real task. The AI pages cover that separately.",
  },
  {
    q: "What if we only have an early idea?",
    a: "That is enough to start. Tell us who would use the result and the first action they need to take. You do not need a finished specification.",
  },
];

export const solutionHubRelated: { lead: string; links: SolutionRelatedLink[] } = {
  lead: "These pages describe software and IT services. The AI pages cover chatbots, agents and automation. Industry pages describe typical sector work.",
  links: [
    { label: "AI services", to: "/ai/$slug", slug: "ai-consulting" },
    { label: "Industry & Manufacturing", to: "/industries/$slug", slug: "industry-manufacturing" },
    { label: "Healthcare", to: "/industries/$slug", slug: "healthcare" },
  ],
};

export const solutions: Solution[] = [
  {
    slug: "managed-services",
    title: "Managed Services",
    titlePrefix: "Managed",
    titleAccent: "Services",
    label: "Managed Services",
    seoTitle: "Managed IT support | Triodec",
    seoDescription:
      "Managed IT support for monitoring, patching, user requests and agreed maintenance. Response times and included systems are set in the service agreement.",
    headlinePrefix: "Keep your technology running smoothly,",
    headlineAccent: "without managing everything yourself.",
    short: "Everyday IT operations, monitoring, maintenance and support.",
    long: "Keeping IT systems running takes time. From user support and routine maintenance to monitoring networks and cloud services, we help manage the day-to-day work so your team can focus on the business.",
    icon: Workflow,
    overviewHeading: {
      eyebrow: "Who owns the day-to-day work",
      prefix: "When IT support starts",
      accent: "taking up too much time.",
    },
    tldr: "Managed IT support is useful when someone needs to own monitoring, updates and user requests. The included systems, hours and response times are agreed in writing. An enquiry reply is not a support SLA.",
    overview: [
      "Small internal IT teams often have to handle everything at once: user requests, system updates, network issues, cloud accounts and vendor follow-ups. Important improvements can get pushed aside while the team deals with everyday problems.",
      "The usual decision is whether to keep support fully in-house, add help for agreed systems, or hand a defined set of monitoring and maintenance tasks to someone else. That depends on who already looks after the estate, and on what must stay available during the day.",
      "This can sit beside an existing IT person. It is ongoing operations work. It is not a substitute for a new application build, and it is not a round-the-clock security desk.",
    ],
    team: {
      title: "Support for the systems in the agreement",
      description:
        "We agree what is included, how requests are handled, and who to contact when something needs attention. Named engineers, hours and response times are confirmed for that agreement, not assumed from this page.",
    },
    capabilitiesHeading: {
      eyebrow: "What the support can cover",
      prefix: "Monitoring, requests",
      accent: "and maintenance.",
      lead: "The exact mix depends on the systems you already run and the work your team wants to keep.",
    },
    capabilities: [
      {
        title: "Monitoring and maintenance",
        description:
          "Watch the agreed endpoints, networks or cloud environments, and raise issues that could affect the people using them.",
      },
      {
        title: "Helpdesk and user support",
        description:
          "Give employees a clear way to report an IT issue, with ownership of the ticket until it is resolved or handed back.",
      },
      {
        title: "Updates and patch management",
        description:
          "Keep agreed systems and devices maintained, with a record of outstanding updates and exceptions.",
      },
      {
        title: "Vendor coordination",
        description:
          "Follow up with a provider when an issue sits with a service outside your direct control.",
      },
      {
        title: "Ongoing reviews",
        description:
          "Look at recurring issues and agree what should change. The review cadence is part of the service arrangement.",
      },
    ],
    processHeading: {
      eyebrow: "How support usually starts",
      prefix: "From the current setup",
      accent: "to an agreed service.",
    },
    process: steps([
      [
        "Understand the estate",
        "We learn the systems, users, current support arrangements and what must stay available.",
      ],
      [
        "Agree ownership",
        "We set out included systems, hours, access, documentation and how a request is handled.",
      ],
      [
        "Run the agreed work",
        "We carry out the monitoring, maintenance and support activities named in the agreement.",
      ],
      [
        "Review and adjust",
        "We look at recurring issues and agree changes to the service. Extra work is scoped separately.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where managed support",
      accent: "can help.",
      lead: "These are typical support situations. They are not a list of organisations we already support.",
    },
    useCases: [
      "An internal IT person spends the day on user requests and has no time for planned work.",
      "Devices, networks or cloud accounts need regular updates that nobody currently owns.",
      "Support is inconsistent because requests arrive by chat, email and hallway conversation.",
      "A growing team needs a clearer path for incidents without hiring a full internal desk.",
      "The current support arrangement does not say who owns a ticket after it is raised.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What an agreement",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the service.",
    },
    deliverables: [
      "A written list of included systems, hours and exclusions",
      "Monitoring and maintenance for the agreed estate",
      "A request path with ticket ownership",
      "Documentation and handover notes for the supported systems",
      "Reviews at the cadence named in the agreement",
    ],
    outcomes: [
      { value: "Support", label: "Day-to-day IT help" },
      { value: "Care", label: "Monitoring and maintenance" },
      { value: "Notes", label: "Documentation and handover" },
    ],
    related: {
      lead: "Managed support often sits beside cloud work, a security review, or advice on whether a system should change at all.",
      links: [
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        {
          label: "IT Consulting & Advisory",
          to: "/solutions/$slug",
          slug: "it-consulting-advisory",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "How the support usually fits",
      prefix: "Ownership, hours",
      accent: "and what stays outside.",
      lead: "The setup depends on the systems already in use and the people who look after them today.",
    },
    technical: [
      {
        title: "What is included",
        description:
          "A useful agreement names the systems, the hours and the kinds of request that are in scope. Work outside that list is a separate conversation.",
      },
      {
        title: "Ticket ownership",
        description:
          "Someone needs to own a request from the first report to the close or the handoff. The path should be clear to the person raising the issue.",
      },
      {
        title: "Response times",
        description:
          "Support response times belong in the agreement. The one-business-day reply to a new enquiry is a different promise.",
      },
      {
        title: "Access and handover",
        description:
          "Support needs agreed access, a record of changes, and notes your team can use if the arrangement ends or the estate changes.",
      },
    ],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about managed",
      accent: "IT support.",
      lead: "What teams usually want to know before changing who looks after day-to-day systems.",
    },
    faqs: [
      {
        q: "Does this replace our internal IT person?",
        a: "Not necessarily. Support can sit beside someone already on the team. We agree which systems and requests move, and which stay in-house.",
      },
      {
        q: "Are response times guaranteed on this page?",
        a: "No. Hours and response times are set in the service agreement. A reply to a new enquiry is not a support SLA.",
      },
      {
        q: "Do you monitor every system we use?",
        a: "Only the systems named in the agreement. We start by listing the estate and deciding what needs ongoing care.",
      },
      {
        q: "Is there a public managed-support case study?",
        a: "No. The public projects on this site are software builds. Managed support is described here as a service method, not as a named operations result.",
      },
    ],
    methodNote:
      "There is no public managed-support case study. The useful evidence is the agreed scope: included systems, ticket ownership, hours and handover notes.",
    projects: {
      eyebrow: "Public software work",
      prefix: "Software we have built,",
      accent: "not a support case study.",
      lead: "Occasion and Indotech are public software projects. They are not a managed-support result. Support is still agreed as included systems, ticket ownership, hours and handover notes.",
      slugs: ["occasion", "indotech"],
    },
    cta: {
      eyebrow: "Managed Services",
      title: "Let's talk about the IT support your business needs.",
      lead: "Tell us about your current setup, the issues your team faces and the kind of support you are looking for. We'll reply by email.",
    },
  },
  {
    slug: "it-consulting-advisory",
    title: "IT Consulting & Advisory",
    titlePrefix: "IT Consulting &",
    titleAccent: "Advisory",
    label: "IT Consulting & Advisory",
    seoTitle: "IT consulting and advisory | Triodec",
    seoDescription:
      "IT consulting for technology choices: review the current setup, compare options and leave with a written plan. Implementation is a separate decision.",
    headlinePrefix: "Make better technology decisions",
    headlineAccent: "with a clear plan.",
    short: "Technical advice, option comparison and a practical written plan.",
    long: "Choosing the right technology can be difficult when there are several options, different opinions and long-term costs to consider. We help you understand your choices and decide what makes sense for your business.",
    icon: Users,
    overviewHeading: {
      eyebrow: "The decision in front of you",
      prefix: "Good technology decisions start",
      accent: "with understanding the problem.",
    },
    tldr: "Advisory work produces a written options plan: what to keep, what to change, and what to do first. Building or migrating the chosen option is a later decision, not an automatic next sale.",
    overview: [
      "Should you build something new or use an existing platform? Is it time to move to the cloud? Which systems should stay, change or be replaced?",
      "These decisions can affect budgets, teams and operations for years. We look at the current setup, the constraint that started the conversation, and the options that are actually available.",
      "You may be starting a new project, reviewing systems you already run, or looking for a technical view before a larger investment. The useful outcome is a plan your team can follow, including the option to take that plan elsewhere.",
    ],
    team: {
      title: "Advice first, implementation only if you want it",
      description:
        "The conversation covers the business need and the technical detail. If you want help with a later build, that is a separate scope. If your team takes the plan forward, we hand over the notes.",
    },
    capabilitiesHeading: {
      eyebrow: "What the advice can cover",
      prefix: "Options, priorities",
      accent: "and a written plan.",
      lead: "The work stays on the decision. A product recommendation is useful only after the constraint is clear.",
    },
    capabilities: [
      {
        title: "Technology assessment",
        description:
          "Review the current applications, infrastructure and processes, and note what is working and what is getting in the way.",
      },
      {
        title: "Technology selection",
        description:
          "Compare platforms or vendors against the requirements, the budget shape and the systems that must stay.",
      },
      {
        title: "Architecture and planning",
        description:
          "Set out how systems should fit together and which technical work would be needed to reach the goal.",
      },
      {
        title: "Cloud and infrastructure advisory",
        description:
          "Explain hosting, migration and operating options. Named cloud work we can discuss includes AWS and Azure.",
      },
      {
        title: "Project planning",
        description:
          "Break a larger initiative into stages, with priorities and the decisions that still need an owner.",
      },
    ],
    processHeading: {
      eyebrow: "How advisory work usually starts",
      prefix: "From the open question",
      accent: "to a plan your team can use.",
    },
    process: steps([
      [
        "Understand the decision",
        "We talk with the people who own the business need, the operations constraint and the current systems.",
      ],
      [
        "Review the current setup",
        "We look at the applications, processes, requirements and limits that the decision has to respect.",
      ],
      [
        "Compare the options",
        "We set out the trade-offs, including keeping the current system where that is still practical.",
      ],
      [
        "Hand over the plan",
        "Your team gets a written note of options, priorities and a suggested first step. Implementation is optional.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where a written plan",
      accent: "can help.",
      lead: "These are typical decision situations. They are not a list of advisory clients.",
    },
    useCases: [
      "A new project has several possible platforms and no agreed first step.",
      "The current system still works, but nobody is sure whether it should be replaced.",
      "A cloud move is being discussed before the dependencies are listed.",
      "Two vendors have given different advice and the trade-offs are unclear.",
      "A larger investment needs a technical view before anyone commits.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What the advisory work",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A short picture of the current technology and the constraint",
      "The options considered, including keeping what already works",
      "Trade-offs, risks and the decisions that still need an owner",
      "A practical first step and later stages",
      "Notes your team can use with or without us",
    ],
    outcomes: [
      { value: "Review", label: "Your current setup" },
      { value: "Options", label: "Trade-offs explained" },
      { value: "Plan", label: "Next steps you can use" },
    ],
    related: {
      lead: "If the question is whether to change a system at all, start here. Implementation, cloud work or AI feasibility may follow as separate pages.",
      links: [
        {
          label: "Evaluating legacy system costs",
          to: "/blog/$slug",
          slug: "the-quiet-cost-of-legacy-it",
        },
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
        { label: "AI Consulting", to: "/ai/$slug", slug: "ai-consulting" },
      ],
    },
    technicalHeading: {
      eyebrow: "How the advice usually fits",
      prefix: "A plan is not",
      accent: "the later build.",
      lead: "The useful split is between deciding what to do and carrying that decision out.",
    },
    technical: [
      {
        title: "Keep, change or replace",
        description:
          "Replacement is one option. A plan should say what can stay, what needs a smaller change, and what would have to be rebuilt.",
      },
      {
        title: "Written options",
        description:
          "The handover is a note your team can read later: the options, the trade-offs and the suggested first step.",
      },
      {
        title: "Implementation is separate",
        description:
          "If you want Triodec to build or migrate after the plan, that work is scoped on its own. The advisory page does not assume it.",
      },
      {
        title: "AI feasibility is different",
        description:
          "A question about whether an AI pilot is worth running belongs with AI consulting. General advisory covers the wider technology choice.",
      },
    ],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about IT consulting",
      accent: "and advisory.",
      lead: "What teams usually want to know before asking for a written options plan.",
    },
    faqs: [
      {
        q: "Do we have to hire you to build afterwards?",
        a: "No. The plan is yours to keep. Implementation is a separate decision, and your team or another supplier can take it forward.",
      },
      {
        q: "Is this the same as AI consulting?",
        a: "No. This page covers general technology choices. AI consulting is for deciding whether an AI use case is feasible and how a pilot should be judged.",
      },
      {
        q: "Can you recommend keeping the current system?",
        a: "Yes. If the current system still does the job, the plan can say so and name the smaller changes that would help.",
      },
      {
        q: "Is there a public advisory case study?",
        a: "No. The public projects are software builds. Advisory work is described here as a method: review, options and a written plan.",
      },
    ],
    methodNote:
      "There is no public advisory case study. The useful output is a written plan: current setup, options, trade-offs and a suggested first step.",
    projects: {
      eyebrow: "Public software work",
      prefix: "Builds that followed",
      accent: "a product decision.",
      lead: "These projects show software that was built. They are not a public advisory case study. A written options plan is still the advisory deliverable, and implementation is a separate decision.",
      slugs: ["indotech", "occasion"],
    },
    cta: {
      eyebrow: "IT Consulting & Advisory",
      title: "Have a technology decision to make? Let's work through it.",
      lead: "Tell us what you are considering, what you need to achieve and where you need clarity. We'll reply by email.",
    },
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    titlePrefix: "Cyber",
    titleAccent: "Security",
    label: "Cyber Security",
    seoTitle: "Application security engineering | Triodec",
    seoDescription:
      "Application security engineering for access controls, secrets and review documentation. This is build-time work, not a managed security desk or a certification.",
    headlinePrefix: "Make your applications and systems",
    headlineAccent: "more secure.",
    short: "Access, credentials, configuration and notes a review may ask for.",
    long: "Security is not just about responding when something goes wrong. It starts with understanding who can access your systems, how sensitive information is handled and where your applications may be exposed.",
    icon: ShieldCheck,
    overviewHeading: {
      eyebrow: "Build-time controls",
      prefix: "Security needs to be part of how",
      accent: "your systems are built and managed.",
    },
    tldr: "This work covers access, credentials, configuration and the notes a review may ask for. It is application security engineering. It is not a SOC, a penetration-testing product, or a certification.",
    overview: [
      "Applications and business systems often involve employees, customers, administrators, integrations and sensitive information. If access is not managed carefully, or credentials sit in the wrong place, avoidable risks can build up over time.",
      "We review and improve security practices around the applications and infrastructure we work on, with documentation your team can understand and maintain.",
      "If a review applies, we can help with agreed technical controls and notes. Passing that review, legal advice and certification remain with the organisation and its advisers.",
    ],
    proofNote: {
      before: "A related access example is",
      label: "Dacche",
      slug: "dacche",
      after:
        ". That application keeps a request, an approval and a later SAP update on one path. AAIS is a separate example of inbox reporting. Neither project is a certification, a managed detection service or a penetration test.",
    },
    team: {
      title: "Controls your team can maintain",
      description:
        "The work looks at the application, the accounts around it and the notes needed afterwards. The aim is to leave the agreed controls in a form your own people can keep up to date.",
    },
    capabilitiesHeading: {
      eyebrow: "What the security work can cover",
      prefix: "Access, secrets",
      accent: "and review notes.",
      lead: "The scope is the application and the infrastructure around it. Monitoring operations are a different service.",
    },
    capabilities: [
      {
        title: "Access management",
        description:
          "Review who can open an application or system, and bring permissions closer to each person's responsibilities.",
      },
      {
        title: "Authentication and account protection",
        description:
          "Use appropriate sign-in controls, including multi-factor authentication where the system supports it.",
      },
      {
        title: "Secrets and credential management",
        description:
          "Keep API keys, passwords and other credentials out of application code and store them in an agreed place.",
      },
      {
        title: "Application and infrastructure settings",
        description:
          "Review relevant application settings, infrastructure configuration and network access rules in the agreed scope.",
      },
      {
        title: "Security documentation",
        description:
          "Record the system, the relevant controls and the areas that still need attention.",
      },
      {
        title: "Improvement planning",
        description:
          "List the gaps and organise the recommended changes by priority, without treating the list as a certificate.",
      },
    ],
    processHeading: {
      eyebrow: "How a review usually starts",
      prefix: "From the current access path",
      accent: "to documented controls.",
    },
    process: steps([
      [
        "Review the agreed scope",
        "We look at the application, infrastructure, access and current security practices named for the work.",
      ],
      [
        "Identify the gaps",
        "We note the issues that matter for that scope, and separate them from work that belongs elsewhere.",
      ],
      [
        "Make agreed changes",
        "We improve the access, credential or configuration controls that were agreed.",
      ],
      [
        "Hand over the notes",
        "Your team gets documentation of the decisions, the changes and what remains their responsibility.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where application security",
      accent: "can help.",
      lead: "These are typical control situations. They are not a list of security clients or certifications.",
    },
    useCases: [
      "A new application needs access rules before it holds customer information.",
      "Staff can open records their role does not need.",
      "API keys or passwords sit in code or a shared document.",
      "A review asks for diagrams or notes the team cannot currently produce.",
      "Configuration differs between environments and nobody has a current record.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a security engagement",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A review of the agreed application or infrastructure scope",
      "Identified gaps and recommended actions",
      "Changes to agreed access and configuration controls",
      "Documentation of the security decisions and changes",
      "Notes for the development or operations team",
    ],
    outcomes: [
      { value: "Access", label: "Who can sign in" },
      { value: "Secrets", label: "Kept out of the code" },
      { value: "Notes", label: "For your team or a review" },
    ],
    related: {
      lead: "Application security often sits beside a portal build, a cloud change, or a checklist the team can use on its own scope.",
      links: [
        {
          label: "Application security checklist",
          to: "/blog/$slug",
          slug: "application-cloud-security-checklist",
        },
        { label: "Dacche", to: "/case-studies/$slug", slug: "dacche" },
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
      ],
    },
    technicalHeading: {
      eyebrow: "How the controls usually fit",
      prefix: "Build-time work,",
      accent: "not a security desk.",
      lead: "The setup depends on the application, the accounts around it and the review that may apply.",
    },
    technical: [
      {
        title: "Who can see a record",
        description:
          "A useful control starts with the role. Staff should open the records their work requires, and a customer should see their own information only.",
      },
      {
        title: "Secrets and configuration",
        description:
          "Credentials belong in an agreed store, not in source code. Configuration should be recorded so the next change is not a guess.",
      },
      {
        title: "Review documentation",
        description:
          "If a review applies, diagrams and notes can be prepared for the agreed scope. Designing those controls is not the same as certifying compliance.",
      },
      {
        title: "What this page does not cover",
        description:
          "This is not a managed detection desk, a 24-hour SOC, or a penetration-testing product. Those are different services and are not claimed here.",
      },
    ],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about application",
      accent: "security engineering.",
      lead: "What teams usually want to know before changing access, secrets or review notes.",
    },
    faqs: [
      {
        q: "Is this a managed security desk?",
        a: "No. This page covers build-time controls, access, secrets and documentation. It does not describe a round-the-clock security operations centre.",
      },
      {
        q: "Can you certify us?",
        a: "No. We can help with agreed technical controls and notes. Certification, legal advice and passing a review remain with your organisation and its advisers.",
      },
      {
        q: "Do you offer penetration testing?",
        a: "This page does not offer penetration testing as a product. If a test is required, that is a separate conversation and may need a specialist.",
      },
      {
        q: "Are Dacche and AAIS security certifications?",
        a: "No. Dacche shows an access-approval path. AAIS shows inbox reporting. Neither project establishes a certification or a managed detection service.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Access approvals",
      accent: "and inbox reports.",
      lead: "Dacche and AAIS are in production. They show an approval path and a way to report suspicious email. They are not certifications or a managed security desk.",
      slugs: ["dacche", "aais"],
    },
    cta: {
      eyebrow: "Cyber Security",
      title: "Let's discuss the security of your applications and systems.",
      lead: "Tell us what you are building, what you want reviewed or which security concerns you need help addressing. We'll reply by email.",
    },
  },
  {
    slug: "web-development",
    title: "Web Development",
    titlePrefix: "Web",
    titleAccent: "Development",
    label: "Web Development",
    seoTitle: "Web application development | Triodec",
    seoDescription:
      "Web application development for business websites, customer portals and maintainable web apps. We start from what visitors and staff need to do.",
    headlinePrefix: "Build websites and web applications",
    headlineAccent: "that work for your business.",
    short: "Websites, portals and web applications that stay maintainable.",
    long: "Whether you need a new business website, a customer portal or a more complex web application, we build around what your users need to do and what your business needs to achieve.",
    icon: Code2,
    overviewHeading: {
      eyebrow: "Site, portal or application",
      prefix: "A good website needs to work",
      accent: "beyond launch day.",
    },
    tldr: "A business website, a customer portal and a transactional web application are different jobs. The first decision is which of those you need, and who will update it after launch.",
    overview: [
      "A website should do more than look finished. It needs to load well, work across devices, make information easy to find and give the team a manageable way to update it.",
      "A portal or web application is a different job. Users may need accounts, dashboards, bookings, payments or information from another system. Those features change the scope, the testing and the handover.",
      "We commonly build the interface in React and TypeScript. Backend work can use Node.js, Python or Ruby on Rails when that fits the product, including Django and Rails applications in public work. The rest of the stack is chosen around the project. The useful result is something visitors can use and the team can maintain.",
    ],
    proofNote: {
      before: "Two related examples are",
      label: "Indotech",
      slug: "indotech",
      after:
        " and Occasion. Indotech is a public website that explains inspection services. Occasion is booking software for classes, workshops and events. A brochure site and a booking portal are different kinds of web work.",
    },
    team: {
      title: "Pages, features and the work after launch",
      description:
        "The conversation covers what visitors need and what the team will need after launch: content updates, accounts, and any connection to an existing system.",
    },
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "Websites, portals",
      accent: "and web applications.",
      lead: "The mix depends on whether the first need is a public site, a signed-in portal, or a process that currently lives in email and spreadsheets.",
    },
    capabilities: [
      {
        title: "Business websites",
        description:
          "A clear public site that explains the organisation, the services and how to enquire.",
      },
      {
        title: "Custom web applications",
        description:
          "Screens and records built around a specific process, with roles for the people who use them.",
      },
      {
        title: "Customer and partner portals",
        description:
          "A signed-in place for customers, partners or members to see their own information and complete a task.",
      },
      {
        title: "E-commerce and online platforms",
        description:
          "A store or catalogue connected to the systems that already hold products, orders or stock, where that is in scope.",
      },
      {
        title: "Interface and content structure",
        description:
          "Navigation, page structure and forms that people can follow without a guided tour.",
      },
      {
        title: "Performance and maintainability",
        description:
          "Loading, responsive layout, accessibility and a way for the team to update the site after launch.",
      },
    ],
    processHeading: {
      eyebrow: "How a web project usually starts",
      prefix: "From the first user action",
      accent: "to a maintainable release.",
    },
    process: steps([
      [
        "Name the first action",
        "We agree who will use the site or application and the first thing they need to do.",
      ],
      [
        "Choose site, portal or application",
        "We set the structure, the signed-in areas and the systems that must stay connected.",
      ],
      [
        "Build and test",
        "We build the agreed pages and flows, then check them on the devices and scenarios in scope.",
      ],
      [
        "Launch and hand over",
        "The team gets the working site or application, access details and notes for later changes.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where web work",
      accent: "can help.",
      lead: "These are typical web situations. They are not a list of websites we already run.",
    },
    useCases: [
      "The current site does not explain the service clearly enough for a buyer to enquire.",
      "Customers email for information they should be able to see after signing in.",
      "A booking, order or application still arrives in a spreadsheet.",
      "The team cannot update pages without asking a developer for every change.",
      "A web product needs accounts, roles or a connection to an existing system.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first web version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A website, portal or web application based on the agreed scope",
      "The page structure and the first user flows",
      "Testing on the agreed devices and scenarios",
      "Access details and notes for content or code handover",
      "A note of later work, such as payments or extra roles",
    ],
    outcomes: [
      { value: "Sites", label: "Business websites" },
      { value: "Apps", label: "Portals and web applications" },
      { value: "Care", label: "Usable and maintainable" },
    ],
    related: {
      lead: "Web work often needs a mobile decision, a cloud home, or a clearer brief before the first screen is designed.",
      links: [
        { label: "Occasion", to: "/case-studies/$slug", slug: "occasion" },
        { label: "Mobile Development", to: "/solutions/$slug", slug: "mobile-development" },
        {
          label: "Diagnosing application bottlenecks",
          to: "/blog/$slug",
          slug: "application-performance-optimization",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "How the web work usually fits",
      prefix: "Public pages,",
      accent: "signed-in work and handover.",
      lead: "The setup depends on whether the first release is a site, a portal or a fuller application.",
    },
    technical: [
      {
        title: "Editable site or transactional portal",
        description:
          "A public site needs clear pages and a way to enquire. A portal needs accounts, roles and records. Mixing those jobs without saying so makes the scope unclear.",
      },
      {
        title: "Who updates the content",
        description:
          "If the team needs to change pages after launch, that editing path is part of the build, not an afterthought.",
      },
      {
        title: "Existing systems",
        description:
          "A site or portal may need to read products, bookings or customer records from a system already in use. We look at that connection after the first user action is clear.",
      },
      {
        title: "A phone browser is not a native app",
        description:
          "A responsive website can work on a phone. A native iOS or Android app is a separate decision and belongs on the mobile page.",
      },
    ],
    stackLabel: "Tools we commonly use",
    stack: ["React", "TypeScript", "Node.js", "Python", "Django", "Ruby on Rails"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about web",
      accent: "application development.",
      lead: "What teams usually want to know before commissioning a site, portal or web application.",
    },
    faqs: [
      {
        q: "Is a website the same as a web application?",
        a: "No. A website mainly explains and collects enquiries. A web application or portal lets people sign in and complete a task. The first scope should say which one you need.",
      },
      {
        q: "Can you work on a site we already have?",
        a: "Often, yes. We look at the current pages, the content process and any technical limits before recommending a redesign or a smaller change.",
      },
      {
        q: "Do you only build in React?",
        a: "React and TypeScript are common choices for the interface. Backend work can use Node.js, Python or Ruby on Rails when that fits. Public examples include Rails platforms and a Django application. The rest of the stack is chosen around the project, including a system you already run.",
      },
      {
        q: "Is Occasion a marketing website?",
        a: "No. Occasion is booking software. Indotech and Cosmo Chemistry are public websites. Those examples show different kinds of web work.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "A public site",
      accent: "and a booking portal.",
      lead: "Indotech is a public inspection-services website. Occasion is booking software for classes and events. They show two different web jobs.",
      slugs: ["indotech", "occasion"],
    },
    cta: {
      eyebrow: "Web Development",
      title: "Have a website or web application in mind? Let's talk.",
      lead: "Tell us what you want to build, who will use it and what you want it to help them do. We'll reply by email.",
    },
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    titlePrefix: "Mobile",
    titleAccent: "Development",
    label: "Mobile Development",
    seoTitle: "Mobile app development | Triodec",
    seoDescription:
      "Mobile app development for iOS and Android, including native or shared code, offline use and store submission. Store approval stays with Apple and Google.",
    headlinePrefix: "Turn your product idea into an app",
    headlineAccent: "people can use every day.",
    short: "iOS and Android apps, from the first idea through release.",
    long: "From customer-facing apps to tools for employees working in the field, we build mobile applications for iOS and Android. We focus on making the app useful, reliable and easy to use on the devices people already carry.",
    icon: Smartphone,
    overviewHeading: {
      eyebrow: "The platform decision",
      prefix: "A useful mobile app starts with",
      accent: "the people who will use it.",
    },
    tldr: "The first mobile decision is whether a phone-friendly website is enough, or whether the product needs an iOS or Android app. Native and shared code, offline use and store submission come after that.",
    overview: [
      "People expect a mobile app to feel familiar, respond quickly and work on the devices they already carry. The app also needs to connect with the services and records behind it.",
      "Before development begins, it helps to know who will use the app, which platforms matter, and whether the work must continue with a weak signal or no signal. That choice decides native, shared code, or a web view.",
      "We build native apps and React Native apps, depending on what the product needs. Store submission is part of the release work. Approval itself sits with Apple and Google.",
    ],
    team: {
      title: "Screens, platforms and the systems behind the app",
      description:
        "The conversation covers the first user action, the platforms in scope, and the backend the app must reach. A website that works on a phone is not treated as native delivery.",
    },
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "iOS, Android",
      accent: "and the release path.",
      lead: "The mix depends on the users, the devices and whether the app must work offline.",
    },
    capabilities: [
      {
        title: "Customer-facing applications",
        description:
          "Apps that help customers sign in, book, check a status or complete another agreed task.",
      },
      {
        title: "Business and employee apps",
        description:
          "A mobile tool for people who need records, tasks or updates away from a desk.",
      },
      {
        title: "iOS and Android development",
        description: "Native work for Apple or Google platforms when the product needs that path.",
      },
      {
        title: "Shared-code development",
        description:
          "React Native, where a shared codebase fits both platforms and the product constraints.",
      },
      {
        title: "API and backend connections",
        description: "The app connected to the services, accounts and records it depends on.",
      },
      {
        title: "Testing and store submission",
        description:
          "Device checks and a submission pack. Store approval remains with Apple and Google.",
      },
    ],
    processHeading: {
      eyebrow: "How a mobile project usually starts",
      prefix: "From the first field constraint",
      accent: "to a store submission.",
    },
    process: steps([
      [
        "Name the user and the constraint",
        "We agree who will use the app, the first action, the platforms and any offline need.",
      ],
      [
        "Choose the approach",
        "We decide between a phone-friendly web view, native apps, or a shared codebase.",
      ],
      [
        "Build and test on devices",
        "We build the agreed screens and connections, then test on the devices in scope.",
      ],
      [
        "Submit and hand over",
        "We prepare the store submission and the handover notes. Approval stays with the stores.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where a mobile app",
      accent: "can help.",
      lead: "These are typical mobile situations. They are not a list of apps we already publish.",
    },
    useCases: [
      "Staff in the field need a record that a desktop site makes awkward to use.",
      "The work must continue when the signal is weak or missing.",
      "Customers expect an installed app rather than a browser tab.",
      "An existing web product needs a native companion for a specific task.",
      "A current app needs a platform update, a new flow or a store resubmission.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first mobile version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "An iOS and/or Android application based on the agreed scope",
      "The chosen native or shared-code approach",
      "Connections to the required backend services",
      "Testing on the agreed devices and platforms",
      "Store submission support and handover notes",
    ],
    outcomes: [
      { value: "iOS", label: "Apple devices" },
      { value: "Android", label: "Android devices" },
      { value: "Release", label: "Testing and store submission" },
    ],
    related: {
      lead: "A mobile decision often starts by checking whether a web application is already enough, then looking at the backend and release path.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
        {
          label: "IT Consulting & Advisory",
          to: "/solutions/$slug",
          slug: "it-consulting-advisory",
        },
      ],
    },
    technicalHeading: {
      eyebrow: "How the mobile work usually fits",
      prefix: "Native, shared code",
      accent: "or a phone-friendly web view.",
      lead: "The setup depends on the devices, the offline need and the systems the app must reach.",
    },
    technical: [
      {
        title: "Web on a phone or a native app",
        description:
          "A responsive website can be enough for many tasks. A native or shared-code app is useful when the product needs device features, offline work or a store listing.",
      },
      {
        title: "Offline use",
        description:
          "If someone must keep working without a signal, the app needs a local record and a later sync. That constraint should be known before the screens are designed.",
      },
      {
        title: "Accounts and the backend",
        description:
          "The app is only as useful as the records behind it. Sign-in, permissions and the API are part of the first scope when the task depends on them.",
      },
      {
        title: "Store approval",
        description:
          "We can prepare the build and the submission. Apple and Google decide whether the app is approved, and their review times are outside our control.",
      },
    ],
    stackLabel: "Approaches we can use",
    stack: ["iOS", "Android", "React Native"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about mobile",
      accent: "app development.",
      lead: "What teams usually want to know before choosing a platform or a store release.",
    },
    faqs: [
      {
        q: "Do we need a native app, or will a website on a phone do?",
        a: "A phone-friendly website is enough for many tasks. A native or shared-code app is a separate decision, based on offline use, device features and whether a store listing is required.",
      },
      {
        q: "Do you use Flutter?",
        a: "This page names native iOS, native Android and React Native. Flutter is not listed here as delivered experience.",
      },
      {
        q: "Can you guarantee App Store or Google Play approval?",
        a: "No. We can prepare the submission. Approval and review timing stay with Apple and Google.",
      },
      {
        q: "Is there a public native mobile case study?",
        a: "No. Some public projects are web portals that also work on a phone. That is not evidence of native mobile delivery. A mobile project would be scoped on its own.",
      },
    ],
    methodNote:
      "There is no public native mobile case study. A portal used on a phone is web work. Mobile delivery is scoped from the platforms, the offline need and the store path.",
    projects: {
      eyebrow: "Related web work",
      prefix: "Portals that also work",
      accent: "on a phone.",
      lead: "Occasion and Indotech are web projects. A portal that works in a phone browser is not evidence of native mobile delivery.",
      slugs: ["occasion", "indotech"],
    },
    cta: {
      eyebrow: "Mobile Development",
      title: "Let's talk about the app you want to build.",
      lead: "Tell us what the app needs to do, who will use it and which platforms you have in mind. We'll reply by email.",
    },
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    titlePrefix: "Cloud",
    titleAccent: "Services",
    label: "Cloud Services",
    seoTitle: "Cloud services and migration | Triodec",
    seoDescription:
      "Cloud services and migration for AWS and Azure: plan the move, the rollback and who owns ongoing cost. We start from the applications that already run.",
    headlinePrefix: "Make your cloud infrastructure",
    headlineAccent: "work better for your business.",
    short: "Cloud planning, migration and ongoing cost on AWS and Azure.",
    long: "Whether you are planning your first move to the cloud or improving an existing setup, we help you choose the right approach, manage infrastructure and make better use of your cloud resources.",
    icon: CloudCog,
    overviewHeading: {
      eyebrow: "Move, improve or leave in place",
      prefix: "Cloud infrastructure needs attention",
      accent: "as your business grows.",
    },
    tldr: "Cloud work starts with the applications and dependencies already in place. A migration plan, a rollback, and who owns the bill afterwards are separate decisions from a general tidy-up of an existing account.",
    overview: [
      "Cloud services make it easier to run applications, but an environment can become difficult to manage as more accounts, resources and owners are added.",
      "Costs may become harder to explain, environments may drift, and a move can fail if the dependencies were never listed. The first decision is whether to migrate, improve the current setup, or leave a workload where it is.",
      "Cloud work we can name includes Amazon Web Services and Microsoft Azure. Ongoing cost stays with a named owner after the change, not with a one-off migration task.",
    ],
    team: {
      title: "The environment, the applications and the bill",
      description:
        "The plan is written so the team can see what is changing, how to switch back if a check fails, and who looks at cost after the work.",
    },
    capabilitiesHeading: {
      eyebrow: "What the cloud work can cover",
      prefix: "Migration, operations",
      accent: "and cost ownership.",
      lead: "The mix depends on whether the first need is a move, a clearer existing account, or a bill nobody currently owns.",
    },
    capabilities: [
      {
        title: "Cloud strategy and planning",
        description:
          "Decide which workloads should move, which can stay, and what the migration would involve.",
      },
      {
        title: "Cloud migration",
        description:
          "Move agreed applications, data and infrastructure in stages, with checks and a rollback path.",
      },
      {
        title: "AWS and Azure work",
        description:
          "Plan and change environments on Amazon Web Services or Microsoft Azure, based on the systems already in use.",
      },
      {
        title: "Infrastructure management",
        description:
          "Organise resources, environments and configuration so the next change is easier to follow.",
      },
      {
        title: "Cloud cost review",
        description:
          "Make usage and cost easier to see, and name who will own the bill after the review.",
      },
      {
        title: "Repeatable configuration",
        description:
          "Use infrastructure as code or another repeatable method where that reduces one-off changes.",
      },
    ],
    processHeading: {
      eyebrow: "How cloud work usually starts",
      prefix: "From the current dependencies",
      accent: "to a planned change.",
    },
    process: steps([
      [
        "List the dependencies",
        "We record the applications, data, accounts and owners that a move or change would affect.",
      ],
      [
        "Plan the change and the rollback",
        "We agree the target, the stages, the checks and how to return to the previous setup if needed.",
      ],
      [
        "Move or improve",
        "We carry out the agreed migration or infrastructure changes, then run the planned checks.",
      ],
      [
        "Hand over cost and operations",
        "The team gets notes on the new setup, the remaining risks and who owns ongoing cost.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where cloud work",
      accent: "can help.",
      lead: "These are typical infrastructure situations. They are not a list of migrations we already publish.",
    },
    useCases: [
      "A first cloud move is being discussed before the dependencies are listed.",
      "An existing AWS or Azure account has grown without a clear owner.",
      "The monthly bill is rising and nobody can explain which workload causes it.",
      "Environments differ, so a release behaves differently in each place.",
      "A cutover needs a planned window and a way to switch back.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a cloud engagement",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "An assessment of the agreed environment and dependencies",
      "A migration or improvement plan, including rollback",
      "Infrastructure changes based on the agreed scope",
      "A clearer view of the relevant resources and costs",
      "Notes for ongoing management and cost ownership",
    ],
    outcomes: [
      { value: "Plan", label: "Move or improve" },
      { value: "AWS", label: "And Microsoft Azure" },
      { value: "Costs", label: "Easier to understand" },
    ],
    related: {
      lead: "Cloud work often needs a migration plan, a cutover checklist, a cost review, or ongoing support after the change.",
      links: [
        {
          label: "Cloud migration planning",
          to: "/blog/$slug",
          slug: "cloud-migration-without-the-drama",
        },
        {
          label: "Server migration checklist",
          to: "/blog/$slug",
          slug: "server-migration-checklist-minimal-downtime",
        },
        {
          label: "Cloud cost review",
          to: "/blog/$slug",
          slug: "cloud-cost-optimization-guide",
        },
        { label: "Managed Services", to: "/solutions/$slug", slug: "managed-services" },
      ],
    },
    technicalHeading: {
      eyebrow: "How the cloud work usually fits",
      prefix: "Dependencies, rollback",
      accent: "and who owns the bill.",
      lead: "The setup depends on the applications already running and the accounts that hold them.",
    },
    technical: [
      {
        title: "Dependencies first",
        description:
          "A move fails when a hidden dependency is missed: a database, a scheduled job, a DNS record or a vendor connection. Those items belong on the plan before the cutover.",
      },
      {
        title: "Rollback",
        description:
          "A rollback plan describes how to return to the previous version if the checks fail. It is part of the migration, not a note added afterwards.",
      },
      {
        title: "Cost ownership",
        description:
          "A cost review can show unused resources. Someone still needs to own the bill after the review, including the cost of anything left running.",
      },
      {
        title: "Named platforms",
        description:
          "This page names AWS and Azure. Other clouds are not listed here as delivered work. The choice still depends on the systems already in use.",
      },
    ],
    stackLabel: "Cloud platforms we can name",
    stack: ["Amazon Web Services", "Microsoft Azure"],
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about cloud services",
      accent: "and migration.",
      lead: "What teams usually want to know before moving or changing a cloud environment.",
    },
    faqs: [
      {
        q: "Do we have to move everything at once?",
        a: "No. A migration can be staged. Some workloads can stay where they are if moving them adds risk without a clear benefit.",
      },
      {
        q: "Which cloud platforms do you name?",
        a: "AWS and Azure. Other platforms are not listed on this page as delivered work.",
      },
      {
        q: "Who owns cloud cost after the work?",
        a: "That should be named in the handover. A review can make cost easier to see. Ongoing ownership stays with the organisation unless a support agreement says otherwise.",
      },
      {
        q: "Is there a public cloud-migration case study?",
        a: "No. The public projects are software builds. Cloud work is described here as a method: dependencies, stages, rollback and cost ownership.",
      },
    ],
    methodNote:
      "There is no public cloud-migration case study. The useful evidence is the method: dependencies, staged change, rollback and a named owner for ongoing cost.",
    projects: {
      eyebrow: "Related software work",
      prefix: "Software that uses",
      accent: "an existing directory.",
      lead: "Dacche reads a person from Azure AD. It is not a public cloud-migration case study. Cloud work is still planned from dependencies, rollback and who owns the bill.",
      slugs: ["dacche"],
    },
    cta: {
      eyebrow: "Cloud Services",
      title: "Planning a cloud move or improving your current setup?",
      lead: "Tell us where your applications run today, what you want to improve and what challenges you are facing. We'll reply by email.",
    },
  },
];
