export type Industry = {
  slug: string;
  title: string;
  titlePrefix: string;
  titleAccent: string;
  short: string;
  long: string;
  overview: string[];
  challenges: string[];
  solutions: string[];
  /** Lightweight signals to add SEO depth */
  outcomes: { value: string; label: string }[];
  regulations?: string[];
};

export const industries: Industry[] = [
  {
    slug: "industry-manufacturing",
    title: "Industry & Manufacturing",
    titlePrefix: "Industry &",
    titleAccent: "Manufacturing",
    short: "Software for jobs, stock, and purchasing.",
    long:
      "Jobs, stock, and purchasing for a team that already runs sites and work orders. The same kind of software as Business Matrix Solutions.",
    overview: [
      "A plant or a field team already has jobs, parts, and purchase orders. The software has to follow that work.",
      "We can build the same kind of system Business Matrix Solutions covers: sites, work orders, schedules, stock, estimates, and invoices.",
      "The page stays on that work: jobs, parts, and purchase orders for a team that already runs them.",
    ],
    challenges: [
      "Jobs and parts kept in spreadsheets, or in a system the team cannot share",
      "Stock that does not match what is actually on site",
      "Purchase orders that sit in email",
      "Schedules the people on site cannot see",
      "Reports that still have to be pulled together by hand",
    ],
    solutions: [
      "A record of sites, jobs, and tasks",
      "Stock and a parts list the team can trust",
      "Purchase orders, vendors, and products in one place",
      "Schedules and a calendar the field team can open",
      "Estimates, customers, and accounts next to the job",
    ],
    outcomes: [
      { value: "Jobs", label: "Sites, work orders, and tasks" },
      { value: "Stock", label: "Parts and products" },
      { value: "Buying", label: "Purchase orders and vendors" },
    ],
  },
  {
    slug: "transportation-logistics",
    title: "Transportation & Logistics",
    titlePrefix: "Transportation &",
    titleAccent: "Logistics",
    short: "Software for sites, schedules, and orders.",
    long:
      "Sites, schedules, and orders for a team that already moves work between places. This is operations software.",
    overview: [
      "A logistics team already has sites, a schedule, and orders. The software has to show that work in one place.",
      "This page covers sites, schedules, and orders.",
      "A person can see what is due, where the work sits, and the status of an order.",
    ],
    challenges: [
      "Sites and orders kept in different tools",
      "Schedules that change and do not reach the people doing the work",
      "No single place to see what is due today",
      "Customers asking where an order stands",
      "The same details typed in more than once",
    ],
    solutions: [
      "A list of sites and the work at each one",
      "Schedules the team can update",
      "Orders, with a status a person can read",
      "A simple view of what is due",
      "Notes the next person on the job can see",
    ],
    outcomes: [
      { value: "Sites", label: "Places and the work at each one" },
      { value: "Schedules", label: "What is due, and when" },
      { value: "Orders", label: "Status a person can read" },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    titlePrefix: "",
    titleAccent: "Healthcare",
    short: "A portal, bookings, and billing a health team can use.",
    long:
      "The same kind of portal, booking, and billing software, for a health team that already runs appointments and invoices.",
    overview: [
      "A clinic or a health team already books people, keeps a record, and sends a bill. The software can follow that work.",
      "A health team can use the same kind of portal, bookings, and billing.",
      "The record shows who booked, what was ordered, and what was billed.",
    ],
    challenges: [
      "Appointments kept in a calendar the team cannot share",
      "People and visit details split across tools",
      "Bills typed again after the visit",
      "A small team with little time for a new system",
      "A review the organisation may have to pass",
    ],
    solutions: [
      "A portal the team and the person booking can use",
      "Bookings and time slots",
      "Invoices and payments",
      "Email or text messages the team already sends",
      "A clear record of who booked, what was ordered, and what was billed",
    ],
    outcomes: [
      { value: "Portal", label: "For the team and the person booking" },
      { value: "Bookings", label: "Appointments and time slots" },
      { value: "Billing", label: "Invoices and payments" },
    ],
  },
  {
    slug: "banks-insurance",
    title: "Banks & Insurance",
    titlePrefix: "Banks &",
    titleAccent: "Insurance",
    short: "Business software that has to pass a review.",
    long:
      "Records, reports, and a portal for a bank, broker, or insurer. Written so a review can see what the system does.",
    overview: [
      "A bank or an insurer already keeps records, takes payments, and has to show that work to a reviewer.",
      "The software is accounts, invoices, and a portal, written so a review can see what the system does.",
      "Staff get a clear record of payments, and a report a reviewer can read.",
    ],
    challenges: [
      "Records a reviewer will ask to see",
      "A process that has to be written down",
      "Payments and invoices that have to match",
      "Staff who need a portal, not a new core system",
      "A review that asks what the software does and who can open it",
    ],
    solutions: [
      "Accounts, invoices, and a clear record of payments",
      "A portal for staff",
      "Reports a reviewer can read",
      "Access limited to the people who need it",
      "Notes on how the system is run, written with the team",
    ],
    outcomes: [
      { value: "Records", label: "Accounts, invoices, and payments" },
      { value: "Review", label: "A clear note of what the system does" },
      { value: "Reports", label: "What a reviewer can read" },
    ],
  },
  {
    slug: "consulting-providers",
    title: "Consulting Providers",
    titlePrefix: "Consulting",
    titleAccent: "Providers",
    short: "A client portal for a firm whose people work at the client.",
    long:
      "A portal where a firm can share files and updates with a client. The people are often at the client, not in one office.",
    overview: [
      "A consulting firm already has clients, files, and updates that have to be shared.",
      "A client portal fits that work. The client can see what was shared, and the firm can keep each client's files apart.",
      "Each client sees only their own files and updates.",
    ],
    challenges: [
      "Client files sitting in inboxes and personal drives",
      "Clients who should not see each other's files",
      "Updates that get lost in email",
      "No single place the client can check",
      "The same questions answered again by email",
    ],
    solutions: [
      "A client portal",
      "A place for the files shared with that client",
      "Updates the client can read",
      "Access limited to that client",
      "A simple record of what was sent",
    ],
    outcomes: [
      { value: "Portal", label: "A place the client can open" },
      { value: "Files", label: "Shared with that client only" },
      { value: "Access", label: "Limited to the right people" },
    ],
  },
  {
    slug: "non-profit",
    title: "Non-Profit",
    titlePrefix: "",
    titleAccent: "Non-Profit",
    short: "A simple portal, bookings, and billing for a small organisation.",
    long:
      "A small organisation can use a simple portal, bookings, and billing. The same kind of software as a business that already runs.",
    overview: [
      "A small organisation already has people to book, events to run, and bills to send.",
      "A simple portal, bookings, and billing can cover that work.",
      "A small team can run the screen: who signed up, what is booked, and what was billed.",
    ],
    challenges: [
      "People and events tracked in a spreadsheet",
      "Bookings that come in by email",
      "Bills and payments that are hard to match",
      "Volunteers who need a simple screen",
      "A small team that cannot run a large system",
    ],
    solutions: [
      "A simple portal",
      "Bookings for events or appointments",
      "Billing and a record of payments",
      "A list of people and what they signed up for",
      "A screen a small team can run",
    ],
    outcomes: [
      { value: "Portal", label: "A simple place to start" },
      { value: "Bookings", label: "Events and appointments" },
      { value: "Billing", label: "Invoices and payments" },
    ],
  },
];
