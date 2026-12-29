export const homepageSeo = {
  title: "Triodec | Custom software, web and mobile apps, and AI",
  description:
    "Triodec designs and builds custom software, web and mobile apps, and practical AI. We also work on cloud, integrations, and existing business systems.",
  ogDescription:
    "Software engineering for a new product, a live system, or a process that needs to work better.",
  h1: "Custom software for the product you need and the systems you already run.",
} as const;

export const homepageFaqs = [
  {
    q: "What does Triodec do?",
    a: "Triodec designs, builds, and improves software. That includes custom applications, websites, mobile apps, AI and automation, cloud and infrastructure work, and connections between business systems.",
  },
  {
    q: "What types of software can you develop?",
    a: "Business applications, customer and staff portals, booking and billing systems, web products, mobile apps, internal tools, and AI features that sit inside a real workflow. Public examples are on the case-study pages.",
  },
  {
    q: "Can I approach Triodec with only an idea?",
    a: "Yes. A short description of the problem, the people who would use the product, and what a useful first version would do is enough to start. We can help turn that into a plan.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. Some clients need a first product. Others need a feature, a rebuild, or help with a system that is already live.",
  },
  {
    q: "Can you work with our existing software?",
    a: "Yes. We improve live products, fix and extend existing code, and connect applications that currently sit apart. A full replacement is only one option.",
  },
  {
    q: "Do you provide AI development?",
    a: "Yes. That includes AI features in an application, chatbots that answer from your own material, agents that carry out a defined task, and automation with a person on the exceptions.",
  },
  {
    q: "Can you integrate different business applications?",
    a: "Yes. Public project examples include QuickBooks, payment providers, Azure AD and SAP, and a storefront connected to an ERP. Other integrations are scoped from the systems you already use.",
  },
  {
    q: "How does a project start?",
    a: "Usually with a short call. We go through the current situation, what is in the way, and what done looks like. You then receive a short note with options and a suggested first step. A timeline is shared after the approach is clear.",
  },
  {
    q: "Can we get technical advice before committing to development?",
    a: "Yes. If the next step is unclear, we can review the requirement and recommend what to build, what to buy, or what to leave in place.",
  },
  {
    q: "Can you support the software after launch?",
    a: "Yes. After release, the system can move in-house, stay with us for further work, or use a mix of both. The arrangement is agreed for the project.",
  },
  {
    q: "How do you charge?",
    a: "It depends on the work. Support can be a flat fee. A defined project can be a fixed price, billed at milestones. A longer build can use a monthly fee with an agreed list of work. We share a phased budget once the work is understood.",
  },
  {
    q: "How can I start?",
    a: "Send a short note covering what you want to achieve, what is in the way, and any timing you already have in mind. We reply within one business day.",
  },
] as const;

