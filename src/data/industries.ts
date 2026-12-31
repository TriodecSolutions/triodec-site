export type IndustryHeading = {
  eyebrow?: string;
  prefix: string;
  accent: string;
  lead?: string;
};

export type IndustryRelatedLink = {
  label: string;
  to:
    | "/ai/$slug"
    | "/solutions/$slug"
    | "/industries/$slug"
    | "/blog/$slug"
    | "/case-studies/$slug";
  slug: string;
};

type IndustryItem = { title: string; description: string };

export type Industry = {
  slug: string;
  title: string;
  /** Small label above the H1. */
  label: string;
  seoTitle: string;
  seoDescription: string;
  headlinePrefix: string;
  headlineAccent: string;
  /** Short line for menus, SEO fallbacks, and search snippets. */
  short: string;
  /** Card copy on the industries overview. */
  card: string;
  long: string;
  overviewEyebrow: string;
  overviewTitlePrefix: string;
  overviewTitleAccent: string;
  tldr: string;
  overview: string[];
  proofNote?: {
    before: string;
    label: string;
    slug: string;
    after: string;
  };
  challengesEyebrow: string;
  challengesTitlePrefix: string;
  challengesTitleAccent: string;
  challenges: string[];
  capabilitiesHeading: IndustryHeading;
  capabilities: IndustryItem[];
  processHeading: IndustryHeading;
  process: { step: string; title: string; description: string }[];
  useCasesHeading: IndustryHeading;
  useCases: string[];
  deliverablesHeading: IndustryHeading;
  deliverables: string[];
  technicalHeading: IndustryHeading;
  technical: IndustryItem[];
  outcomes: { value: string; label: string }[];
  related: { lead: string; links: IndustryRelatedLink[] };
  faqHeading: IndustryHeading;
  faqs: { q: string; a: string }[];
  projects: IndustryHeading & { slugs: string[] };
  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
  regulations?: string[];
};

const steps = (items: [string, string][]) =>
  items.map(([title, description], i) => ({
    step: String(i + 1).padStart(2, "0"),
    title,
    description,
  }));

export const industryHubFaqs = [
  {
    q: "Do these pages list your clients in each sector?",
    a: "No. Each page describes typical work in that sector and the kind of software that can help. Named projects on the site are listed in the case studies, and they are labelled when they are related work rather than a project in that industry.",
  },
  {
    q: "What if my sector is not listed?",
    a: "The six pages are examples, not a closed list. If the work involves jobs, orders, bookings, records, billing or handoffs between people, we can still talk about it. Tell us how the work happens today.",
  },
  {
    q: "Can you work with a system we already use?",
    a: "Often, yes. We start by looking at what needs to stay, what needs to change, and where records currently get copied by hand. Compatibility is confirmed after that review, not before.",
  },
  {
    q: "Do we need AI for this kind of project?",
    a: "No. Most of this work is ordinary software: a shared record, a portal, a booking flow, or a clearer status. AI can be added later if it helps a real task, such as drafting a reply for someone to check.",
  },
  {
    q: "What if we only have an early idea?",
    a: "That is enough to start. Tell us who would use the software and the first action they need to take. You do not need a finished specification.",
  },
];

