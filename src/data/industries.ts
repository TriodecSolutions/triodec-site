export type Industry = {
  slug: string;
  title: string;
  /** Small label above the H1. */
  label: string;
  headlinePrefix: string;
  headlineAccent: string;
  /** Short line for menus, SEO, and search snippets. */
  short: string;
  /** Card copy on the industries overview. */
  card: string;
  long: string;
  overviewEyebrow: string;
  overviewTitlePrefix: string;
  overviewTitleAccent: string;
  overview: string[];
  challengesEyebrow: string;
  challengesTitlePrefix: string;
  challengesTitleAccent: string;
  challenges: string[];
  solutionsEyebrow: string;
  solutionsTitlePrefix: string;
  solutionsTitleAccent: string;
  solutions: string[];
  outcomes: { value: string; label: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
  regulations?: string[];
};

export const industries: Industry[] = [
  {
    slug: "industry-manufacturing",
    title: "Industry & Manufacturing",
    label: "Industry & Manufacturing",
    headlinePrefix: "Software that keeps manufacturing work",
    headlineAccent: "connected.",
    short: "Production, inventory, purchasing, and day-to-day operations.",
    card: "Connect production, inventory, purchasing and day-to-day operations with software built around your processes.",
    long:
      "Production, inventory, purchasing and people all need to work together. We build software that helps manufacturing teams manage these processes with a clearer view of what's happening across the business.",
    overviewEyebrow: "On the floor and in the office",
    overviewTitlePrefix: "Understanding the",
    overviewTitleAccent: "day-to-day work.",
    overview: [
      "Manufacturing involves more than getting products out of the door. Teams need to keep track of materials, production schedules, stock, suppliers, equipment and orders. When information is spread across spreadsheets and separate systems, it becomes harder to see what needs attention.",
      "A useful system follows the job from the first material order through to finished goods. Planners, stores, purchasing and the people on the floor should be looking at the same record, rather than rebuilding it in email.",
      "One related project is Business Matrix Solutions. Triodec built and improved My Business Portal for contractors, trades and service companies, so jobs, stock, schedules, estimates and invoices stay together. That is operations software for field teams. A plant can need similar connections between work, materials and purchasing, but that product is not a manufacturing system.",
    ],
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
    solutionsEyebrow: "What we can build",
    solutionsTitlePrefix: "Keeping work",
    solutionsTitleAccent: "on track.",
    solutions: [
      "Production planning and work orders for the office and the floor.",
      "Inventory and material tracking for stock that still needs ordering.",
      "Purchasing and supplier coordination, kept next to the work.",
      "Production progress and reporting, without rebuilding the numbers.",
      "Maintenance and quality checks recorded against the job or asset.",
    ],
    outcomes: [
      { value: "Production", label: "Planning, work orders, and progress" },
      { value: "Materials", label: "Stock, purchasing, and suppliers" },
      { value: "Quality", label: "Maintenance and checks" },
    ],
    ctaEyebrow: "Manufacturing",
    ctaTitle: "Let's make your manufacturing processes easier to manage.",
    ctaLead:
      "Tell us how production, materials and purchasing work today. A short note is enough, and we reply within a business day.",
  },
  {
    slug: "transportation-logistics",
    title: "Transportation & Logistics",
    label: "Transportation & Logistics",
    headlinePrefix: "Keep shipments, schedules and teams",
    headlineAccent: "moving together.",
    short: "Shipments, schedules, deliveries, and the teams coordinating them.",
    card: "Bring shipments, schedules, deliveries and teams together so everyone has a clearer view of the work.",
    long:
      "Logistics work involves many people, locations and moving parts. We build software that helps teams coordinate shipments, manage schedules, follow orders and keep everyone informed.",
    overviewEyebrow: "From order to delivery",
    overviewTitlePrefix: "Keeping shipments and teams",
    overviewTitleAccent: "in sync.",
    overview: [
      "From receiving an order to getting it delivered, logistics teams need accurate information at every stage. Dispatch, warehouse staff, drivers, customers and operations teams all depend on updates they can trust.",
      "The hard part is often the handoff. A schedule changes, the warehouse is working from yesterday's list, and the customer still has to call to find out where things stand. Software can give those people one place to check the shipment, the plan, and the latest status.",
    ],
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
    solutionsEyebrow: "Practical tools",
    solutionsTitlePrefix: "Keeping teams",
    solutionsTitleAccent: "in sync.",
    solutions: [
      "Shipment and order management, with a status people can read.",
      "Dispatch and delivery coordination when a plan changes.",
      "Warehouse and location records for the work at each site.",
      "Scheduling and updates for the people doing the work.",
      "Customer portals and connections to existing business systems.",
    ],
    outcomes: [
      { value: "Shipments", label: "Orders and delivery status" },
      { value: "Dispatch", label: "Schedules and coordination" },
      { value: "Locations", label: "Warehouse and site records" },
    ],
    ctaEyebrow: "Logistics",
    ctaTitle: "Let's make it easier to keep your operations in sync.",
    ctaLead:
      "A short note about dispatch, delivery status, warehouse handoffs or customer updates is enough. We reply within a business day.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    label: "Healthcare",
    headlinePrefix: "Software that makes healthcare administration",
    headlineAccent: "easier.",
    short: "Appointments, patient administration, billing, and staff workflows.",
    card: "Make appointments, patient administration and everyday healthcare workflows easier to manage.",
    long:
      "Healthcare teams have a lot to coordinate, from appointments and patient information to staff workflows and billing. We build applications that help bring these everyday processes together.",
    overviewEyebrow: "The admin side of care",
    overviewTitlePrefix: "Making patient administration",
    overviewTitleAccent: "easier.",
    overview: [
      "Running a healthcare service involves more than patient appointments. Teams also manage registrations, records, schedules, documents, payments and communication. These processes need to work together without making everyday tasks harder.",
      "The software on this page is administrative and operational. It covers booking, records, portals, billing and documents. It is separate from clinical decision-making tools or medical systems used for diagnosis and treatment.",
      "Patient information needs careful handling. Access can be limited to the people who need it, so staff only see the records their work requires.",
    ],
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
    solutionsEyebrow: "What we can build",
    solutionsTitlePrefix: "Appointments",
    solutionsTitleAccent: "and billing.",
    solutions: [
      "Appointment and booking management for staff and patients.",
      "Patient registration and administrative records for each visit.",
      "Patient and staff portals, with the right information for each group.",
      "Billing and payment workflows, without typing the visit again.",
      "Documents, reminders, and connections to existing systems.",
    ],
    outcomes: [
      { value: "Appointments", label: "Booking and schedules" },
      { value: "Records", label: "Registration and documents" },
      { value: "Billing", label: "Payments and follow-up" },
    ],
    ctaEyebrow: "Healthcare",
    ctaTitle: "Let's make everyday healthcare administration easier to manage.",
    ctaLead:
      "Tell us about registration, appointments, billing, documents or staff workflows. We reply within a business day.",
  },
  {
    slug: "banks-insurance",
    title: "Banks & Insurance",
    label: "Banks & Insurance",
    headlinePrefix: "Better-connected software for",
    headlineAccent: "financial services.",
    short: "Records, approvals, reporting, and internal financial workflows.",
    card: "Build practical applications for financial workflows, records, approvals, reporting and customer services.",
    long:
      "Financial services teams work with large amounts of information, documents, approvals and reporting. We build applications that help organise these workflows and make information easier to manage.",
    overviewEyebrow: "The work behind the service",
    overviewTitlePrefix: "Bringing information and approvals",
    overviewTitleAccent: "together.",
    overview: [
      "Behind every financial service are processes that need careful coordination. Teams manage customer information, documents, requests, approvals, reports and internal communication. The right applications can make these tasks easier to follow.",
      "This is supporting business software: internal tools, staff portals, document flows, reporting and customer-facing applications. It is not a replacement for a core banking platform or a core insurance system.",
      "Financial records are sensitive, so permissions and a clear history of changes matter. Staff should see the records their role requires, and a request should be easy to follow from start to finish.",
    ],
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
    solutionsEyebrow: "Supporting applications",
    solutionsTitlePrefix: "Records and",
    solutionsTitleAccent: "approvals.",
    solutions: [
      "Internal applications and portals for work that sits in email.",
      "Document and request management, with the file and its status together.",
      "Approval workflows, with a clear record of who signed off.",
      "Reporting drawn from the same records the team updates.",
      "Customer applications and connections to existing systems.",
    ],
    outcomes: [
      { value: "Records", label: "Documents and requests" },
      { value: "Approvals", label: "Who signed off, and when" },
      { value: "Reporting", label: "A shared view of status" },
    ],
    ctaEyebrow: "Financial services",
    ctaTitle: "Let's make financial workflows easier to manage.",
    ctaLead:
      "A short note about records, documents, approvals or reporting is enough. We reply within a business day.",
  },
  {
    slug: "consulting-providers",
    title: "Consulting Providers",
    label: "Consulting Providers",
    headlinePrefix: "Make client projects easier to",
    headlineAccent: "manage and deliver.",
    short: "Client projects, documents, deliverables, and team coordination.",
    card: "Help teams manage client projects, share information and keep work moving across different locations.",
    long:
      "Consulting work often happens across teams, clients and locations. We build software that helps people share information, coordinate projects, manage deliverables and stay up to date.",
    overviewEyebrow: "Client work",
    overviewTitlePrefix: "Making client work easier",
    overviewTitleAccent: "to coordinate.",
    overview: [
      "Consulting teams need to manage more than client conversations. They handle project documents, tasks, deadlines, approvals, updates and deliverables. When information lives in separate inboxes, drives and spreadsheets, keeping everyone on the same page takes extra effort.",
      "A client should be able to find the latest file and the current status without another email. The firm should be able to keep each client's work apart, and still see projects, time and billing in one view.",
    ],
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
    solutionsEyebrow: "What we can build",
    solutionsTitlePrefix: "Portals and",
    solutionsTitleAccent: "projects.",
    solutions: [
      "Client and project portals, so each client can check the work.",
      "Document sharing, with each client's files kept apart.",
      "Project and task tracking for people in the office or at the client.",
      "Deliverable and approval workflows, so drafts do not stall in email.",
      "Onboarding, timesheets, billing, and reporting kept with the project.",
    ],
    outcomes: [
      { value: "Clients", label: "Onboarding and portals" },
      { value: "Projects", label: "Tasks, files, and approvals" },
      { value: "Billing", label: "Time and invoices" },
    ],
    ctaEyebrow: "Consulting",
    ctaTitle: "Give your team and clients a clearer way to work together.",
    ctaLead:
      "Tell us how client projects, files and approvals move today. We reply within a business day.",
  },
  {
    slug: "non-profit",
    title: "Non-Profit",
    label: "Non-Profit",
    headlinePrefix: "Practical software for organisations",
    headlineAccent: "doing meaningful work.",
    short: "People, volunteers, programmes, events, donors, and reporting.",
    card: "Give your organisation better ways to manage people, volunteers, programmes, events and everyday activities.",
    long:
      "Non-profit organisations manage people, programmes, volunteers, events, donors and day-to-day responsibilities. We build software that helps bring these activities together and gives teams more time to focus on their work.",
    overviewEyebrow: "The work behind the mission",
    overviewTitlePrefix: "Making more time for the work",
    overviewTitleAccent: "that matters.",
    overview: [
      "Every organisation has its own way of working. Some coordinate volunteers and events, others manage memberships, donations, programmes or the people they support. The systems behind this work should make things simpler, not add another layer of administration.",
      "That might mean a registration flow for a community event, a clearer volunteer rota, or a record that ties a donation to the programme it supports. The software should follow the organisation, rather than asking every team to work the same way.",
    ],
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
    solutionsEyebrow: "What we can build",
    solutionsTitlePrefix: "People and",
    solutionsTitleAccent: "programmes.",
    solutions: [
      "Volunteer and member management, with a simple screen for the team.",
      "Donor and donation records, matched to a person or a programme.",
      "Programme and event coordination, including who is involved.",
      "Registration and booking for events, sessions, or appointments.",
      "Participant records and reporting for the team, trustees, or funders.",
    ],
    outcomes: [
      { value: "People", label: "Donors, members, and volunteers" },
      { value: "Programmes", label: "Events, records, and progress" },
      { value: "Reporting", label: "Donations and activity" },
    ],
    ctaEyebrow: "Non-profit",
    ctaTitle: "Let's build tools that help your organisation focus on its work.",
    ctaLead:
      "A short note about people, programmes, events, donations or reporting is enough. We reply within a business day.",
  },
];