export const homepageServices = [
  {
    id: "custom-software",
    title: "Custom software and web applications",
    desc: "We design and build business applications, customer portals, internal tools, and web products. The useful question is what the software has to do in daily work, such as take a booking, track a job, manage an order, or give a team one place to see the record.",
    fit: "This is a fit if you need a system shaped around your process, or a web application that a generic tool cannot cover.",
    hrefLabel: "Web development",
    to: "/solutions/$slug" as const,
    slug: "web-development",
    span: "lg:col-span-7",
    visual: "fullstack" as const,
  },
  {
    id: "mobile",
    title: "Mobile applications",
    desc: "We build iOS and Android apps for customers, staff, and field teams. An app is useful when the work happens away from a desk, or when people need the same service on a phone.",
    fit: "This is a fit for a new mobile product, or for a company that already has a web system and needs a mobile version of part of that work.",
    hrefLabel: "Mobile development",
    to: "/solutions/$slug" as const,
    slug: "mobile-development",
    span: "lg:col-span-5",
  },
  {
    id: "ai",
    title: "AI, agents, and automation",
    desc: "We add AI where it can take on a defined piece of work. That can mean answering from your own documents, drafting a reply, following up on an invoice, or moving a task through tools your team already uses. A person stays on the steps that need judgement.",
    fit: "This is a fit if repetitive work is taking time, or if you want AI inside a product or process rather than a separate experiment.",
    hrefLabel: "AI services",
    to: "/ai" as const,
    span: "lg:col-span-7",
    visual: "ai" as const,
  },
  {
    id: "cloud",
    title: "Cloud, DevOps, and infrastructure",
    desc: "We help set up, move, and look after the cloud environment an application runs in. That includes hosting, release pipelines, and a clearer view of cost and reliability.",
    fit: "This is a fit if a system is hard to deploy, expensive to run, or due to move off an older setup.",
    hrefLabel: "Cloud services",
    to: "/solutions/$slug" as const,
    slug: "cloud-services",
    span: "lg:col-span-5",
    visual: "cloud" as const,
  },
  {
    id: "integrations",
    title: "Integrations and existing systems",
    desc: "We connect applications that currently sit apart, including accounting, CRM, identity, payments, email, and internal databases. We also improve software that is already live, including feature work, fixes, and a cleaner structure.",
    fit: "This is a fit if staff retype the same information, or if a current product needs to keep developing.",
    hrefLabel: "Solutions",
    to: "/solutions" as const,
    span: "lg:col-span-6",
  },
  {
    id: "consulting",
    title: "Product design, consulting, and ongoing support",
    desc: "We help turn a rough requirement into a plan, design the screens people will use, and stay with a product after the first release when that support is wanted. Advice comes before a large build when the right next step is not yet clear.",
    fit: "This is a fit if you need a technical partner and do not have a full in-house team, or if you want a second view before committing to development.",
    hrefLabel: "IT consulting",
    to: "/solutions/$slug" as const,
    slug: "it-consulting-advisory",
    extraHrefLabel: "Managed services",
    extraTo: "/solutions/$slug" as const,
    extraSlug: "managed-services",
    span: "lg:col-span-6",
  },
] as const;

export const homepageProblems = [
  {
    title: "An idea that needs to become a working product",
    text: "You know the problem you want to solve, and you may already have a rough outline. We help turn that into a first version people can use, then improve it from real feedback.",
    related: "Custom software, web and mobile apps, product design.",
  },
  {
    title: "A business requirement that off-the-shelf software does not fit",
    text: "The process is specific to your company. Spreadsheets, email, and a stack of separate tools are holding it together. We build software around that process, as with job, stock, and billing portals in our public work.",
  },
  {
    title: "A website or app that no longer does the job",
    text: "The site is hard to update, the app is awkward on a phone, or customers cannot finish the task they came to do. We redesign and rebuild the parts that matter, and we can also build the first version if none exists yet.",
  },
  {
    title: "Manual work that repeats every day",
    text: "Follow-ups, data entry, and status checks take time that should go to customers or operations. We automate the repeatable steps, and we leave a person on the cases that need a decision.",
  },
  {
    title: "Applications and data that do not connect",
    text: "A booking lives in one tool, the payment in another, and the accounts somewhere else. We connect those systems so the record stays together. Public examples include QuickBooks sync, Azure AD to SAP, and a storefront tied to an ERP.",
  },
  {
    title: "Software that is live, but hard to change",
    text: "A product already has users. New features take too long, or fixes keep coming back. We work on existing codebases, including feature development, bug fixing, and platform cleanup.",
  },
  {
    title: "Hosting, releases, or cloud cost that need attention",
    text: "Deploys feel risky, the environment is hard to reproduce, or the cloud bill is difficult to explain. We work on the setup, the release path, and the running cost.",
  },
  {
    title: "A decision to make before development starts",
    text: "You may need help choosing what to build, what to buy, or what to leave in place. We can review the requirement and write a practical next step before a larger project begins.",
  },
] as const;

