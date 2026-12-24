import type { LucideIcon } from "lucide-react";
import {
  Workflow,
  Users,
  ShieldCheck,
  Code2,
  Smartphone,
  CloudCog,
} from "lucide-react";

export type Solution = {
  slug: string;
  title: string;
  titlePrefix: string;
  titleAccent: string;
  label: string;
  headlinePrefix: string;
  headlineAccent: string;
  short: string;
  long: string;
  icon: LucideIcon;
  overviewEyebrow: string;
  overviewTitlePrefix: string;
  overviewTitleAccent: string;
  overview: string[];
  teamTitle: string;
  teamBody: string;
  benefitsEyebrow: string;
  benefitsTitlePrefix: string;
  benefitsTitleAccent: string;
  benefits: { title: string; description: string }[];
  processEyebrow: string;
  processTitlePrefix: string;
  processTitleAccent: string;
  process: { step: string; title: string; description: string }[];
  useCasesEyebrow: string;
  useCasesTitlePrefix: string;
  useCasesTitleAccent: string;
  useCases: string[];
  deliverablesEyebrow: string;
  deliverablesTitlePrefix: string;
  deliverablesTitleAccent: string;
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
};

export const solutions: Solution[] = [
  {
    slug: "managed-services",
    title: "Managed Services",
    titlePrefix: "Managed",
    titleAccent: "Services",
    label: "Managed Services",
    headlinePrefix: "Keep your technology running smoothly,",
    headlineAccent: "without managing everything yourself.",
    short:
      "Get help with everyday IT operations, system monitoring, maintenance and support, so your team can focus on its work.",
    long:
      "Keeping IT systems running takes time. From user support and routine maintenance to monitoring networks and cloud services, we help manage the day-to-day work so your team can focus on the business.",
    icon: Workflow,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "When IT support starts",
    overviewTitleAccent: "taking up too much time.",
    overview: [
      "Small internal IT teams often have to handle everything at once: user requests, system updates, network issues, cloud accounts and vendor follow-ups. Important improvements can get pushed aside while the team deals with everyday problems.",
      "Our managed services help take some of that responsibility off your team's hands. We work with you to understand your setup, agree on what needs attention and provide ongoing support for the systems you rely on.",
      "This can suit a business that already has an IT person, a growing company that needs more consistent support, or a team that wants help across more than one office.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You work with people who learn your setup and stay involved as the support continues. We agree what is included, how requests are handled, and who to contact when something needs attention.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Practical support for your",
    benefitsTitleAccent: "everyday IT needs.",
    benefits: [
      {
        title: "Monitoring and maintenance",
        description:
          "Keep an eye on endpoints, networks and cloud environments, and address issues that could affect your team.",
      },
      {
        title: "Helpdesk and user support",
        description:
          "Give employees a clear way to report IT issues and get help when they need it.",
      },
      {
        title: "Updates and patch management",
        description:
          "Keep systems and devices maintained with regular updates and a clear record of outstanding issues.",
      },
      {
        title: "Vendor coordination",
        description:
          "Get help coordinating with technology providers when an issue involves services or systems outside your direct control.",
      },
      {
        title: "Ongoing reviews",
        description:
          "Review how your IT environment is performing, identify areas that need attention and agree on improvements.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "A straightforward approach",
    processTitleAccent: "to ongoing support.",
    process: [
      {
        step: "01",
        title: "Understand your setup",
        description:
          "We learn about your systems, users, current support arrangements and priorities.",
      },
      {
        step: "02",
        title: "Plan the transition",
        description:
          "We agree on responsibilities, access, documentation and how support will work.",
      },
      {
        step: "03",
        title: "Manage and support",
        description:
          "We handle the agreed monitoring, maintenance and support activities.",
      },
      {
        step: "04",
        title: "Review and improve",
        description:
          "We look at recurring issues, service performance and what could work better.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "Your internal IT team spends too much time handling support requests.",
      "Your business needs support across multiple offices or locations.",
      "You need help maintaining devices, networks or cloud services.",
      "Your existing IT support provider is not meeting expectations.",
      "Your business is growing and needs more consistent IT support.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "Support for the systems included in the agreed service.",
      "Monitoring and maintenance activities.",
      "A clear process for handling support requests.",
      "Documentation and handover notes.",
      "Regular reviews based on the agreed service arrangement.",
    ],
    outcomes: [
      { value: "Support", label: "Day-to-day IT help" },
      { value: "Care", label: "Monitoring and maintenance" },
      { value: "Notes", label: "Documentation and handover" },
    ],
    ctaEyebrow: "Managed Services",
    ctaTitle: "Let's talk about the IT support your business needs.",
    ctaLead:
      "Tell us about your current setup, the issues your team faces and the kind of support you're looking for. We'll help you work out the next step.",
  },
  {
    slug: "it-consulting-advisory",
    title: "IT Consulting & Advisory",
    titlePrefix: "IT Consulting &",
    titleAccent: "Advisory",
    label: "IT Consulting & Advisory",
    headlinePrefix: "Make better technology decisions",
    headlineAccent: "with a clear plan.",
    short:
      "Get clear technical advice, compare your options and build a practical plan for your technology needs.",
    long:
      "Choosing the right technology can be difficult when there are several options, different opinions and long-term costs to consider. We help you understand your choices and decide what makes sense for your business.",
    icon: Users,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "Good technology decisions start",
    overviewTitleAccent: "with understanding the problem.",
    overview: [
      "Should you build something new or use an existing platform? Is it time to move to the cloud? Which systems should stay, change or be replaced?",
      "These decisions can affect budgets, teams and business operations for years. We look at your current setup, understand what you are trying to achieve and help turn the options into a practical plan.",
      "You may be starting a new project, reviewing systems you already run, or looking for a technical view before a larger investment. The useful outcome is a plan your team can follow.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You speak with people who can look at both the business need and the technical detail. If you want help with the later build, the same conversation can continue. If your team wants to take the plan forward, we hand over the notes.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Clear advice for",
    benefitsTitleAccent: "the decisions ahead.",
    benefits: [
      {
        title: "Technology assessment",
        description:
          "Review your current applications, infrastructure and processes to understand what is working and where improvements may be needed.",
      },
      {
        title: "Technology selection",
        description:
          "Compare platforms, products and vendors based on your requirements, budget and future plans.",
      },
      {
        title: "Architecture and planning",
        description:
          "Plan how systems should fit together and identify the technical work needed to reach your goals.",
      },
      {
        title: "Cloud and infrastructure advisory",
        description:
          "Understand the options for hosting, migration, infrastructure and ongoing management.",
      },
      {
        title: "Project planning",
        description:
          "Break larger technology initiatives into manageable stages, with clear priorities and responsibilities.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "From questions to a plan",
    processTitleAccent: "your team can use.",
    process: [
      {
        step: "01",
        title: "Understand your goals",
        description:
          "Talk with the people responsible for the business, operations and technology.",
      },
      {
        step: "02",
        title: "Review the current setup",
        description:
          "Look at your systems, processes, requirements and constraints.",
      },
      {
        step: "03",
        title: "Compare the options",
        description:
          "Explain the trade-offs, costs, risks and practical considerations.",
      },
      {
        step: "04",
        title: "Set out the next steps",
        description:
          "Provide a plan your team can follow, with the option of involving us in implementation.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "You are planning a new technology project.",
      "You need to choose between different software platforms or vendors.",
      "You want to understand whether your current systems need replacing.",
      "You are planning a cloud migration or infrastructure change.",
      "You need an independent technical perspective before committing to a major investment.",
      "Your business needs help defining a technology roadmap.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "A clearer picture of your current technology.",
      "Recommendations based on your requirements.",
      "An explanation of the options and trade-offs.",
      "A practical implementation plan.",
      "Documentation your team can refer to.",
    ],
    outcomes: [
      { value: "Review", label: "Your current setup" },
      { value: "Options", label: "Trade-offs explained" },
      { value: "Plan", label: "Next steps you can use" },
    ],
    ctaEyebrow: "IT Consulting & Advisory",
    ctaTitle: "Have a technology decision to make? Let's work through it.",
    ctaLead:
      "Tell us what you're considering, what you need to achieve and where you need clarity. We'll help you understand the options.",
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    titlePrefix: "Cyber",
    titleAccent: "Security",
    label: "Cyber Security",
    headlinePrefix: "Make your applications and systems",
    headlineAccent: "more secure.",
    short:
      "Improve how your applications and systems handle access, sensitive information and security risks.",
    long:
      "Security is not just about responding when something goes wrong. It starts with understanding who can access your systems, how sensitive information is handled and where your applications may be exposed.",
    icon: ShieldCheck,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "Security needs to be part of how",
    overviewTitleAccent: "your systems are built and managed.",
    overview: [
      "Applications and business systems often involve employees, customers, administrators, integrations and sensitive information. If access is not managed carefully or important credentials are stored in the wrong places, avoidable risks can build up over time.",
      "We help review and improve security practices around the applications and infrastructure we work on, with clear documentation your team can understand and maintain.",
      "This work is about access, credentials, configuration and the notes a review may ask for. It does not describe a round-the-clock security desk.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You work with people who can look at the application, the accounts around it and the notes your team will need afterwards. The aim is to leave the controls in a form your own people can maintain.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Build stronger security",
    benefitsTitleAccent: "into your technology.",
    benefits: [
      {
        title: "Access management",
        description:
          "Review who can access your applications and systems, and make sure permissions match each person's responsibilities.",
      },
      {
        title: "Authentication and account protection",
        description:
          "Use appropriate authentication controls, including multi-factor authentication where supported.",
      },
      {
        title: "Secrets and credential management",
        description:
          "Keep API keys, passwords and other sensitive credentials out of application code and manage them appropriately.",
      },
      {
        title: "Application and infrastructure security",
        description:
          "Review relevant application settings, infrastructure configurations and network access rules.",
      },
      {
        title: "Security documentation",
        description:
          "Document the system, relevant controls and areas that may need further attention.",
      },
      {
        title: "Security improvement planning",
        description:
          "Identify security gaps and organise the recommended improvements by priority.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "Understand the risks, make improvements",
    processTitleAccent: "and document the work.",
    process: [
      {
        step: "01",
        title: "Review",
        description:
          "Understand the application, infrastructure, access and current security practices.",
      },
      {
        step: "02",
        title: "Identify",
        description:
          "Highlight potential gaps and areas that need attention.",
      },
      {
        step: "03",
        title: "Improve",
        description:
          "Make agreed changes to access, credentials and relevant configurations.",
      },
      {
        step: "04",
        title: "Document",
        description:
          "Provide notes and guidance that help your team maintain the improvements.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "You are developing a new application and want security considered from the beginning.",
      "You need to review access to an existing application.",
      "Your system handles customer or business information.",
      "You need to improve how credentials and secrets are stored.",
      "You need clearer technical documentation for an internal or external review.",
      "You want to understand and address security gaps in your current setup.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "A review of the agreed application or infrastructure scope.",
      "Identified security gaps and recommended actions.",
      "Improvements to agreed access and configuration controls.",
      "Documentation of relevant security decisions and changes.",
      "Practical notes for your development or operations team.",
    ],
    outcomes: [
      { value: "Access", label: "Who can sign in" },
      { value: "Secrets", label: "Kept out of the code" },
      { value: "Notes", label: "For your team or a review" },
    ],
    ctaEyebrow: "Cyber Security",
    ctaTitle: "Let's discuss the security of your applications and systems.",
    ctaLead:
      "Tell us what you are building, what you want reviewed or which security concerns you need help addressing.",
  },
  {
    slug: "web-development",
    title: "Web Development",
    titlePrefix: "Web",
    titleAccent: "Development",
    label: "Web Development",
    headlinePrefix: "Build websites and web applications",
    headlineAccent: "that work for your business.",
    short:
      "Build websites, web applications and online platforms that are easy to use and ready to grow with your business.",
    long:
      "Whether you need a new business website, a customer portal or a more complex web application, we build around what your users need to do and what your business needs to achieve.",
    icon: Code2,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "A good website needs to work",
    overviewTitleAccent: "beyond launch day.",
    overview: [
      "A website should do more than look good. It needs to load well, work across devices, make information easy to find and give your team a manageable way to update it.",
      "For web applications, the requirements can be more involved. Users may need accounts, dashboards, workflows, payments or access to information from other systems.",
      "We consider the design, technology and practical needs together so the result is useful both to the people visiting it and the people maintaining it. We commonly build in React and TypeScript, and we choose the rest of the stack around the project.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You work with people who can talk through the pages, the features and the technical choices in plain language. The same conversation covers what visitors need and what your team will need after launch.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Web solutions built around",
    benefitsTitleAccent: "your requirements.",
    benefits: [
      {
        title: "Business websites",
        description:
          "Create a clear online presence that explains your services and helps visitors find the information they need.",
      },
      {
        title: "Custom web applications",
        description:
          "Build applications around specific business processes, user roles and workflows.",
      },
      {
        title: "Customer and partner portals",
        description:
          "Give customers, partners or members a dedicated place to access relevant information and complete tasks.",
      },
      {
        title: "E-commerce and online platforms",
        description:
          "Build or improve online shopping experiences and connect them with the systems behind your business.",
      },
      {
        title: "User experience and interface design",
        description:
          "Make websites and applications easier to navigate, understand and use.",
      },
      {
        title: "Performance and accessibility",
        description:
          "Consider loading speed, responsive layouts, accessibility and maintainability throughout the development process.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "From the first idea to a working",
    processTitleAccent: "website or application.",
    process: [
      {
        step: "01",
        title: "Understand the requirements",
        description:
          "Discuss the users, goals, content and features the project needs.",
      },
      {
        step: "02",
        title: "Plan and design",
        description:
          "Work through the structure, user experience and technical approach.",
      },
      {
        step: "03",
        title: "Develop and test",
        description:
          "Build the solution and check how it works across relevant devices and scenarios.",
      },
      {
        step: "04",
        title: "Launch and support",
        description:
          "Prepare for release and discuss the ongoing support or improvements required.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "You need a new business or marketing website.",
      "You want to turn an idea into a web application.",
      "Your existing website needs a redesign or technical improvement.",
      "You need a portal for customers, employees or partners.",
      "You want to connect your website with other business systems.",
      "You need a web application built around a specific business process.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "A website or web application based on the agreed requirements.",
      "A clear design and development approach.",
      "Testing across the agreed devices and user scenarios.",
      "Relevant technical and project documentation.",
      "A discussion about maintenance and future improvements.",
    ],
    outcomes: [
      { value: "Sites", label: "Business websites" },
      { value: "Apps", label: "Portals and web applications" },
      { value: "Care", label: "Usable and maintainable" },
    ],
    ctaEyebrow: "Web Development",
    ctaTitle: "Have a website or web application in mind? Let's talk.",
    ctaLead:
      "Tell us what you want to build, who will use it and what you want it to help them do.",
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    titlePrefix: "Mobile",
    titleAccent: "Development",
    label: "Mobile Development",
    headlinePrefix: "Turn your product idea into an app",
    headlineAccent: "people can use every day.",
    short:
      "Create mobile applications for iOS and Android, from the first idea through development and release.",
    long:
      "From customer-facing apps to tools for employees working in the field, we build mobile applications for iOS and Android. We focus on making the app useful, reliable and easy to use on the devices people already carry.",
    icon: Smartphone,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "A useful mobile app starts with",
    overviewTitleAccent: "the people who will use it.",
    overview: [
      "People expect mobile apps to feel familiar, respond quickly and work reliably on their devices. At the same time, the app needs to connect with the services, data and systems behind it.",
      "Before development begins, it is important to understand what the app needs to do, who will use it and which devices and platforms matter most. That helps us choose an approach that fits the product rather than forcing every project into the same technology.",
      "We build native apps and React Native apps, depending on what the product needs. Store submission is part of the release work. Approval itself sits with Apple and Google.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You work with people who can talk through the screens, the platforms and the systems the app needs to connect to. The aim is an app your users can rely on, and a codebase your team can keep improving.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Mobile apps for customers,",
    benefitsTitleAccent: "teams and businesses.",
    benefits: [
      {
        title: "Customer-facing applications",
        description:
          "Build apps that help customers access services, manage accounts, make bookings or interact with your business.",
      },
      {
        title: "Business and employee apps",
        description:
          "Give employees a mobile way to manage tasks, access information and complete work while away from their desks.",
      },
      {
        title: "iOS and Android development",
        description:
          "Develop for Apple's and Google's mobile platforms using an approach suited to the application.",
      },
      {
        title: "Cross-platform development",
        description:
          "Where appropriate, use a shared codebase to support both platforms and make ongoing development more manageable.",
      },
      {
        title: "API and backend integration",
        description:
          "Connect the mobile app with the backend services, databases and business systems it depends on.",
      },
      {
        title: "Testing and release support",
        description:
          "Test the application on relevant devices and prepare it for submission and release through the app stores.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "From the first concept",
    processTitleAccent: "to the app stores.",
    process: [
      {
        step: "01",
        title: "Understand the idea",
        description: "Define the users, main features and platforms.",
      },
      {
        step: "02",
        title: "Plan the experience",
        description:
          "Work through the screens, navigation and technical approach.",
      },
      {
        step: "03",
        title: "Build and test",
        description:
          "Develop the application and test it on relevant devices.",
      },
      {
        step: "04",
        title: "Release and improve",
        description:
          "Prepare the app for release and plan for updates after launch.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "You have an idea for a new mobile application.",
      "Your business needs an app for customers or members.",
      "Your employees need a mobile tool for fieldwork or everyday tasks.",
      "You want to extend an existing web product with a mobile app.",
      "Your current mobile app needs improvements or additional features.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "An iOS and/or Android application based on the agreed scope.",
      "A suitable development approach for the product.",
      "Integration with the required backend services.",
      "Testing on agreed devices and platforms.",
      "Support with the agreed release process and handover.",
    ],
    outcomes: [
      { value: "iOS", label: "Apple devices" },
      { value: "Android", label: "Android devices" },
      { value: "Release", label: "Testing and store submission" },
    ],
    ctaEyebrow: "Mobile Development",
    ctaTitle: "Let's talk about the app you want to build.",
    ctaLead:
      "Tell us what the app needs to do, who will use it and which platforms you have in mind.",
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    titlePrefix: "Cloud",
    titleAccent: "Services",
    label: "Cloud Services",
    headlinePrefix: "Make your cloud infrastructure",
    headlineAccent: "work better for your business.",
    short:
      "Plan your move to the cloud, improve your existing infrastructure and keep performance and costs under control.",
    long:
      "Whether you are planning your first move to the cloud or improving an existing setup, we help you choose the right approach, manage infrastructure and make better use of your cloud resources.",
    icon: CloudCog,
    overviewEyebrow: "Understanding the challenge",
    overviewTitlePrefix: "Cloud infrastructure needs attention",
    overviewTitleAccent: "as your business grows.",
    overview: [
      "Cloud services make it easier to build and run applications, but an environment can become difficult to manage as more applications, accounts and resources are added.",
      "Costs may become harder to understand, configurations may vary between environments and teams may not have a clear picture of how everything fits together.",
      "We help review your current setup, plan improvements and make infrastructure easier to manage over time. Cloud work we can name includes Amazon Web Services and Microsoft Azure.",
    ],
    teamTitle: "The team you'll work with",
    teamBody:
      "You work with people who can look at the current environment, the applications that depend on it and the costs that come with it. The plan is written so your team can see what is changing and why.",
    benefitsEyebrow: "How we can help",
    benefitsTitlePrefix: "Cloud services that fit",
    benefitsTitleAccent: "the way you work.",
    benefits: [
      {
        title: "Cloud strategy and planning",
        description:
          "Understand which workloads should move to the cloud, which platforms suit your needs and what the migration involves.",
      },
      {
        title: "Cloud migration",
        description:
          "Plan and move applications, data and infrastructure to the selected cloud environment in manageable stages.",
      },
      {
        title: "AWS and Azure services",
        description:
          "Work with cloud platforms such as Amazon Web Services and Microsoft Azure based on the requirements of your project.",
      },
      {
        title: "Infrastructure management",
        description:
          "Organise cloud resources, configurations and environments so they are easier to maintain.",
      },
      {
        title: "Cloud cost management",
        description:
          "Review resource usage, identify opportunities to reduce unnecessary spending and make costs easier to understand.",
      },
      {
        title: "Automation and infrastructure as code",
        description:
          "Use repeatable configurations and deployment practices to make infrastructure changes more consistent.",
      },
    ],
    processEyebrow: "How we work together",
    processTitlePrefix: "Plan the move, make the changes",
    processTitleAccent: "and keep improving.",
    process: [
      {
        step: "01",
        title: "Review your environment",
        description:
          "Understand the current infrastructure, applications, dependencies and costs.",
      },
      {
        step: "02",
        title: "Plan the approach",
        description:
          "Agree on the target environment, migration stages and responsibilities.",
      },
      {
        step: "03",
        title: "Move or improve",
        description:
          "Carry out the agreed migration or infrastructure improvements.",
      },
      {
        step: "04",
        title: "Monitor and optimise",
        description:
          "Review performance, resource usage and costs as requirements change.",
      },
    ],
    useCasesEyebrow: "When this can help",
    useCasesTitlePrefix: "When this service",
    useCasesTitleAccent: "can help.",
    useCases: [
      "You are planning to move applications or infrastructure to the cloud.",
      "Your existing cloud environment has become difficult to manage.",
      "Your cloud bills are increasing and you need better visibility.",
      "You want to improve deployment and infrastructure processes.",
      "Your business needs a more consistent cloud setup across teams or applications.",
      "You need support managing AWS or Azure infrastructure.",
    ],
    deliverablesEyebrow: "What you can expect",
    deliverablesTitlePrefix: "What you can",
    deliverablesTitleAccent: "expect from us.",
    deliverables: [
      "An assessment of the agreed cloud environment.",
      "A migration or improvement plan.",
      "Infrastructure changes based on the agreed scope.",
      "Better visibility into relevant cloud resources and costs.",
      "Documentation and guidance for ongoing management.",
    ],
    outcomes: [
      { value: "Plan", label: "Move or improve" },
      { value: "AWS", label: "And Microsoft Azure" },
      { value: "Costs", label: "Easier to understand" },
    ],
    ctaEyebrow: "Cloud Services",
    ctaTitle: "Planning a cloud move or improving your current setup?",
    ctaLead:
      "Tell us where your applications run today, what you want to improve and what challenges you are facing. We can help you work through the options.",
  },
];