export const industryHubRelated: { lead: string; links: IndustryRelatedLink[] } = {
  lead: "These pages describe sector work. The service pages explain how a portal, a mobile app, cloud hosting or advisory work is usually scoped.",
  links: [
    { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
    { label: "Mobile Development", to: "/solutions/$slug", slug: "mobile-development" },
    { label: "IT Consulting & Advisory", to: "/solutions/$slug", slug: "it-consulting-advisory" },
    { label: "Cloud Services", to: "/solutions/$slug", slug: "cloud-services" },
  ],
};

export const industries: Industry[] = [
  {
    slug: "industry-manufacturing",
    title: "Industry & Manufacturing",
    label: "Industry & Manufacturing",
    seoTitle: "Manufacturing work order software | Triodec",
    seoDescription:
      "Software for manufacturing work orders, stock, purchasing and production progress. We start from how planners, stores and the floor share a job today.",
    headlinePrefix: "Software that keeps manufacturing work",
    headlineAccent: "connected.",
    short: "Production, inventory, purchasing, and day-to-day operations.",
    card: "Connect production, inventory, purchasing and day-to-day operations with software built around your processes.",
    long: "Production, inventory, purchasing and people all need to work together. We build software that helps manufacturing teams manage these processes with a clearer view of what's happening across the business.",
    overviewEyebrow: "On the floor and in the office",
    overviewTitlePrefix: "Understanding the",
    overviewTitleAccent: "day-to-day work.",
    tldr: "A useful system follows the job from the first material order through to finished goods, so planners, stores, purchasing and the floor can look at the same record.",
    overview: [
      "Manufacturing involves more than getting products out of the door. Teams need to keep track of materials, production schedules, stock, suppliers, equipment and orders. When information is spread across spreadsheets and separate systems, it becomes harder to see what needs attention.",
      "The usual decision is whether to keep the current ERP or stock system and add a clearer work-order view, or to replace a set of spreadsheets that no longer hold the job together. That depends on what already works, and on who needs to update the record during the day.",
      "Planners, stores, purchasing and the people on the floor should be looking at the same job, rather than rebuilding it in email.",
    ],
    proofNote: {
      before: "One related project is",
      label: "Business Matrix Solutions",
      slug: "bms-portal",
      after:
        ". Triodec built and improved My Business Portal for contractors, trades and service companies, so jobs, stock, schedules, estimates and invoices stay together. That is operations software for field teams. A plant can need similar connections between work, materials and purchasing, but that product is not a manufacturing system.",
    },
    challengesEyebrow: "Where work slows down",
    challengesTitlePrefix: "Where work",
    challengesTitleAccent: "gets stuck.",
    challenges: [
      "Stock records that don't match what's actually available.",
      "Purchase orders and supplier updates spread across emails.",
      "Production schedules that are difficult for teams to access.",
      "Limited visibility into work in progress.",
      "Maintenance and quality checks that are difficult to track.",
    ],
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "Keeping work",
      accent: "on track.",
      lead: "The exact mix depends on the plant, the systems already in use, and who needs to update the job.",
    },
    capabilities: [
      {
        title: "Production planning and work orders",
        description:
          "A job record the office and the floor can both open, with the current status and the next step.",
      },
      {
        title: "Inventory and material tracking",
        description:
          "Stock, reserved materials and items that still need ordering, kept next to the work that needs them.",
      },
      {
        title: "Purchasing and supplier coordination",
        description:
          "Purchase orders and supplier updates stored with the job, rather than only in someone's inbox.",
      },
      {
        title: "Production progress and reporting",
        description:
          "A view of what is in progress, without rebuilding the numbers from separate sheets.",
      },
      {
        title: "Maintenance and quality checks",
        description:
          "Checks recorded against the job or the asset, so the next person can see what was done.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From the current job record",
      accent: "to a first useful version.",
    },
    process: steps([
      [
        "Follow one job",
        "We walk through how a job moves from materials and purchasing to the floor and finished goods.",
      ],
      [
        "Agree what stays",
        "We note which systems, spreadsheets and approvals need to remain in place for the first version.",
      ],
      [
        "Build the shared record",
        "We build the work order, stock and status views the agreed users need, then test them on real examples.",
      ],
      [
        "Hand over the first version",
        "Your team gets the working software, the access rules and a note of what can wait for a later phase.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are typical situations. They are not a list of plants we already run software for.",
    },
    useCases: [
      "A planner needs to see which jobs are waiting on materials.",
      "Stores and purchasing are working from different stock figures.",
      "The floor cannot easily open the current production schedule.",
      "Maintenance or quality checks live on paper or in a separate file.",
      "A supervisor rebuilds the day's progress from several updates.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "Work orders with status, owner and the materials they need",
      "Stock and purchasing records linked to those jobs",
      "A schedule or progress view for the office and the floor",
      "Maintenance or quality checks stored against the job or asset",
      "Access rules for planners, stores, purchasing and production staff",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "One job record,",
      accent: "with the right people updating it.",
      lead: "The setup depends on the systems already in the plant. These are the decisions that usually matter.",
    },
    technical: [
      {
        title: "The current record",
        description:
          "Each job needs one place that shows materials, status and the next step. If an ERP or stock system already holds part of that, the new software should read from it or sit beside it, rather than creating a second unofficial list.",
      },
      {
        title: "Who can change what",
        description:
          "A storekeeper, a planner and someone on the floor do not all need the same edit rights. Access can follow the role, so a status change is made by the person responsible for that step.",
      },
      {
        title: "What happens when stock does not match",
        description:
          "The useful moment is the exception: a missing part, a delayed supplier, a job that cannot start. The software should make that visible, and leave the decision with a person.",
      },
      {
        title: "Keeping existing tools",
        description:
          "Accounts, labelling or machine systems may need to stay. We look at those connections after we understand the job, and we do not assume a full replacement is required.",
      },
    ],
    outcomes: [
      { value: "Production", label: "Planning, work orders, and progress" },
      { value: "Materials", label: "Stock, purchasing, and suppliers" },
      { value: "Quality", label: "Maintenance and checks" },
    ],
    related: {
      lead: "Manufacturing work often needs a portal, a clearer internal tool, or advice on whether to keep the current system. These pages cover those decisions.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        {
          label: "IT Consulting & Advisory",
          to: "/solutions/$slug",
          slug: "it-consulting-advisory",
        },
        { label: "Business Matrix Solutions", to: "/case-studies/$slug", slug: "bms-portal" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about manufacturing",
      accent: "software.",
      lead: "What teams usually want to know before changing how jobs, stock and purchasing are recorded.",
    },
    faqs: [
      {
        q: "Can this sit beside the ERP or stock system we already use?",
        a: "Often, yes. We start by seeing what that system already holds and where people still keep a second list. Whether it can stay is confirmed after that review.",
      },
      {
        q: "Who updates a work order on the floor?",
        a: "That depends on the plant. Some teams want a supervisor to update status. Others want the person doing the job to mark a step complete. We agree that before building the screens.",
      },
      {
        q: "Is Business Matrix Solutions a manufacturing system?",
        a: "No. It is operations software for contractors, trades and service companies. It is useful here because jobs, stock, schedules and invoices stay together. A plant would still need its own scope.",
      },
      {
        q: "Do we need to replace every spreadsheet at once?",
        a: "No. A first version can cover the job, the materials and the status that cause the most chasing. Other records can follow once that path is working.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Jobs, stock and invoices,",
      accent: "kept together.",
      lead: "Business Matrix Solutions is in production for contractors, trades and service companies. It is related operations software, not a manufacturing deployment.",
      slugs: ["bms-portal"],
    },
    ctaEyebrow: "Manufacturing",
    ctaTitle: "Let's make your manufacturing processes easier to manage.",
    ctaLead:
      "Tell us how production, materials and purchasing work today. A short note is enough. We'll reply by email.",
  },
  {
    slug: "transportation-logistics",
    title: "Transportation & Logistics",
    label: "Transportation & Logistics",
    seoTitle: "Logistics operations software | Triodec",
    seoDescription:
      "Software for shipments, dispatch, warehouse handoffs and order status. We start from how a schedule change reaches the people doing the work.",
    headlinePrefix: "Keep shipments, schedules and teams",
    headlineAccent: "moving together.",
    short: "Shipments, schedules, deliveries, and the teams coordinating them.",
    card: "Bring shipments, schedules, deliveries and teams together so everyone has a clearer view of the work.",
    long: "Logistics work involves many people, locations and moving parts. We build software that helps teams coordinate shipments, manage schedules, follow orders and keep everyone informed.",
    overviewEyebrow: "From order to delivery",
    overviewTitlePrefix: "Keeping shipments and teams",
    overviewTitleAccent: "in sync.",
    tldr: "The hard part is often the handoff. A useful system gives dispatch, the warehouse, drivers and customers one place to check the shipment, the plan and the latest status.",
    overview: [
      "From receiving an order to getting it delivered, logistics teams need accurate information at every stage. Dispatch, warehouse staff, drivers, customers and operations teams all depend on updates they can trust.",
      "The hard part is often the handoff. A schedule changes, the warehouse is working from yesterday's list, and the customer still has to call to find out where things stand.",
      "The decision is usually whether to add a shared status view on top of the tools already in use, or to replace a chain of calls, messages and spreadsheets. Drivers or field staff may also need to check a schedule from a phone.",
    ],
    proofNote: {
      before: "A related example is",
      label: "Business Matrix Solutions",
      slug: "bms-portal",
      after:
        ". That portal keeps jobs, crews, calendars and dispatch together for contractors and field teams. It is not a carrier, warehouse or freight system. It does show how a changed schedule can sit on the same record the office and the people doing the work both use.",
    },
    challengesEyebrow: "Common friction",
    challengesTitlePrefix: "Where handoffs",
    challengesTitleAccent: "slip.",
    challenges: [
      "Shipment updates scattered across calls and messages.",
      "Difficulty knowing the latest order status.",
      "Warehouse and dispatch teams working with different information.",
      "Delivery schedules that change without everyone being informed.",
      "Too much manual work to prepare operational reports.",
    ],
    capabilitiesHeading: {
      eyebrow: "Practical tools",
      prefix: "Keeping teams",
      accent: "in sync.",
      lead: "The first version usually covers the handoff that currently depends on a call or a message.",
    },
    capabilities: [
      {
        title: "Shipment and order management",
        description: "Orders with a status people can read, from receipt through to delivery.",
      },
      {
        title: "Dispatch and delivery coordination",
        description: "A plan the team can update when a time, stop or vehicle changes.",
      },
      {
        title: "Warehouse and location records",
        description: "The work at each site, kept next to the shipment it belongs to.",
      },
      {
        title: "Scheduling and updates",
        description:
          "The latest plan for the people doing the work, including a phone view where that helps.",
      },
      {
        title: "Customer portals and connections",
        description:
          "A place for a customer to check status, and links to systems that already hold the order.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From one delayed handoff",
      accent: "to a shared status.",
    },
    process: steps([
      [
        "Follow one shipment",
        "We trace an order from receipt to delivery, including who updates the status and who has to ask.",
      ],
      [
        "Agree the first handoff",
        "We choose the change that currently causes the most chasing, such as a revised delivery time.",
      ],
      [
        "Build the shared view",
        "We build the status, schedule and location records the agreed users need, then test them on real examples.",
      ],
      [
        "Hand over the first version",
        "Dispatch, warehouse or customer users get the working screens, access rules and a note of later phases.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are typical logistics situations. They are not a list of carriers or warehouses we already support.",
    },
    useCases: [
      "Dispatch changes a delivery time and the warehouse still has the old list.",
      "A customer calls because there is no status they can check themselves.",
      "Drivers need the latest stop list without waiting for a message.",
      "Two sites keep separate records of the same order.",
      "The daily operations report is assembled by hand.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "Orders and shipments with a readable status",
      "A dispatch or delivery schedule the team can update",
      "Warehouse or site records linked to the order",
      "A customer or staff view of the latest status",
      "Access rules for dispatch, warehouse, drivers and office staff",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "A changed plan",
      accent: "has to reach the next person.",
      lead: "The setup depends on the systems already used for orders, vehicles and warehouse work.",
    },
    technical: [
      {
        title: "One status for the shipment",
        description:
          "Dispatch, the warehouse and the customer should be able to see the same latest status. If an existing system already holds the order, the new software should use that record rather than invent a second one.",
      },
      {
        title: "Updates from the road or the floor",
        description:
          "Some teams need a phone-friendly screen so a driver or warehouse lead can confirm a stop or a delay. That can be a web view. It is not automatically a native mobile app.",
      },
      {
        title: "Exceptions stay with a person",
        description:
          "A missed slot, a damaged item or a customer who is not available still needs a decision. The software should show the exception clearly, not hide it in a generic status.",
      },
      {
        title: "Customer access",
        description:
          "A customer portal should show the status that customer is allowed to see. Internal notes, other customers' orders and staff-only details stay out of that view.",
      },
    ],
    outcomes: [
      { value: "Shipments", label: "Orders and delivery status" },
      { value: "Dispatch", label: "Schedules and coordination" },
      { value: "Locations", label: "Warehouse and site records" },
    ],
    related: {
      lead: "Logistics work often needs a portal, a phone-friendly view, or a connection to systems already in use. These pages cover those decisions.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Mobile Development", to: "/solutions/$slug", slug: "mobile-development" },
        { label: "Business Matrix Solutions", to: "/case-studies/$slug", slug: "bms-portal" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about logistics",
      accent: "software.",
      lead: "What teams usually want to know before changing how shipments and schedules are shared.",
    },
    faqs: [
      {
        q: "What happens when a delivery time changes?",
        a: "The useful test is whether dispatch, the warehouse and the person making the delivery can all see the new time on the same record. We design that handoff first.",
      },
      {
        q: "Can customers see status without calling?",
        a: "Yes, if that is in scope. A customer view should show the status that customer is allowed to see, and nothing from another account.",
      },
      {
        q: "Do drivers need a native mobile app?",
        a: "Not always. A phone-friendly web screen can be enough for checking a schedule or confirming a stop. A native app is a separate decision, based on offline use and device needs.",
      },
      {
        q: "Have you built a freight or warehouse system?",
        a: "The public related example is Business Matrix Solutions, which keeps jobs, calendars and dispatch together for field teams. It is not a carrier or warehouse platform. A logistics project would be scoped on its own.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Schedules and dispatch,",
      accent: "on one record.",
      lead: "Business Matrix Solutions is in production for contractors and field teams. It shows shared jobs, calendars and dispatch. It is not a logistics or warehouse deployment.",
      slugs: ["bms-portal"],
    },
    ctaEyebrow: "Logistics",
    ctaTitle: "Let's make it easier to keep your operations in sync.",
    ctaLead:
      "A short note about dispatch, delivery status, warehouse handoffs or customer updates is enough. We'll reply by email.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    label: "Healthcare",
    seoTitle: "Clinic portal development | Triodec",
    seoDescription:
      "Administrative software for appointments, registration, billing and staff workflows. This is operational software, not a system for diagnosis or treatment.",
    headlinePrefix: "Software that makes healthcare administration",
    headlineAccent: "easier.",
    short: "Appointments, patient administration, billing, and staff workflows.",
    card: "Make appointments, patient administration and everyday healthcare workflows easier to manage.",
    long: "Healthcare teams have a lot to coordinate, from appointments and patient information to staff workflows and billing. We build applications that help bring these everyday processes together.",
    overviewEyebrow: "The admin side of care",
    overviewTitlePrefix: "Making patient administration",
    overviewTitleAccent: "easier.",
    tldr: "The software on this page is administrative and operational. It covers booking, records, portals, billing and documents. It is separate from tools used for diagnosis and treatment.",
    overview: [
      "Running a healthcare service involves more than patient appointments. Teams also manage registrations, records, schedules, documents, payments and communication. These processes need to work together without making everyday tasks harder.",
      "The software on this page is administrative and operational. It covers booking, records, portals, billing and documents. It is separate from clinical decision-making tools or medical systems used for diagnosis and treatment.",
      "Patient information needs careful handling. Access can be limited to the people who need it, so staff only see the records their work requires. Any review, legal duty or certification stays with the organisation and its advisers. We can help with the technical side of access and documentation when that is in scope.",
    ],
    proofNote: {
      before: "A related booking example is",
      label: "Occasion",
      slug: "occasion",
      after:
        ". That product handles classes, workshops and events: publishing a session, booking a place, taking payment and checking people in. It is not a clinic system. It is useful here only as an example of booking, payment and check-in kept on one record.",
    },
    challengesEyebrow: "Everyday admin",
    challengesTitlePrefix: "Where admin work",
    challengesTitleAccent: "piles up.",
    challenges: [
      "Appointment information spread across different tools.",
      "Repeated data entry across administrative systems.",
      "Difficulty managing patient documents and records.",
      "Manual billing and administrative follow-ups.",
      "Patients and staff needing easier access to relevant information.",
    ],
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "Appointments",
      accent: "and billing.",
      lead: "These are administrative tools. Clinical systems and treatment decisions stay outside this page.",
    },
    capabilities: [
      {
        title: "Appointment and booking management",
        description:
          "A schedule staff and, where agreed, patients can use to book, change or cancel a visit.",
      },
      {
        title: "Registration and administrative records",
        description:
          "The details needed for each visit, entered once and reused by the people who need them.",
      },
      {
        title: "Patient and staff portals",
        description:
          "Separate views, so a patient sees their own information and staff see the records their role requires.",
      },
      {
        title: "Billing and payment workflows",
        description:
          "The visit, the bill and the payment kept together, without typing the same details again.",
      },
      {
        title: "Documents, reminders and connections",
        description:
          "Files, reminders and links to systems the organisation already uses for admin work.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From the current admin path",
      accent: "to a first useful version.",
    },
    process: steps([
      [
        "Follow one visit",
        "We trace registration, booking, documents and billing for a typical appointment.",
      ],
      [
        "Agree access and limits",
        "We note who can see each record, and which clinical systems stay out of scope.",
      ],
      [
        "Build the admin flow",
        "We build the booking, record and billing screens the agreed users need, then test them on realistic examples.",
      ],
      [
        "Hand over the first version",
        "The team gets the working software, access rules and a note of what remains with existing systems.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are administrative situations. They are not a list of clinics or hospitals we already support.",
    },
    useCases: [
      "Appointments are booked in one tool and billed in another.",
      "Registration details are typed again at the next step.",
      "Staff spend time finding documents that belong with the visit.",
      "Patients call because they cannot see a booking or a bill.",
      "A staff member can open records their role does not need.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "An appointment schedule for staff and, where agreed, patients",
      "Registration and visit records entered once",
      "A patient or staff portal with role-based access",
      "Billing records linked to the visit",
      "A note of which clinical systems remain outside the project",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "Admin records,",
      accent: "with access limited by role.",
      lead: "The setup depends on the systems already used for booking, records and billing.",
    },
    technical: [
      {
        title: "Administrative scope",
        description:
          "Booking, registration, documents and billing can sit in one operational system. Diagnosis, treatment and clinical decision support are different products and stay out of this scope unless a separate project is agreed.",
      },
      {
        title: "Who can see a record",
        description:
          "A receptionist, a clinician's assistant and a patient do not need the same view. Access can follow the role, so staff only open the records their work requires.",
      },
      {
        title: "Existing systems",
        description:
          "A practice may already use software for billing or records. We look at what should stay, and we do not assume those systems have to be replaced.",
      },
      {
        title: "Reviews and responsibilities",
        description:
          "If a project has to go through a review, we can help with agreed technical controls and documentation. Legal advice, audits and certification remain with the organisation and its advisers.",
      },
    ],
    outcomes: [
      { value: "Appointments", label: "Booking and schedules" },
      { value: "Records", label: "Registration and documents" },
      { value: "Billing", label: "Payments and follow-up" },
    ],
    related: {
      lead: "Clinic administration often needs a portal, a booking flow, or help deciding what should stay in an existing system. These pages cover those decisions.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        { label: "Occasion", to: "/case-studies/$slug", slug: "occasion" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about healthcare",
      accent: "administration software.",
      lead: "What teams usually want to know before changing booking, records or billing.",
    },
    faqs: [
      {
        q: "Is this a clinical system?",
        a: "No. This page covers administrative and operational software: appointments, registration, portals, billing and documents. It is separate from systems used for diagnosis and treatment.",
      },
      {
        q: "Who can see patient records?",
        a: "Access can be limited by role, so staff only see the records their work requires. The exact rules are agreed for the project. We do not treat an industry page as proof of a particular regulatory status.",
      },
      {
        q: "Can patients book or check a bill themselves?",
        a: "Yes, if that is in scope. A patient portal should show that patient's own information only.",
      },
      {
        q: "Is Occasion a clinic booking system?",
        a: "No. Occasion is booking software for classes, workshops and events. It is related only as an example of booking, payment and check-in on one record.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Booking, payment and check-in,",
      accent: "on one record.",
      lead: "Occasion is in production for studios and event organisers. It is class and event booking software, not a clinic system.",
      slugs: ["occasion"],
    },
    ctaEyebrow: "Healthcare",
    ctaTitle: "Let's make everyday healthcare administration easier to manage.",
    ctaLead:
      "Tell us about registration, appointments, billing, documents or staff workflows. We'll reply by email.",
  },
  {
    slug: "banks-insurance",
    title: "Banks & Insurance",
    label: "Banks & Insurance",
    seoTitle: "Banking and insurance workflow software | Triodec",
    seoDescription:
      "Supporting software for financial records, documents, approvals and reporting. This is not a core banking or core insurance platform.",
    headlinePrefix: "Better-connected software for",
    headlineAccent: "financial services.",
    short: "Records, approvals, reporting, and internal financial workflows.",
    card: "Build practical applications for financial workflows, records, approvals, reporting and customer services.",
    long: "Financial services teams work with large amounts of information, documents, approvals and reporting. We build applications that help organise these workflows and make information easier to manage.",
    overviewEyebrow: "The work behind the service",
    overviewTitlePrefix: "Bringing information and approvals",
    overviewTitleAccent: "together.",
    tldr: "This is supporting business software: internal tools, staff portals, document flows, reporting and customer-facing applications. It is not a replacement for a core banking platform or a core insurance system.",
    overview: [
      "Behind every financial service are processes that need careful coordination. Teams manage customer information, documents, requests, approvals, reports and internal communication. The right applications can make these tasks easier to follow.",
      "This is supporting business software: internal tools, staff portals, document flows, reporting and customer-facing applications. It is not a replacement for a core banking platform or a core insurance system.",
      "Financial records are sensitive, so permissions and a clear history of changes matter. Staff should see the records their role requires, and a request should be easy to follow from start to finish. If a review applies, we can help with agreed technical controls and documentation. Passing that review remains the organisation's responsibility.",
    ],
    proofNote: {
      before: "A related access example is",
      label: "Dacche",
      slug: "dacche",
      after:
        ". That application reads a person from Azure AD, asks someone to approve or reject the request by email, and updates SAP after an approval. It is identity and access work, not a banking or insurance product. It does show how a request can keep the person, the decision and the later update together.",
    },
    challengesEyebrow: "Internal work",
    challengesTitlePrefix: "Where requests",
    challengesTitleAccent: "slow down.",
    challenges: [
      "Information spread across multiple internal systems.",
      "Manual document collection and verification workflows.",
      "Approval processes that are difficult to follow.",
      "Reports that require repeated manual preparation.",
      "Internal teams lacking a shared view of requests and their status.",
    ],
    capabilitiesHeading: {
      eyebrow: "Supporting applications",
      prefix: "Records and",
      accent: "approvals.",
      lead: "These applications sit around the core platform. They do not replace it.",
    },
    capabilities: [
      {
        title: "Internal applications and portals",
        description:
          "A place for work that currently sits in email, with the request and its status together.",
      },
      {
        title: "Document and request management",
        description: "The file, the request and the latest status kept on one record.",
      },
      {
        title: "Approval workflows",
        description: "A clear record of who signed off, and when, before the next step proceeds.",
      },
      {
        title: "Reporting from the same records",
        description:
          "Reports drawn from the records the team updates, rather than rebuilt by hand.",
      },
      {
        title: "Customer applications and connections",
        description:
          "Customer-facing screens, and links to systems that already hold the account or policy.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From one request",
      accent: "to a traceable path.",
    },
    process: steps([
      [
        "Follow one request",
        "We trace a document or approval from the first submission to the final status.",
      ],
      [
        "Agree access and history",
        "We note who can see the record, who can approve it, and what must be kept afterwards.",
      ],
      [
        "Build the supporting flow",
        "We build the request, document and approval screens, then test them on realistic examples.",
      ],
      [
        "Hand over the first version",
        "The team gets the working software, access rules and a note of what stays in the core system.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are supporting-workflow situations. They are not a list of banks or insurers we already support.",
    },
    useCases: [
      "A request moves through email and nobody can see who has it.",
      "Documents are collected, then checked again in another system.",
      "An approval is given, but the history is hard to reconstruct.",
      "A weekly report is assembled from several exports.",
      "Staff can open records their role does not need.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A request record with status, owner and attached documents",
      "An approval step with a history of who signed off",
      "Role-based access to records and reports",
      "A report drawn from the same records the team updates",
      "A note of what remains in the core banking or insurance system",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "Permissions, history",
      accent: "and a clear handoff.",
      lead: "The setup depends on the core systems already in use. These are the decisions that usually matter.",
    },
    technical: [
      {
        title: "Supporting software, not the core platform",
        description:
          "Internal tools and customer applications can sit beside a core banking or insurance system. Replacing that core platform is a different project, and this page does not assume it.",
      },
      {
        title: "Who can see a record",
        description:
          "Staff should see the records their role requires. A customer-facing view should show that customer's own information only.",
      },
      {
        title: "A history of changes",
        description:
          "A request should be easy to follow: who submitted it, who approved it, and what changed. That history is part of the software, not a separate spreadsheet.",
      },
      {
        title: "Reviews and responsibilities",
        description:
          "If a project has to go through a review, we can help with agreed technical controls and documentation. Designing those controls is not the same as certifying compliance. Legal advice, audits and certification remain with the organisation and its advisers.",
      },
    ],
    outcomes: [
      { value: "Records", label: "Documents and requests" },
      { value: "Approvals", label: "Who signed off, and when" },
      { value: "Reporting", label: "A shared view of status" },
    ],
    related: {
      lead: "Financial workflow software often needs access controls, a portal, or help deciding what stays in the core system. These pages cover those decisions.",
      links: [
        { label: "Cyber Security", to: "/solutions/$slug", slug: "cyber-security" },
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Dacche", to: "/case-studies/$slug", slug: "dacche" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about financial",
      accent: "workflow software.",
      lead: "What teams usually want to know before changing records, documents or approvals.",
    },
    faqs: [
      {
        q: "Does this replace core banking or policy administration?",
        a: "No. This page covers supporting software: internal tools, portals, documents, approvals and reporting. Core banking and core insurance systems are outside that scope.",
      },
      {
        q: "Can you help us pass a review?",
        a: "We can support the technical side. If a project has to go through a review, we can prepare agreed diagrams and documentation and build agreed controls into the system. Passing the review, and any legal advice or certification, remains with your organisation and its advisers.",
      },
      {
        q: "Who can see financial records?",
        a: "Access can follow the role, so staff see the records their work requires. The exact rules are agreed for the project.",
      },
      {
        q: "Is Dacche a banking system?",
        a: "No. Dacche is an access-request application. It is related here because a request, an approval and a later update stay on one path. It is not evidence of banking or insurance delivery.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "A request, an approval",
      accent: "and a later update.",
      lead: "Dacche is in production as an access-request application. It shows approval history and a controlled update. It is not a banking or insurance product.",
      slugs: ["dacche"],
    },
    ctaEyebrow: "Financial services",
    ctaTitle: "Let's make financial workflows easier to manage.",
    ctaLead:
      "A short note about records, documents, approvals or reporting is enough. We'll reply by email.",
  },
  {
    slug: "consulting-providers",
    title: "Consulting Providers",
    label: "Consulting Providers",
    seoTitle: "Consulting client portals | Triodec",
    seoDescription:
      "Software for consulting firms: client portals, project files, approvals and billing. This page is about tools for the firm, not Triodec's own advisory service.",
    headlinePrefix: "Make client projects easier to",
    headlineAccent: "manage and deliver.",
    short: "Client projects, documents, deliverables, and team coordination.",
    card: "Help teams manage client projects, share information and keep work moving across different locations.",
    long: "Consulting work often happens across teams, clients and locations. We build software that helps people share information, coordinate projects, manage deliverables and stay up to date.",
    overviewEyebrow: "Client work",
    overviewTitlePrefix: "Making client work easier",
    overviewTitleAccent: "to coordinate.",
    tldr: "A client should be able to find the latest file and the current status without another email. The firm should be able to keep each client's work apart.",
    overview: [
      "Consulting teams need to manage more than client conversations. They handle project documents, tasks, deadlines, approvals, updates and deliverables. When information lives in separate inboxes, drives and spreadsheets, keeping everyone on the same page takes extra effort.",
      "A client should be able to find the latest file and the current status without another email. The firm should be able to keep each client's work apart, and still see projects, time and billing in one view.",
      "This page is about software for consulting firms. It is not a description of Triodec's own advisory service. If you want help deciding what to build, that work is covered on the IT consulting and advisory page.",
    ],
    proofNote: {
      before: "A related example of keeping each organisation's work apart is",
      label: "Face to Face",
      slug: "f2f",
      after:
        ". That platform lets several organisations run conferences, each from its own admin panel. It is conference registration software, not a consulting client portal. It does show how one system can keep separate organisations from seeing each other's records.",
    },
    challengesEyebrow: "Across teams and clients",
    challengesTitlePrefix: "Where client work",
    challengesTitleAccent: "slips.",
    challenges: [
      "Client documents sitting in emails and personal drives.",
      "Clients unable to find the latest project updates.",
      "Difficulty managing access to confidential client information.",
      "Deliverables and approvals getting delayed.",
      "Project teams struggling to track tasks and progress.",
    ],
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "Portals and",
      accent: "projects.",
      lead: "The first version usually covers the files and status a client currently has to ask for by email.",
    },
    capabilities: [
      {
        title: "Client and project portals",
        description: "A place each client can open to check the work shared with them.",
      },
      {
        title: "Document sharing",
        description: "Files kept with the project, and each client's documents kept apart.",
      },
      {
        title: "Project and task tracking",
        description: "Tasks and progress for people in the office or at the client.",
      },
      {
        title: "Deliverable and approval workflows",
        description:
          "Drafts, comments and sign-off kept on the project, rather than stalling in email.",
      },
      {
        title: "Onboarding, time and billing",
        description: "The practical records around the project, kept with the work they belong to.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From one client project",
      accent: "to a shared workspace.",
    },
    process: steps([
      [
        "Follow one engagement",
        "We trace how a client is onboarded, how files are shared, and how a deliverable is approved.",
      ],
      [
        "Agree access between clients",
        "We note what a client can see, and what must stay inside the firm.",
      ],
      [
        "Build the portal and project view",
        "We build the agreed screens, then test them with realistic files and approval steps.",
      ],
      [
        "Hand over the first version",
        "The firm gets the working software, access rules and a note of later phases such as time or billing.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are typical consulting-firm situations. They are not a list of firms we already support.",
    },
    useCases: [
      "A client asks for the latest file because it is buried in email.",
      "Two clients must never see each other's documents.",
      "A deliverable waits because approval is happening in several threads.",
      "Project time is recorded separately from the work it belongs to.",
      "A new client has no single place to find what was shared.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A client portal with access limited to that client's work",
      "Project files and status in one place",
      "A deliverable and approval path",
      "Internal project tracking for the firm",
      "Optional time or billing records, if they are in the first scope",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "Each client's work",
      accent: "kept apart.",
      lead: "The setup depends on how the firm already stores files, time and invoices.",
    },
    technical: [
      {
        title: "Client access",
        description:
          "A client portal should show that client's files and status only. Internal notes, other clients and draft work the firm is not ready to share stay out of that view.",
      },
      {
        title: "The latest file",
        description:
          "The useful test is whether a client can find the current version without asking. Older drafts can remain available to the firm without becoming the file the client sees.",
      },
      {
        title: "Approvals",
        description:
          "A deliverable should show who sent it, who commented, and who approved it. That history belongs on the project.",
      },
      {
        title: "Existing tools",
        description:
          "The firm may already use email, a drive or an accounts package. We look at what should stay, and we do not assume every tool has to be replaced.",
      },
    ],
    outcomes: [
      { value: "Clients", label: "Onboarding and portals" },
      { value: "Projects", label: "Tasks, files, and approvals" },
      { value: "Billing", label: "Time and invoices" },
    ],
    related: {
      lead: "A client portal is usually a web application. If you want help deciding what the firm should build, that is a separate advisory conversation.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        {
          label: "IT Consulting & Advisory",
          to: "/solutions/$slug",
          slug: "it-consulting-advisory",
        },
        { label: "Face to Face", to: "/case-studies/$slug", slug: "f2f" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about consulting",
      accent: "client portals.",
      lead: "What firms usually want to know before changing how client files and approvals are shared.",
    },
    faqs: [
      {
        q: "Can each client see only their own files?",
        a: "Yes. That is usually the first access rule. A client should see the work shared with them, and nothing from another client.",
      },
      {
        q: "Is this the same as Triodec's advisory service?",
        a: "No. This page is about software for consulting firms. Triodec's own advice on what to build, buy or keep is covered on the IT consulting and advisory page.",
      },
      {
        q: "Do we need to move time and billing in the first version?",
        a: "Not always. A first version can cover the portal, the files and the approval path. Time and billing can follow if they are not the main source of chasing.",
      },
      {
        q: "Is Face to Face a client portal?",
        a: "No. Face to Face is conference registration software. It is related here because each organisation has its own admin panel. A consulting portal would still need its own scope.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Each organisation's records,",
      accent: "kept separate.",
      lead: "Face to Face is in production for conference organisers. Each organisation has its own admin panel. It is not a consulting client portal.",
      slugs: ["f2f"],
    },
    ctaEyebrow: "Consulting",
    ctaTitle: "Give your team and clients a clearer way to work together.",
    ctaLead: "Tell us how client projects, files and approvals move today. We'll reply by email.",
  },
  {
    slug: "non-profit",
    title: "Non-Profit",
    label: "Non-Profit",
    seoTitle: "Non-profit administration software | Triodec",
    seoDescription:
      "Software for non-profit people, programmes, events, donors and reporting. Event sign-ups can stay separate from other records, including clinic-style appointments.",
    headlinePrefix: "Practical software for organisations",
    headlineAccent: "doing meaningful work.",
    short: "People, volunteers, programmes, events, donors, and reporting.",
    card: "Give your organisation better ways to manage people, volunteers, programmes, events and everyday activities.",
    long: "Non-profit organisations manage people, programmes, volunteers, events, donors and day-to-day responsibilities. We build software that helps bring these activities together and gives teams more time to focus on their work.",
    overviewEyebrow: "The work behind the mission",
    overviewTitlePrefix: "Making more time for the work",
    overviewTitleAccent: "that matters.",
    tldr: "The software should follow the organisation. That might mean event registration, a volunteer rota, or a record that ties a donation to the programme it supports.",
    overview: [
      "Every organisation has its own way of working. Some coordinate volunteers and events, others manage memberships, donations, programmes or the people they support. The systems behind this work should make things simpler, not add another layer of administration.",
      "That might mean a registration flow for a community event, a clearer volunteer rota, or a record that ties a donation to the programme it supports. The software should follow the organisation, rather than asking every team to work the same way.",
      "Event sign-ups and programme sessions are administration. They are separate from clinic bookings or patient records. If an organisation also runs appointments of that kind, that work belongs with the healthcare administration page, and it still needs its own scope.",
    ],
    proofNote: {
      before: "A related booking example is",
      label: "Occasion",
      slug: "occasion",
      after:
        ". That product handles classes, workshops, camps and private events: sign-ups, waitlists, payments and check-in. It is class and event software. It is not a donor system, a volunteer database or a clinic booking tool.",
    },
    challengesEyebrow: "Day-to-day administration",
    challengesTitlePrefix: "Where admin",
    challengesTitleAccent: "takes over.",
    challenges: [
      "Volunteer and member information spread across spreadsheets.",
      "Difficulty coordinating events and programmes.",
      "Manual donation and payment records.",
      "Repeated administrative work.",
      "Limited visibility into programme activities and progress.",
    ],
    capabilitiesHeading: {
      eyebrow: "What we can build",
      prefix: "People and",
      accent: "programmes.",
      lead: "A small team should be able to run the screens. The first version can cover the records that currently live in spreadsheets.",
    },
    capabilities: [
      {
        title: "Volunteer and member management",
        description:
          "People, roles and contact details on a simple screen the team can keep up to date.",
      },
      {
        title: "Donor and donation records",
        description:
          "A donation matched to a person or a programme, rather than only to a bank line.",
      },
      {
        title: "Programme and event coordination",
        description:
          "Who is involved, what is happening, and what still needs a volunteer or a place.",
      },
      {
        title: "Registration and booking",
        description:
          "Sign-ups for events, sessions or programme activities, kept apart from unrelated records.",
      },
      {
        title: "Participant records and reporting",
        description:
          "A view the team, trustees or funders can use, drawn from the records staff already update.",
      },
    ],
    processHeading: {
      eyebrow: "How a project usually starts",
      prefix: "From one spreadsheet",
      accent: "to a first useful version.",
    },
    process: steps([
      [
        "Follow one activity",
        "We trace an event, a volunteer rota or a donation from the first record to the report someone needs.",
      ],
      [
        "Agree what a small team can run",
        "We keep the first screens simple, and note which records must stay apart.",
      ],
      [
        "Build the first records",
        "We build the people, programme or event screens, then test them on realistic examples.",
      ],
      [
        "Hand over the first version",
        "The team gets the working software, access rules and a note of later phases.",
      ],
    ]),
    useCasesHeading: {
      eyebrow: "In practice",
      prefix: "Where this software",
      accent: "can help.",
      lead: "These are typical administration situations. They are not a list of organisations we already support.",
    },
    useCases: [
      "Volunteer details live in several spreadsheets.",
      "Event sign-ups arrive by email and have to be copied into a list.",
      "A donation is hard to match to the programme it supports.",
      "A small team cannot run a large, complicated system.",
      "Trustees or funders need a report that currently takes days to assemble.",
    ],
    deliverablesHeading: {
      eyebrow: "Deliverables",
      prefix: "What a first version",
      accent: "can include.",
      lead: "We confirm the exact list when we agree the scope.",
    },
    deliverables: [
      "A people record for members, volunteers or participants",
      "Event or programme registration, if that is the first need",
      "Donation records matched to a person or programme",
      "A simple report for the team, trustees or funders",
      "Access rules so a small team can run the system",
    ],
    technicalHeading: {
      eyebrow: "How the work usually fits together",
      prefix: "Simple screens,",
      accent: "with records kept apart.",
      lead: "The setup depends on the size of the team and the records already kept.",
    },
    technical: [
      {
        title: "A screen a small team can run",
        description:
          "The first version should cover the records that currently take the most admin time. Extra modules can wait until those screens are in use.",
      },
      {
        title: "Event sign-ups and other records",
        description:
          "Registration for an event or programme session can sit in the same system as people records, or start on its own. Clinic-style appointments and patient records are a different kind of work and should not be mixed in by default.",
      },
      {
        title: "Donations and programmes",
        description:
          "A donation is more useful when it can be matched to a person or a programme. Payment itself may stay with the tool the organisation already uses.",
      },
      {
        title: "Who can see personal details",
        description:
          "Volunteer, member and donor records are personal information. Access can follow the role, so a volunteer coordinator and a trustee do not automatically see the same detail.",
      },
    ],
    outcomes: [
      { value: "People", label: "Donors, members, and volunteers" },
      { value: "Programmes", label: "Events, records, and progress" },
      { value: "Reporting", label: "Donations and activity" },
    ],
    related: {
      lead: "Non-profit administration often needs a simple portal, event registration, or a clearer set of records. These pages cover those decisions.",
      links: [
        { label: "Web Development", to: "/solutions/$slug", slug: "web-development" },
        { label: "Healthcare administration", to: "/industries/$slug", slug: "healthcare" },
        { label: "Occasion", to: "/case-studies/$slug", slug: "occasion" },
      ],
    },
    faqHeading: {
      eyebrow: "FAQ",
      prefix: "Questions about non-profit",
      accent: "administration software.",
      lead: "What teams usually want to know before changing how people, events and donations are recorded.",
    },
    faqs: [
      {
        q: "Can a small team run this?",
        a: "That is the aim. The first version should cover the records that currently take the most admin time, on screens a small team can keep up to date.",
      },
      {
        q: "Can event sign-ups stay separate from other records?",
        a: "Yes. Event or programme registration can start on its own, or sit beside people records with clear access rules. Clinic-style appointments are a different kind of work.",
      },
      {
        q: "Is Occasion a non-profit system?",
        a: "No. Occasion is booking software for studios and event organisers. It is related here as an example of sign-ups, waitlists, payments and check-in. It is not a donor or volunteer system.",
      },
      {
        q: "Do we need to replace the payment tool we already use?",
        a: "Not necessarily. A donation or event payment can stay with the current tool if that still works. The software can keep the matching record.",
      },
    ],
    projects: {
      eyebrow: "Related work",
      prefix: "Sign-ups, waitlists",
      accent: "and check-in.",
      lead: "Occasion is in production for studios and event organisers. It shows event booking and check-in. It is not a non-profit, donor or clinic system.",
      slugs: ["occasion"],
    },
    ctaEyebrow: "Non-profit",
    ctaTitle: "Let's build tools that help your organisation focus on its work.",
    ctaLead:
      "A short note about people, programmes, events, donations or reporting is enough. We'll reply by email.",
  },
];