export const homepageAiTopics = [
  {
    title: "AI application development",
    text: "We build products and features that use AI as part of the application. The model is one piece. The data, the screens, the checks, and the handover matter just as much.",
  },
  {
    title: "Chatbots and knowledge assistants",
    text: "A chatbot can answer from your documents, past tickets, or product information. If the question is unclear, or the source does not support an answer, the conversation can go to a person.",
    slug: "ai-chatbots",
  },
  {
    title: "AI agents",
    text: "An agent can carry out a task in your systems, such as updating a record or preparing a draft. Actions that are costly or hard to undo wait for approval.",
    slug: "ai-agents",
  },
  {
    title: "Workflow automation",
    text: "Some work follows a pattern and still breaks when the document or the case is unusual. We automate the normal path and send exceptions to a person, with the context they need.",
    slug: "intelligent-automation",
  },
  {
    title: "Integration with existing tools",
    text: "AI is more likely to be used if it appears in the software people already open. We can add summaries, drafts, search, and routing inside those tools, rather than asking the team to live in a new window.",
    slug: "ai-integrations",
  },
  {
    title: "Responsible use and human review",
    text: "We plan for review, logging, and a way to pause the automation. A public example is AR Workflow. AI follows up on invoices a business chooses, and when a customer replies, the team approves the draft before it is sent.",
    caseStudySlug: "ar-workflow",
  },
] as const;

export const homepageWhyPoints = [
  {
    title: "We start from the problem",
    text: "The first conversation is about what is stuck, what has already been tried, and what a useful result looks like. A written next step follows. A finished technical specification can come later.",
  },
  {
    title: "New builds and live products",
    text: "We design products from the start, as with Face to Face. We also improve software that is already in use, as with My Business Portal, Occasion, and AR Workflow.",
  },
  {
    title: "The person you speak with stays involved",
    text: "The team for a project is confirmed once the approach is clear. The person you speak with stays involved, and the work is not handed to another group after the agreement is signed.",
  },
  {
    title: "We can work beside your team",
    text: "We can work beside an in-house team or another vendor. We write down what we build, so your team can run the system.",
  },
  {
    title: "Communication is part of the delivery",
    text: "Public Clutch reviews mention regular updates, responsiveness, and fitting into a client’s way of working. That is the standard we aim for on a new project as well.",
  },
  {
    title: "Support can continue after launch",
    text: "After a release, you may take the system in-house, keep us involved, or do something in between. The exact support arrangement is agreed for the project.",
  },
] as const;

export const homepageNamedIndustries = [
  {
    sector: "Trades and field service",
    text: "Business Matrix Solutions keeps jobs, crew, calendar, stock, estimates, and invoices in one portal.",
    slug: "bms-portal",
    label: "Business Matrix Solutions",
  },
  {
    sector: "Classes, workshops, and events",
    text: "Occasion handles listings, the calendar, waitlists, checkout, and check-in.",
    slug: "occasion",
    label: "Occasion",
  },
  {
    sector: "Accounts receivable",
    text: "AR Workflow follows up on invoices, takes payment, and stays in sync with QuickBooks.",
    slug: "ar-workflow",
    label: "AR Workflow",
  },
  {
    sector: "Conferences",
    text: "Face to Face covers sessions, speakers, add-ons, registration, and payment.",
    slug: "f2f",
    label: "Face to Face",
  },
  {
    sector: "Electronics retail",
    text: "GMS runs a store for each region, with language, tax, shipping, and trade-in, connected to an ERP.",
    slug: "gms",
    label: "GMS",
  },
  {
    sector: "Cybersecurity awareness",
    text: "AAIS lets a person report a suspicious email from Gmail or Outlook.",
    slug: "aais",
    label: "AAIS",
  },
  {
    sector: "Identity and access",
    text: "Dacche starts an access request in Azure AD, sends it for approval, and updates SAP.",
    slug: "dacche",
    label: "Dacche",
  },
  {
    sector: "Chemicals and inspection",
    text: "Cosmo Chemistry and Indotech are public websites for those businesses.",
    slug: "cosmo-chemistry",
    extraSlug: "indotech",
    label: "Cosmo Chemistry",
    extraLabel: "Indotech",
  },
  {
    sector: "Commerce",
    text: "Solidus includes merged open-source work on products, permalinks, and subscriptions.",
    slug: "solidus",
    label: "Solidus",
  },
] as const;

export const homepageIndustryIllustrations = [
  "Facilities teams can keep maintenance requests, visits, parts, and tenant updates on one building record.",
  "Hotels can keep room status, arrivals, guest notes, and housekeeping in one place for the front desk and operations.",
  "Schools and training providers can manage enrollment, attendance, fees, and class schedules in one administrative system.",
  "Distribution teams can follow each order from request to dispatch, with stock and shipment status attached.",
  "Staffing firms can keep roles, candidates, client updates, and placement status in one workflow.",
  "Rental businesses can track each unit, the current hire, the return date, and the service due.",
] as const;

export const homepageProjects = [
  {
    slug: "bms-portal",
    title: "Business Matrix Solutions",
    challenge:
      "A contractor can keep the job in one place, the schedule in another, the parts in a spreadsheet, and the invoice in email.",
    solution:
      "We built and improved My Business Portal so the job, the crew, the calendar, stock, estimates, and invoices stay on one record, on a desk or on a phone.",
    result:
      "Office and field teams can work from the same job, including tasks, deadlines, inventory, and billing.",
    capabilities: "Custom software, web application, operations portal.",
  },
  {
    slug: "occasion",
    title: "Occasion",
    challenge:
      "A studio can sell a class, keep a waitlist in a message thread, and take payment somewhere else.",
    solution:
      "We built and improved booking software for classes, workshops, and events. Hosts manage the listing and calendar. Guests book online, by phone, or at the desk. Waitlists, checkout, coupons, gift cards, reminders, and check-in stay with that listing.",
    result:
      "The host and the guest see the same seats, and the booking is not split across separate tools.",
    capabilities: "Web application, bookings, payments.",
  },
  {
    slug: "ar-workflow",
    title: "AR Workflow",
    challenge:
      "The job is done, and the invoice is still open. Follow-up by email, text, and phone slips when the office is busy.",
    solution:
      "We consolidated the product onto one Rails platform. A business connects QuickBooks Online, chooses the invoices, and sets how customers are contacted. AI sends the routine follow-up. A reply is drafted for the team to approve. The customer can pay from the message, and the payment syncs back to QuickBooks.",
    result:
      "Invoice follow-up, payment, and the books stay on one path, with a person approving customer replies.",
    capabilities: "Custom software, AI-assisted workflow, QuickBooks integration, payments.",
  },
  {
    slug: "f2f",
    title: "Face to Face",
    challenge:
      "Conference signup includes sessions, speakers, extras, and payment. More than one organization may run events on the same system. The flow had to be defined from the start.",
    solution:
      "Triodec designed and built the platform. Organizers plan sessions, speakers, and add-ons. Each organization has its own admin panel. Attendees book and pay.",
    result: "The program, the registration, and the payment sit on one path.",
    capabilities: "Product design, custom software, payments, multi-organization admin.",
  },
] as const;

export const homepageProcess = [
  {
    n: "01",
    title: "Listen first",
    desc: "The work starts with how things happen today. We ask what is stuck, what has already been tried, and what a good result would look like.",
  },
  {
    n: "02",
    title: "Write the path",
    desc: "You get a short note with options, tradeoffs, and what we would do first. If you continue, we confirm the scope and the people before anyone starts building.",
  },
  {
    n: "03",
    title: "Shape the product",
    desc: "We draw the screens and the main journeys early, so the people who will live with the software can react while change is still easy.",
  },
  {
    n: "04",
    title: "Build in the open",
    desc: "The product takes shape in stages you can review. Questions stay with the people doing the work, and you see progress as it happens.",
  },
  {
    n: "05",
    title: "Try the hard cases",
    desc: "We test the main paths and the awkward ones, especially where data, payment, or a customer message has to stay correct.",
  },
  {
    n: "06",
    title: "Release with care",
    desc: "Launch is planned. We put the release out carefully, and we keep a path to reverse it if something needs to come back.",
  },
  {
    n: "07",
    title: "Stay after it is live",
    desc: "After launch the product can move to your team, stay with us, or use a mix of both. The useful work often starts once people are actually using it.",
  },
] as const;

export const homepageTrustFacts = [
  "We help the client first. The useful result is software that fits the work, not a longer list of features.",
  "We take on the hard problem, including a live system, an unclear requirement, or work that still lives in spreadsheets and email.",
  "We learn something new every day, from the product, from the team, and from the work itself, and we put that back into what we build next.",
  "We keep improving. After a release we stay close to the product, fix what needs fixing, and get better at how we work.",
] as const;
