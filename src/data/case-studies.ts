export type CaseStudyFeature = {
  title: string;
  description: string;
};

export type CaseStudyStep = {
  title: string;
  description: string;
};

export type CaseStudySection = {
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  features?: CaseStudyFeature[];
  steps?: CaseStudyStep[];
  /** Short problem points for the challenge section. Each one names the work that answers it. */
  problemsTitle?: string;
  problems?: CaseStudyFeature[];
};

export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  headline: string;
  excerpt: string;
  description: string;
  client: string;
  industry: string;
  duration: string;
  cover: string;
  /** Short labels such as Ongoing, shown on the card and the page. */
  tags?: string[];
  coverAlt?: string;
  coverCaption?: string;
  bullets: string[];
  challengeEyebrow: string;
  challengeTitle: string;
  challenge: string;
  workEyebrow: string;
  workTitle: string;
  solution: string;
  featuresEyebrow: string;
  featuresTitle: string;
  /** Product capabilities, shown under the metric row when present. */
  highlights?: string[];
  engineeringEyebrow: string;
  engineeringTitle: string;
  engineeringLead: string;
  /** Extra screenshots, shown after the situation and the work. */
  figures?: { src: string; alt: string; caption: string }[];
  results: { metric: string; label: string }[];
  outcomes: string[];
  sections: CaseStudySection[];
  quote?: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bms-portal",
    category: "Operations",
    title: "Business Matrix Solutions",
    headline: "One place to manage jobs, teams, schedules and invoices.",
    excerpt:
      "My Business Portal for contractors, trades and service businesses. Jobs, teams, schedules, inventory, estimates and invoices stay in one place.",
    description:
      "Business Matrix Solutions builds My Business Portal for contractors, trades and service businesses. It brings jobs, schedules, teams, inventory, estimates and invoices into one place, so office staff and field teams can work from the same information.",
    client: "Contractors and trades",
    industry: "Trade and service",
    duration: "In production",
    cover: "/case-studies/business-matrix-solutions.jpg",
    coverAlt: "My Business Portal on a phone, tablet, laptop, and desktop",
    coverCaption: "The same portal is used in the office and on the job, across desktop, tablet and phone.",
    bullets: ["Jobs, crew, and calendar", "Estimates, invoices, and stock"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Keeping office and field work connected",
    challenge:
      "Office staff and field teams often end up working from different records. A job might sit in one place, the schedule in another, the parts list in a spreadsheet and the invoice in email.",
    workEyebrow: "Our work",
    workTitle: "Bringing the job and its details together",
    solution:
      "We built and improved My Business Portal so the job, the crew, the schedule, the stock, the estimate and the invoice stay together.",
    featuresEyebrow: "Product features",
    featuresTitle: "What teams can manage in the portal",
    highlights: [
      "A dashboard for the tasks, priorities and progress on the jobs in front of the team",
      "A live view of who is working, what they are on and when it is due",
      "Assigning jobs, setting priorities and following the crew from one place",
      "Inventory and orders, so the next job is not waiting on a missing part",
      "Estimates a customer can read, then invoices and payment tracking on the same account",
    ],
    figures: [
      {
        src: "/case-studies/my-business-portal.jpg",
        alt: "Field work from My Business Portal: wiring, a cut, a roof, and a crew on a house",
        caption: "Work from the job is kept with the same record the office uses.",
      },
    ],
    results: [
      { metric: "Jobs", label: "Tasks and crew" },
      { metric: "Schedule", label: "Calendar and deadlines" },
      { metric: "Bills", label: "Estimates and invoices" },
      { metric: "Stock", label: "Inventory and orders" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "How we strengthened the platform",
    engineeringLead:
      "Alongside the screens people use each day, we improved how the portal is structured, stored and secured.",
    outcomes: [
      "A clearer product structure so office and field workflows sit in one place",
      "Architecture updates that make new modules easier to add without breaking the job record",
      "Database improvements for sites, work orders, stock and purchasing",
      "Stronger access controls around accounts, files and purchasing data",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "A portal for the work contractors already run",
        paragraphs: [
          "My Business Portal is job management software for contractors, tradespeople and service businesses. Business Matrix Solutions builds the product. Triodec built and improved the portal so the office and the people on site can work from the same job record.",
          "A contractor has to keep several things moving at once. There is a customer, a job or work order, a crew, a calendar, materials, an estimate and, later, an invoice. Those details only help if they stay connected. If the schedule lives in one tool and the parts list lives in another, the person sending someone to site and the person billing the customer are not looking at the same information.",
          "The portal is used in the office and on the job. The same record opens on a desktop, a tablet or a phone. Contractors do not all run the same process, so the product has to cover the shared work without assuming every business handles jobs in an identical way.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "The challenge of coordinating field and office work",
        paragraphs: [
          "On a contracting job, the office and the site each know part of the story. The office has the customer, the dates and the price. The crew knows what has been done and what is still missing. When the job, the schedule, the parts list and the invoice sit in different places, each side has to check with the other before it can act.",
          "The gaps may look small, but they become daily problems. A crew can be assigned before anyone sees that a part is missing. Work can be finished on site without the estimate and the invoice staying on the same account. Someone then has to reconstruct the job from calls, texts and spreadsheets, and the customer waits while that happens.",
          "The product had its own constraint. Contractors do not all run their work the same way, and the portal already holds jobs, stock and invoices. It had to support more of that work without disturbing the job record everyone depends on.",
        ],
        problemsTitle: "What the portal had to solve",
        problems: [
          {
            title: "The office and the site see different versions of a job",
            description:
              "Progress, deadlines and crew details are hard to trust when each side keeps its own list. The portal gives both the same job record, on a desktop, a tablet or a phone.",
          },
          {
            title: "A missing part is noticed too late",
            description:
              "If stock is tracked away from the job, the shortage may only show up when the crew needs the part. In the portal, inventory and orders sit beside the work.",
          },
          {
            title: "Billing loses touch with the work",
            description:
              "An estimate, an invoice and a payment can easily end up in separate threads. The portal keeps all three on the customer's account.",
          },
          {
            title: "New modules can put existing records at risk",
            description:
              "A portal that holds live jobs has to grow carefully. We updated the architecture and the database so modules are easier to add without breaking the job record.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Office staff, field teams and the customer record",
        paragraphs: [
          "The people using the portal are not all doing the same job. Office staff assign work, watch the calendar and follow invoices. People in the field need the job, the deadline and the crew details while they are away from the desk. The customer sits on the same account as the estimate, the invoice and the payment.",
          "The dashboard is the starting point for the office. It shows the tasks, priorities and progress on the jobs in front of the team. A live view shows who is working, what they are on and when it is due. From there, a job can be assigned, a priority set and the crew followed from one place.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Managing a job from planning to completion",
        paragraphs: [
          "We built and improved the portal so the job stays at the centre. Tasks, the crew, the calendar, customers, inventory, estimates and invoices share one record. Accounting, the calendar, customers, inventory and the work itself sit in the same portal, rather than in a second tool for each.",
          "A job can be assigned, given a deadline and followed while the crew is on it. Inventory and orders sit next to that work, so the next job is less likely to wait on a missing part. An estimate goes to the customer. The invoice and the payment stay on the same account. The product is in production.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Keeping teams, materials and schedules connected",
        features: [
          {
            title: "Jobs, work orders and the crew",
            description:
              "Teams can create and follow the work, assign it to the relevant people and see progress from the dashboard. The live view shows who is working, what they are on and when it is due, so the office is not relying on a separate list to know where a job stands.",
          },
          {
            title: "Calendar, scheduling and dispatch",
            description:
              "The calendar holds the schedule and the deadlines. Dispatch sits with that schedule, so the people going to a job and the people planning the week are looking at the same dates.",
          },
          {
            title: "Customers and employees",
            description:
              "Customer records stay with the work. Employee details sit with the jobs those people are assigned to, which is what lets the office follow a crew without keeping a separate staff list for every job.",
          },
          {
            title: "Inventory, orders and purchasing",
            description:
              "Inventory and orders are part of the same portal as the job. The point is practical: the next piece of work should not stall because the parts list and the job record have drifted apart. Purchasing data is also covered by the access controls around the platform.",
          },
          {
            title: "Estimates, invoices and accounting",
            description:
              "An estimate can go to the customer in a form they can read. The invoice and payment tracking stay on that same account, and accounting sits with the rest of the portal. That is how the operational side of the job stays connected to the financial side.",
          },
          {
            title: "The same record on more than one device",
            description:
              "The portal opens on a desktop, a tablet or a phone. Office staff and people on site can use the same record, which is the point of keeping the job in one place.",
          },
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The engineering behind My Business Portal",
        paragraphs: [
          "The product work sat alongside engineering work on the platform itself. We improved the product structure so office and field workflows sit in one place. Architecture updates made it easier to add new modules without breaking the job record, which matters when a portal already holds jobs, stock and invoices.",
          "Database work covered sites, work orders, stock and purchasing, and common job and inventory lookups were optimised so those everyday searches stay responsive. Access controls and security around accounts, files and purchasing data were strengthened. Code cleanup and steadier releases supported day-to-day portal use.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "Product work and platform improvements",
        paragraphs: [
          "On the product side, teams can manage jobs, crews, calendars, inventory, estimates and invoices in one portal, on the devices they already use. On the engineering side, Triodec improved the structure, the database, the release process and the access controls around the records the business depends on.",
          "My Business Portal is in production. Contractors do not all use every module in the same way, and the portal is built around the jobs, crews, stock and invoices those businesses already manage.",
        ],
      },
    ],
  },
  {
    slug: "occasion",
    category: "Bookings",
    title: "Occasion",
    headline: "One booking platform for classes, workshops and events.",
    excerpt:
      "Booking software for studios and event organisers. Classes, workshops, camps and private events stay on one calendar, with waitlists, payments and check-in.",
    description:
      "Occasion helps studios and event organisers manage bookings from one place. Hosts can schedule classes, workshops, camps and private events, while guests can book online or through the front desk. Calendars, payments, waitlists and check-ins stay connected.",
    client: "Studios and event hosts",
    industry: "Classes and events",
    duration: "In production",
    cover: "/case-studies/occasion.jpg",
    coverAlt: "Occasion, the booking platform for classes, workshops, and events",
    coverCaption: "One-time sessions, a series, a drop-in or a private event can sit on the same calendar.",
    bullets: ["Classes, series, and drop-ins", "Waitlist and check-in"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Managing bookings across different channels",
    challenge:
      "A studio can sell a class, keep a waitlist in a text thread and take the payment somewhere else. The person at the desk and the person booking online are then not looking at the same seats.",
    workEyebrow: "Our work",
    workTitle: "Connecting the booking journey",
    solution:
      "We built and improved Occasion so the listing, the calendar and the guest stay together.",
    featuresEyebrow: "Product features",
    featuresTitle: "Everything involved in a booking",
    highlights: [
      "A calendar the host can brand and embed on their own site",
      "One-time sessions, multi-week series, camps, drop-ins and private events",
      "A waitlist that tells the next person when a seat opens",
      "Payment through Square or Stripe",
    ],
    results: [
      { metric: "Classes", label: "Sessions, series, drop-ins" },
      { metric: "Calendar", label: "Embedded on the site" },
      { metric: "Seats", label: "Waitlist and check-in" },
      { metric: "Pay", label: "Coupons and gift cards" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Making bookings, payments and reminders work together",
    engineeringLead:
      "The booking screens depend on the listings, orders, payments and reminders staying connected behind the scenes.",
    outcomes: [
      "A clearer structure for listings, calendars, orders and gift cards",
      "Architecture work so booking, payment and reminders stay connected",
      "Database changes that keep orders, customers, credits and gift cards aligned",
      "Stronger security around payments, customer data and account access",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Booking software for studios and event organisers",
        paragraphs: [
          "Occasion is booking software for businesses that run classes, workshops and events. A host can set up a one-time session, a multi-week series, a camp, a drop-in or a private event. Guests can book online, by phone or at the front desk. Triodec built and improved the platform so the listing, the calendar and the guest stay together.",
          "The product is used by two groups of people. Hosts need to publish what is on offer, see who has booked and run the session. Guests need a clear way to find a class or event, book a seat, pay and check in. Occasion is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Managing different types of events",
        paragraphs: [
          "A studio rarely sells only one kind of booking. A one-off workshop, a weekly class, a camp and a private event do not behave the same way, but they still draw on the same seats, the same calendar and the same customer records.",
          "When bookings are taken in different places, the desk and the website can disagree about who has a seat. A guest who books by phone may not appear in the online count, so the same place can be promised twice. The host then has to sort it out, and a guest may be the first to find out.",
          "The booking is not the end of it either. Waitlists, payments, coupons, gift cards, reminders and check-in all depend on the same listing. The need was to keep that whole journey on one calendar, for hosts running the session as well as guests trying to book it.",
        ],
        problemsTitle: "Where a booking can go wrong",
        problems: [
          {
            title: "The same seat can be sold twice",
            description:
              "Separate lists for online, phone and front desk bookings do not share a seat count. Occasion puts all three on one calendar.",
          },
          {
            title: "A cancelled seat goes unused",
            description:
              "When a sold-out class has a cancellation, someone has to remember who was waiting. The waitlist tells the next person when a seat opens.",
          },
          {
            title: "Payments have to be matched to bookings",
            description:
              "If the money is taken elsewhere, the host has to work out which booking it belongs to. Square or Stripe payments, coupons and gift cards stay with the order.",
          },
          {
            title: "Each format needs its own arrangement",
            description:
              "A series, a camp and a drop-in follow different rules. Hosts can set them up on the same platform, without a separate booking tool for each.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "From browsing to a confirmed booking",
        paragraphs: [
          "A host starts by creating the listing and putting it on a calendar that can be branded and embedded on their own site. Guests can then book from that site. The same calendar also takes bookings made by phone or at the front desk, so a walk-in and an online booking do not become two separate lists.",
          "For the guest, the path is straightforward. They find the class or event, check that a seat is available, book, pay and receive a confirmation. A reminder follows, and a note can go out after the class. If they leave without booking, a follow-up note can still reach them. On the day, they check in from a link on a phone or a tablet, without a separate login.",
        ],
        steps: [
          {
            title: "The host publishes the listing",
            description:
              "The host sets up the session, series, camp, drop-in or private event and places it on a calendar guests can open from the host's own site.",
          },
          {
            title: "The guest books a seat",
            description:
              "The guest books online, by phone or at the front desk. Those bookings land on the same calendar, so the remaining seats stay in one place.",
          },
          {
            title: "Checkout and payment",
            description:
              "Checkout can carry the host's logo and colours. A coupon or a gift card can be applied, and payment can run through Square or Stripe.",
          },
          {
            title: "Reminders and check-in",
            description:
              "Confirmation, a reminder and a note after class go out on their own. Guests check in from a link, and the host can keep a roster of the people on the class.",
          },
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Tools for the people running the events",
        paragraphs: [
          "We built and improved Occasion so hosts can run the listing and guests can complete the booking without the details splitting across tools. Hosts manage customer records and rosters, and they can send a text or email to the people on a class. A sold-out class can hold a waitlist and offer the seat when one opens.",
          "The different booking models stay on the same platform. A one-time session is a single date. A multi-week series or a camp covers more than one date. A drop-in lets someone join a session without committing to the whole series. A private event can be booked without treating it as a public class. The calendar is what holds those formats together.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Payments, reminders and check-ins",
        features: [
          {
            title: "A branded calendar on the host's site",
            description:
              "Hosts can brand the calendar and embed it on their own website. Guests book from the place they already visit, and the booking still lands on the host's calendar.",
          },
          {
            title: "More than one kind of listing",
            description:
              "The platform supports one-time sessions, multi-week series, camps, drop-ins and private events. Hosts do not need a separate booking tool for each format.",
          },
          {
            title: "Waitlists for sold-out classes",
            description:
              "When a class is full, the waitlist holds the next people in line and tells the next person when a seat opens. That keeps a cancellation from becoming a seat nobody hears about.",
          },
          {
            title: "Checkout, coupons and gift cards",
            description:
              "Checkout can use the host's logo and colours. Coupons and gift cards can be applied at that point, so a discount or a prepaid card stays part of the same order.",
          },
          {
            title: "Square or Stripe",
            description:
              "Payment can run through Square or Stripe. The booking and the payment stay connected, which is what lets the host see a confirmed seat rather than a booking that still has to be matched to a payment elsewhere.",
          },
          {
            title: "Messages, rosters and check-in",
            description:
              "Guests receive a confirmation, a reminder and a follow-up. Hosts can keep customer records and rosters, and message the people on a class by text or email. Check-in works from a link on a phone or a tablet.",
          },
        ],
      },
      {
        eyebrow: "Connecting the systems behind the workflow",
        title: "How payments sit inside the booking",
        paragraphs: [
          "Square and Stripe are the payment options named for Occasion. The guest pays during checkout, and that payment belongs to the booking on the calendar. Coupons and gift cards are applied in the same checkout, so the order, the customer and any remaining credit stay aligned.",
          "Once the guest pays, the booking, the payment and the later reminders stay connected to the same listing.",
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The engineering behind the booking experience",
        paragraphs: [
          "The screens hosts and guests use depend on listings, calendars, orders and gift cards staying in a clear structure. Architecture work kept booking, payment and reminders connected. Code improvements covered host setup and guest checkout.",
          "Database changes kept orders, customers, credits and gift cards aligned, and common booking and check-in lookups were optimised for busy periods. Security around payments, customer data and account access was strengthened.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "A booking platform that is already in use",
        paragraphs: [
          "Hosts can publish different kinds of classes and events, take bookings from more than one channel, manage waitlists and check guests in. Guests can book, pay and receive the messages that belong to that booking. Triodec's engineering work kept those pieces connected in the application, the database and the payment path.",
          "Occasion is in production.",
        ],
      },
    ],
  },
  {
    slug: "ar-workflow",
    category: "Billing",
    title: "AR Workflow",
    headline: "Helping contractors follow up on unpaid invoices.",
    excerpt:
      "Accounts receivable follow-up for contractors on QuickBooks Online. Reminders can go by email, text or voicemail, and the customer can pay from the message.",
    description:
      "AR Workflow helps contractors using QuickBooks Online manage outstanding invoice follow-ups. Businesses choose which invoices to follow up on and set the communication schedule. Routine reminders can go by email, text or voicemail, while AI drafts replies for the team to review before sending.",
    client: "Contractors on QuickBooks",
    industry: "Accounts receivable",
    duration: "In production",
    cover: "/case-studies/ar-workflow.jpg",
    coverAlt: "AR Workflow following up on a past-due invoice by email, text, and voicemail",
    coverCaption: "Email, text and voicemail follow the schedule the business sets, with QuickBooks still keeping the books.",
    bullets: ["Email, text, and voicemail", "QuickBooks and payment links"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Following up on invoices takes time",
    challenge:
      "The job is done, and the invoice is still open. Someone has to remember the email, the text and the call, then remember again the next week.",
    workEyebrow: "Our work",
    workTitle: "Bringing reminders, replies and payments together",
    solution:
      "The business connects QuickBooks Online, picks the invoices, and sets the channels, the tone and how often a customer hears from them.",
    featuresEyebrow: "Product features",
    featuresTitle: "How AR Workflow handles follow-ups",
    highlights: [
      "Connect QuickBooks Online and bring open invoices in without typing them again",
      "Personalised email and text on that schedule, with a payment link on the message",
      "When a customer replies, AI drafts the answer and the team approves it before it sends",
      "Card or ACH payment from the message, then the balance syncs back to QuickBooks",
    ],
    results: [
      { metric: "Email", label: "A reminder they can open" },
      { metric: "Text", label: "A short note, on schedule" },
      { metric: "Voice", label: "A voicemail, no one dials" },
      { metric: "Books", label: "QuickBooks stays current" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Consolidating the platform and payment workflows",
    engineeringLead:
      "The product work sat alongside a technical consolidation, so billing, payments and QuickBooks sync could run in one application.",
    outcomes: [
      "Platform consolidation from a Node.js codebase into a unified Rails application",
      "Merger of two standalone Rails payment repositories into the parent billing platform",
      "Database redesign for invoice lists, payment history and sync reliability",
      "Stronger security around payment credentials, financial data and account access",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Accounts receivable, in everyday terms",
        paragraphs: [
          "Accounts receivable is the money customers still owe after the work has been done and the invoice has been sent. For a contractor, that often means a finished job and an open balance. AR Workflow helps businesses that already keep their books in QuickBooks Online follow up on those outstanding invoices.",
          "The product is for the office team that has to chase payment, and for the customer who needs a clear reminder and a way to pay. Triodec worked on the product and consolidated the application so follow-up, payment and QuickBooks sync could run in one codebase. AR Workflow is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Why invoice follow-ups need a consistent process",
        paragraphs: [
          "Following up on unpaid invoices is repetitive and easy to postpone. Someone has to remember the email, the text and the call, then remember again the next week. When the office is busy, the follow-up slips, and the books get updated later. The work is finished, but the business is still waiting for the money.",
          "Sending more reminders is not the full answer. Not every open invoice should be treated the same way. A dispute, a missed promise to pay, or an account that needs a real conversation still needs a person. The product had to take on the routine follow-up without taking those decisions away from the team.",
          "There was also a technical problem behind the product. Application logic sat in a Node.js repository alongside a Rails application, and two payment services lived in their own repositories. Follow-up, payment and QuickBooks sync depend on one another, and they were harder to keep together while those pieces sat apart.",
        ],
        problemsTitle: "What needed to change",
        problems: [
          {
            title: "Follow-up depends on someone remembering",
            description:
              "A busy week is enough for a reminder to be missed. Email, text and voicemail reminders go out on the schedule the business sets.",
          },
          {
            title: "Some accounts need more care than a reminder",
            description:
              "The team chooses which invoices to follow up on. Disputes and missed promises are flagged, and an AI-drafted reply waits for approval before it is sent.",
          },
          {
            title: "Paying and updating the books are separate tasks",
            description:
              "A reminder without a way to pay leads to another conversation. The message carries a card or ACH link, and the payment syncs back to QuickBooks.",
          },
          {
            title: "One product was spread across several codebases",
            description:
              "We moved the Node.js logic and both payment services into a single Rails application, and redesigned the database for invoice lists, payment history and sync reliability.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Connecting QuickBooks with follow-up workflows",
        paragraphs: [
          "The business connects QuickBooks Online and brings open invoices in without typing them again. QuickBooks remains the books. AR Workflow uses the invoice information for the follow-up, then sends payment updates back so the balance stays in step.",
          "The office chooses the invoices, the contacts, the channels, the tone and how often customers hear from them. A business can start with one invoice, and a workflow can be paused or stopped at any time. That keeps the follow-up under the business's control rather than running as an unattended chase of every account.",
        ],
        steps: [
          {
            title: "Connect QuickBooks Online",
            description:
              "Open invoices come in from QuickBooks Online, so the follow-up starts from the records the business already keeps.",
          },
          {
            title: "Choose the invoices and the schedule",
            description:
              "The team picks which invoices to follow up on, who to contact, which channels to use, the tone of the messages and how often a customer hears from them.",
          },
          {
            title: "Send the routine reminders",
            description:
              "Email and text can go out on that schedule, with a payment link on the message. A routine reminder can also be delivered as a voicemail, without anyone placing a live call.",
          },
          {
            title: "Review replies and take payment",
            description:
              "When a customer replies, AI drafts the answer and the team approves it before it is sent. The customer can pay by card or ACH from the message, and the payment syncs back to QuickBooks.",
          },
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Automating routine reminders",
        paragraphs: [
          "Routine follow-up can go by email, text or voicemail. The email and text are personalised and sent on the schedule the business sets. The voicemail is a delivered reminder, not a live phone call. Each of those messages can carry a payment link, so the customer can act on the reminder without waiting for a separate invoice conversation.",
          "For a contractor, the daily process is straightforward: choose the invoices, set the rules, let the routine reminders go out, and keep a person on the replies and exceptions.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Keeping people involved in AI-assisted communication",
        features: [
          {
            title: "Invoice selection and communication rules",
            description:
              "The business chooses which invoices need attention and sets the channels, tone and timing. Follow-up is not applied blindly to every account.",
          },
          {
            title: "Email, text and voicemail",
            description:
              "A customer can receive a reminder they can open, a short text on the schedule, or a delivered voicemail. The voicemail is not a live call, and a person can still speak with the customer when the account needs it.",
          },
          {
            title: "AI-drafted replies, approved by the team",
            description:
              "When a customer replies, AI drafts the answer. The team reviews and approves that draft before it is sent. AI does not send an unapproved reply, and it does not decide on its own how a payment dispute should be settled.",
          },
          {
            title: "Flags for disputes and missed payments",
            description:
              "Disputes, a missed promise to pay, and an account that needs a real call are flagged so they rise to the top. Those cases stay with a person.",
          },
          {
            title: "Card or ACH payment from the message",
            description:
              "The customer can pay by card or ACH from the message. After payment, the balance syncs back to QuickBooks so the books and the follow-up stay aligned.",
          },
          {
            title: "Start small, pause or stop",
            description:
              "A business can start with one invoice. A workflow can be paused or stopped at any time, which matters when a customer has already paid or the office needs to take over the conversation.",
          },
        ],
      },
      {
        eyebrow: "Connecting the systems behind the workflow",
        title: "Connecting payment updates with invoice records",
        paragraphs: [
          "QuickBooks Online is the accounting system. AR Workflow brings open invoices in from that connection and later syncs the payment back. The customer does not need a separate payment conversation if the reminder already includes a card or ACH link.",
          "Invoices come in from QuickBooks, reminders go out on the chosen schedule, a customer can pay from the message, and the payment syncs back to the books.",
        ],
      },
      {
        eyebrow: "The engineering decisions behind the work",
        title: "Consolidating the application architecture",
        paragraphs: [
          "AR Workflow previously had application logic in a Node.js repository, alongside a Rails application, and two payment services lived in their own repositories. Follow-up, payment and QuickBooks sync were harder to keep together while those pieces sat apart.",
          "We consolidated the product onto a single Rails platform. Application logic moved from the earlier Node.js repository into Rails, and the two payment services came into the parent application. After that, follow-up, payment and QuickBooks sync could run in one codebase. The data model around billing, payments and customer accounts was hardened, and the database was redesigned for invoice lists, payment history and sync reliability. Security around payment credentials, financial data and account access was strengthened.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "A follow-up product, and a single application behind it",
        paragraphs: [
          "On the product side, a contractor can connect QuickBooks Online, choose invoices, send routine reminders, review AI-drafted replies and take card or ACH payment from the message. On the engineering side, Triodec brought the earlier Node.js logic and the two payment services into one Rails application.",
          "AR Workflow is in production. Routine reminders can go out on a schedule, while replies, disputes and accounts that need a call stay with the team.",
        ],
      },
    ],
  },
  {
    slug: "f2f",
    category: "Conferences",
    title: "Face to Face",
    headline: "A conference booking platform built around sessions, speakers and attendees.",
    excerpt:
      "Conference registration for sessions, speakers and add-ons. Each organisation has its own admin panel, and attendees pay at checkout.",
    description:
      "Face to Face helps conference organisers manage their event registration in one place. Organisers can create sessions, manage speakers and offer optional add-ons. Attendees can choose what they want to book and complete their registration and payment online.",
    client: "Conference organisers",
    industry: "Conferences",
    duration: "In production",
    cover: "/case-studies/face-to-face.jpg",
    coverAlt: "A Face to Face registration page with the venue, the dates, ticket options, and add-ons",
    coverCaption: "The venue, the dates and the add-ons sit on one registration page.",
    bullets: ["Sessions, speakers, and add-ons", "An admin panel per organisation"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Managing conference registrations and event details",
    challenge:
      "A conference signup involves sessions, speakers, optional extras and payment. More than one organisation may also run events on the same system.",
    workEyebrow: "Our work",
    workTitle: "Building the platform from organiser setup to attendee checkout",
    solution:
      "Triodec designed and built Face to Face from the interface through to deployment.",
    featuresEyebrow: "Product features",
    featuresTitle: "Tools for organisers, speakers and attendees",
    highlights: [
      "Sessions, speakers and add-ons planned from one place",
      "Attendees book a session and pay, with more than one payment method",
      "A page for each speaker on the programme",
      "An admin panel for each organisation",
    ],
    results: [
      { metric: "Sessions", label: "What people book" },
      { metric: "Speakers", label: "A page for each one" },
      { metric: "Add-ons", label: "Chosen at checkout" },
      { metric: "Panels", label: "One per organisation" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Building a platform for multiple organisations",
    engineeringLead:
      "The product had to support registration and payment, and also keep each organisation's event data separate.",
    outcomes: [
      "End-to-end product design for sessions, speakers, add-ons and checkout",
      "Architecture for more than one organisation, each with its own admin panel",
      "Database schema for conferences, sessions, speakers and attendee records",
      "Security controls for payments, attendee data and organiser accounts",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Managing a conference from one place",
        paragraphs: [
          "Face to Face is a conference booking platform. Organisers use it to set up an event, plan sessions and speakers, and offer optional add-ons. Attendees use it to choose what they want to book and to complete registration and payment online. Triodec designed and built the platform from the interface through to deployment.",
          "The registration page brings the public details together: the conference overview, the venue, the dates, the ticket options and the add-ons. Several organisations can run events on the platform at once, and each organisation has its own admin panel. Face to Face is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Managing conference registrations and event details",
        paragraphs: [
          "Conference registration is more than collecting attendee names. An organiser has to publish the event, set out the sessions, introduce the speakers, price the options and take payment. Attendees then have to make sense of those choices and book the right ones.",
          "If the programme and the signup live in different places, the details drift apart. A session moves or a price changes, and the update has to be made twice. Miss one, and an attendee may book from details that are no longer correct.",
          "Face to Face was designed and built as a new product, so the booking flow had to be defined from the start. It also had to support more than one organisation, without mixing one organiser's event data with another's.",
        ],
        problemsTitle: "What the platform had to handle",
        problems: [
          {
            title: "The programme and the signup fall out of step",
            description:
              "Organisers plan sessions, speakers and add-ons in one admin panel. Attendees see the published details on the same path they use to register.",
          },
          {
            title: "Optional extras become a second booking",
            description:
              "An extra such as a gala is easy to miss when it is handled after registration. Add-ons can be chosen on the same registration and paid for at checkout.",
          },
          {
            title: "Several organisers share one system",
            description:
              "Each organisation needs its own events and attendee records. We built the architecture around a separate admin panel for each one.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Organisers, speakers and attendees",
        paragraphs: [
          "Organisers work in the admin panel for their organisation. They plan sessions and speakers, and they set optional add-ons. Speaker pages sit with the session plan, so the programme and the signup stay on one path.",
          "Attendees arrive at the registration page. They can read the overview, see where and when the conference takes place, look at the ticket options and choose add-ons. They then book what they want and pay. The venue, the dates, the priced options and optional extras such as a gala sit on that same page.",
        ],
        steps: [
          {
            title: "The organiser sets up the conference",
            description:
              "The organisation uses its own admin panel to plan the event, including sessions, speakers and optional add-ons.",
          },
          {
            title: "The programme is published",
            description:
              "Attendees can see the conference overview, the venue, the dates and the options available to book. Each speaker on the programme has a page.",
          },
          {
            title: "The attendee chooses and pays",
            description:
              "The attendee selects the sessions or options they want, adds any optional extras and completes payment. More than one payment method is supported.",
          },
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Organising speakers, sessions and activities",
        paragraphs: [
          "Triodec designed the product around the conference itself. Sessions are what people book. Speakers have their own pages on the programme. Add-ons can be chosen on the same registration. Checkout takes the payment and records the booking.",
          "The registration page can show conference details such as pricing that changes by date, individual session options and optional activities. Those details belong to the event the organiser has set up, and they stay on the same path as the attendee's signup.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Managing pricing, sessions and add-ons",
        features: [
          {
            title: "Conference information",
            description:
              "The public page can introduce the conference and show the venue and the dates. Attendees see those details before they choose what to book.",
          },
          {
            title: "Sessions and speakers",
            description:
              "Organisers plan sessions from the admin panel. Each speaker on the programme has a page, so an attendee can connect a session with the person presenting it.",
          },
          {
            title: "Pricing and ticket options",
            description:
              "The registration page can show priced options, including prices that change across dates. Attendees choose from the options the organiser has published.",
          },
          {
            title: "Optional add-ons",
            description:
              "Add-ons sit on the same registration. An attendee can add an optional extra, such as a gala, without leaving the booking flow.",
          },
          {
            title: "Registration and payment",
            description:
              "Attendees book what they want and pay online. More than one payment method is supported, and the booking is recorded with the registration.",
          },
          {
            title: "An admin panel for each organisation",
            description:
              "Each organisation manages its own events from its own admin panel. Several organisations can use the platform at the same time.",
          },
        ],
      },
      {
        eyebrow: "The engineering decisions behind the work",
        title: "Keeping each organisation's conference data separate",
        paragraphs: [
          "The platform had to serve more than one organisation. Each organisation has its own admin panel, and the architecture was built for that separation. At a functional level, an organiser works inside their own panel rather than in a shared admin for every conference on the system.",
          "The database schema covers conferences, sessions, speakers and attendee records. Database lookups were optimised for signup peaks and organiser dashboards. Security controls cover payments, attendee data and organiser accounts. The full codebase ran from the interface through registration, payments and deployment.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "The engineering behind the booking platform",
        paragraphs: [
          "Triodec designed and built Face to Face as a complete product: organiser setup, speaker pages, sessions, add-ons, attendee registration, payment and deployment. The engineering work included the multi-organisation admin model, the conference data structure and the controls around payments and accounts.",
          "Face to Face is in production. Several organisations can run conferences on the platform, each from its own admin panel.",
        ],
      },
    ],
  },
  {
    slug: "gms",
    category: "Commerce",
    title: "GMS",
    headline: "One commerce platform for electronics stores across different regions.",
    excerpt:
      "Electronics stores for more than one region. Each store can use its own language, prices, tax, shipping and trade-in rules, with the catalogue and orders tied to the ERP.",
    description:
      "GMS supports electronics stores serving customers in different countries and regions. Each store can use its own language, pricing, tax, shipping and returns rules, while product catalogues and orders stay connected to the ERP.",
    client: "Regional electronics stores",
    industry: "Electronics",
    duration: "In production",
    cover: "/case-studies/gms.jpg",
    coverAlt: "The GMS store, with a trade-in campaign and the device catalogue",
    coverCaption: "The store for that region shows the trade-in and the catalogue on one page.",
    bullets: ["A store for each region", "Trade-in, tax, and shipping"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Managing different regional storefronts",
    challenge:
      "Language, tax, shipping, prices, returns and the trade-in change from one country to the next. Each region needs its own store, and the catalogue still has to match the ERP.",
    workEyebrow: "Our work",
    workTitle: "Connecting regional stores on one platform",
    solution:
      "We built one Rails platform that sends each visitor to the store for their region.",
    featuresEyebrow: "Product features",
    featuresTitle: "What each regional store can manage",
    highlights: [
      "A visitor opens the store for their country",
      "Language, prices, tax and shipping follow that store",
      "Returns and the trade-in use the rules for that region",
      "The catalogue and the orders stay in sync with the ERP",
    ],
    results: [
      { metric: "Stores", label: "One for each region" },
      { metric: "Locale", label: "Language, tax, shipping" },
      { metric: "Trade-in", label: "The local rules" },
      { metric: "ERP", label: "Catalogue and orders" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Building a shared platform for multiple regions",
    engineeringLead:
      "The stores share one application, while routing, regional rules and the ERP connection keep each storefront distinct.",
    outcomes: [
      "A proxy that sends each visitor to the store for their region",
      "Architecture for language, pricing, tax, shipping and returns per store",
      "ERP integration so the catalogue and the orders stay together",
      "Deployment for the stores and the routing in front of them",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Supporting stores across different markets",
        paragraphs: [
          "GMS is a commerce platform for electronics stores that serve customers in different countries and regions. A visitor is sent to the store for their region. That store can use its own language, prices, tax, shipping, returns and trade-in rules. Triodec built the platform so those regional stores can run together while the catalogue and the orders stay connected to the ERP.",
          "The people using it are shoppers on the storefront and the teams who administer each store. A new region is another store on the same platform, with its own admin and storefront. GMS is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Managing regional product and pricing rules",
        paragraphs: [
          "An electronics store in one country cannot simply reuse every rule from another. Language, tax, shipping, prices, returns and the trade-in can all change at the border.",
          "Two simple approaches both cause trouble. A separate commerce system for every country means the same products and the same fixes have to be managed several times. A single store for everyone means some shoppers see a language, a price or a delivery rule that does not apply to them.",
          "The ERP added a firm requirement. However different the storefronts became, the catalogue and the orders still had to match the ERP. A regional store could follow local rules, but its product and order records could not drift away from the rest of the business.",
        ],
        problemsTitle: "What had to work in every region",
        problems: [
          {
            title: "Shoppers can land on the wrong store",
            description:
              "Prices and delivery rules are only useful if they apply to the visitor. A proxy in front of the stores sends each person to the one for their region.",
          },
          {
            title: "The rules change from country to country",
            description:
              "Language, prices, tax, shipping, returns and the trade-in are set for each store, so one region's rules do not have to suit another.",
          },
          {
            title: "Regional catalogues can drift apart",
            description:
              "A product list kept only on a storefront soon needs its own upkeep. The catalogue and the orders stay in sync with the ERP.",
          },
          {
            title: "Each new region could mean a new system",
            description:
              "On the shared Rails platform, a new region is another store with its own admin and storefront.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "The regional storefront and the store admin",
        paragraphs: [
          "A shopper opens the store for their region. The language, prices, tax and shipping follow that store. The catalogue shows the devices on offer, and the trade-in sits on the same storefront. One regional store, for example, appears in Portuguese with device categories and local prices.",
          "Each store has its own admin. The team running that region can work with the rules that belong to that store, while the shared platform keeps the catalogue and orders tied to the ERP.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Connecting regional stores on one platform",
        paragraphs: [
          "We built one Rails platform for the stores, the trade-in and the admin. A proxy in front of the stores sends each visitor to the store for their region. Language, prices, tax, shipping, returns and the trade-in follow that store.",
          "Adding another region means adding another store on the same platform, with its own admin and storefront. The catalogue and the orders stay in sync with the ERP, so a regional storefront does not become a separate product list.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Handling regional shipping, returns and trade-in",
        features: [
          {
            title: "A store for each region",
            description:
              "A visitor opens the store for their country or region. The storefront they see is the one that belongs to that market.",
          },
          {
            title: "Language, prices, tax and shipping",
            description:
              "Those settings follow the store. A regional shopper sees the language and commercial rules that belong to that storefront.",
          },
          {
            title: "Returns and trade-in",
            description:
              "Returns and the trade-in use the rules for that region. The trade-in and the device catalogue sit on the same storefront, so a shopper can look at products and the trade-in without leaving the store.",
          },
          {
            title: "The device catalogue",
            description:
              "The storefront presents the electronics catalogue for that region. Product information stays connected to the ERP rather than being kept only on the storefront.",
          },
          {
            title: "Store administration",
            description:
              "Each regional store has its own admin. A new region can be added as another store on the same platform.",
          },
          {
            title: "Orders tied to the ERP",
            description:
              "Orders stay in sync with the ERP, alongside the catalogue. The storefront is where the customer shops. The ERP remains part of how product and order information is kept.",
          },
        ],
      },
      {
        eyebrow: "Connecting the systems behind the workflow",
        title: "Keeping product and order information connected",
        paragraphs: [
          "The ERP is the system the catalogue and the orders stay in sync with. The storefront is where the customer shops. The ERP keeps the product and order records aligned with the rest of the business.",
          "A visitor reaches the regional store, shops with that store's rules, and the catalogue and orders stay connected to the ERP.",
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The architecture behind a multi-region commerce platform",
        paragraphs: [
          "The stores share one Rails application. Regional routing sits in front of that application and sends each visitor to the right store. Language, pricing, tax, shipping and returns are handled per store, which is what lets one platform carry more than one regional storefront.",
          "Triodec also deployed the stores and the routing in front of them. The engineering work was the shared platform, the regional configuration, the ERP connection and the deployment.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "A shared platform with a store for each region",
        paragraphs: [
          "Shoppers can use a regional storefront with the language, prices, tax, shipping, returns and trade-in rules for that store. Store teams have an admin for each region. The catalogue and orders stay connected to the ERP.",
          "GMS is in production.",
        ],
      },
    ],
  },
  {
    slug: "aais",
    category: "Security",
    title: "AAIS",
    headline: "Helping people report suspicious emails from their inbox.",
    excerpt:
      "A suspicious email is easy to delete and harder to report. AAIS is cyber security awareness software that lets people report it from Gmail or Outlook.",
    description:
      "AAIS helps people report suspicious emails without leaving their inbox. Triodec worked on the Django application, including the APIs and add-ins for Gmail and Outlook, along with documentation for the teams using and maintaining them.",
    client: "Security teams",
    industry: "Cyber Security",
    duration: "In production",
    cover: "/case-studies/aais.jpg",
    coverAlt: "An AAIS report button on a suspicious payment email",
    coverCaption: "A person can report a message from the inbox, with the email and the checks on the same screen.",
    bullets: ["Gmail and Outlook add-ins", "APIs and documentation"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Making suspicious emails easier to report",
    challenge:
      "A suspicious email is easy to delete and harder to hand to the security team. The report has to start in the mailbox the person already has open.",
    workEyebrow: "Our work",
    workTitle: "Connecting Gmail and Outlook to the application",
    solution:
      "We worked on the AAIS application in Django. The Gmail add-in and the Outlook add-in sit in the inbox, so a person can report the message they are reading.",
    featuresEyebrow: "Product features",
    featuresTitle: "Reporting directly from the inbox",
    highlights: [
      "A Gmail add-in in the mailbox people already open",
      "An Outlook add-in on the same path",
      "APIs that take the report from the add-in into the application",
      "Documentation for those APIs and add-ins",
    ],
    results: [
      { metric: "Gmail", label: "A report from the inbox" },
      { metric: "Outlook", label: "The same path" },
      { metric: "APIs", label: "The add-in and the app" },
      { metric: "Docs", label: "For the people who run it" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Building the integrations and supporting APIs",
    engineeringLead:
      "The work focused on the Django application, the mailbox add-ins, the APIs between them, and the notes needed to maintain that path.",
    outcomes: [
      "API work so the mailbox add-ins and the application stay connected",
      "A Gmail add-in and an Outlook add-in in the inbox people already use",
      "Documentation for the APIs and the add-ins",
      "Django application work around those integrations",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Awareness software for a suspicious email",
        paragraphs: [
          "AAIS is cyber security awareness software. It helps people notice a suspicious email and report it without leaving their inbox. Triodec worked on the Django application, including the APIs and the add-ins for Gmail and Outlook, and wrote documentation for the teams using and maintaining them.",
          "The people involved are the employees who receive the email, and the security teams who need that report to reach the application. Triodec worked on the Django application, the mailbox add-ins, the APIs and the documentation around that reporting path.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Making email reporting easier for users",
        paragraphs: [
          "A suspicious email leaves the decision with the person who received it. They may not be sure it is a threat, and they have other work to do. Deleting it, forwarding it to a colleague or leaving it in the inbox can all feel easier than finding out how to report it.",
          "None of those actions gives the security team a clean report. A deleted message tells them nothing, and a forwarded one may never reach the right person. If the same email has gone to others, the team may not know that anyone has noticed it.",
          "The report therefore had to start in the mailbox the person already has open. Gmail and Outlook are separate mailboxes, so each needed its own add-in. The people who run the system also needed to be able to support that path after the original build.",
        ],
        problemsTitle: "What stands in the way of a report",
        problems: [
          {
            title: "Reporting takes people away from the message",
            description:
              "Every extra step gives someone a reason to leave it for later. The Gmail and Outlook add-ins put the report beside the email they are reading.",
          },
          {
            title: "The report never reaches the security team",
            description:
              "A forwarded email still has to be picked up and recorded by someone. The APIs take the report from either add-in into the Django application.",
          },
          {
            title: "Only the original developers know how it works",
            description:
              "Mailbox integrations need looking after. We documented the APIs and both add-ins for the teams who use and maintain them.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Working from Gmail and Outlook",
        paragraphs: [
          "A person opens a message in Gmail or Outlook. The add-in sits in that mailbox. From there, they can report the message they are reading, with the email and the report action on the same screen.",
          "Gmail and Outlook are separate mailboxes, so each needed its own add-in. The reporting path is the same in purpose: the person stays in the inbox, and the report goes to the application.",
        ],
        steps: [
          {
            title: "The person opens the message",
            description:
              "The email is already open in Gmail or Outlook. The add-in is available in that mailbox.",
          },
          {
            title: "The person reports the message",
            description:
              "They use the add-in to report the suspicious email without leaving the inbox.",
          },
          {
            title: "The API carries the report",
            description:
              "The APIs take the report from the add-in into the Django application.",
          },
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Connecting the add-ins to the main application",
        paragraphs: [
          "Triodec worked on the AAIS application in Django and on the integrations around it. The Gmail add-in and the Outlook add-in give people a way to report a message from the inbox. The APIs carry that report into the application.",
          "The work stayed with that reporting path: a person reports the message from the inbox, and the application receives that report.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Reporting directly from the inbox",
        features: [
          {
            title: "Gmail add-in",
            description:
              "People who already work in Gmail can report a message from that mailbox. The add-in keeps the report next to the email they are reading.",
          },
          {
            title: "Outlook add-in",
            description:
              "Outlook users have the same kind of path. The add-in sits in the inbox they already open, so reporting does not depend on a separate website.",
          },
          {
            title: "APIs between the add-in and the application",
            description:
              "The APIs take the report from the add-in into the application. That connection is what makes a mailbox report useful to the team that runs AAIS.",
          },
          {
            title: "Documentation for the people who maintain it",
            description:
              "The documentation describes the APIs and the add-ins. Teams using and maintaining the system can follow that path without relying only on the original developers.",
          },
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The APIs and application behind the reporting workflow",
        paragraphs: [
          "The application work was in Django. The add-ins sit in Gmail and Outlook. The APIs are the connection between those mailbox tools and the application. Documentation covers both the APIs and the add-ins.",
          "That is the technical path Triodec worked on: the Django application, the two mailbox add-ins, the APIs between them, and the documentation needed to maintain those integrations.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "Documentation for ongoing maintenance",
        paragraphs: [
          "Triodec worked on the Django application, built the Gmail and Outlook add-ins, connected them through the APIs, and documented that path for the teams who run it. AAIS is in production.",
        ],
      },
    ],
  },
  {
    slug: "dacche",
    category: "Access",
    title: "Dacche",
    headline: "Connecting access requests, approvals and SAP updates.",
    excerpt:
      "An access request that starts in Azure AD. A person approves or rejects by email, and an approval updates the user in SAP.",
    description:
      "Dacche is a web application for managing access requests. It reads user information from Azure AD, sends an approval or rejection request by email and, when approved, sends the update to SAP.",
    client: "IT teams",
    industry: "Identity",
    duration: "In production",
    cover: "/case-studies/dacche.jpg",
    coverAlt: "An access request that reads Azure AD, asks for approval by email, and updates SAP",
    coverCaption: "The directory, the approval email and the SAP update sit on one request.",
    bullets: ["Azure AD and an approval email", "The update goes to SAP"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Keeping access requests and approvals connected",
    challenge:
      "A new account has to be checked before it exists in SAP. The request, the approval and the update were separate steps.",
    workEyebrow: "Our work",
    workTitle: "Connecting Azure AD, email approvals and SAP",
    solution:
      "We built a web application that reads the person from Azure AD. The approver gets an email and can approve or reject the request.",
    featuresEyebrow: "Product features",
    featuresTitle: "How an access request moves through the system",
    highlights: [
      "The request reads the person from Azure AD",
      "An email asks someone to approve or reject",
      "An approved request sends the update to SAP",
      "The user record is updated after that approval",
    ],
    results: [
      { metric: "Azure", label: "The person, from the directory" },
      { metric: "Email", label: "Approve or reject" },
      { metric: "SAP", label: "The user record updates" },
      { metric: "App", label: "One request, end to end" },
    ],
    engineeringEyebrow: "Engineering improvements",
    engineeringTitle: "Integrating the directory and SAP workflows",
    engineeringLead:
      "The application connects the directory, the approval email and the SAP update, then deploys that flow for the team using it.",
    outcomes: [
      "Azure AD and Microsoft Graph so the request starts from the directory",
      "An email flow for approve and reject",
      "The payload to SAP after an approval",
      "Deployment of the web application",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "An access request that has to stay consistent",
        paragraphs: [
          "Dacche is a web application for managing access requests. It reads user information from Azure AD, sends an approval or rejection request by email and, when the request is approved, sends the update to SAP. Triodec built the application and deployed it for the team that runs it.",
          "The people involved are the IT team handling the request, the person who approves or rejects it, and the user record that later has to exist in SAP. The application is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Why access requests need a clear approval process",
        paragraphs: [
          "Giving a person access involves more than creating an account. The person has to be identified, someone has to agree to the request, and the user record has to be updated in SAP. A new account has to be checked before it exists there.",
          "If the request, the approval and the update are separate steps, it is easy for the directory, the email decision and the SAP record to fall out of line. Details may be typed again from one system into another. An approval may be given without the update following it. The more serious risk is a change in SAP with no clear decision behind it.",
          "The team needed one path. The request should start from the directory, a person should approve or reject it, and only an approved request should update the user record.",
        ],
        problemsTitle: "What the request had to get right",
        problems: [
          {
            title: "User details are entered more than once",
            description:
              "Retyping leaves room for a mismatch between systems. The application reads the person from Azure AD through Microsoft Graph.",
          },
          {
            title: "The decision is separated from the request",
            description:
              "An approval is hard to act on if it is not tied to what was asked. The approver gets an email for that request and can approve or reject it.",
          },
          {
            title: "SAP could change before anyone has agreed",
            description:
              "The order matters as much as the connection. The update goes to SAP only after approval, and a rejection stops the request there.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "How an access request moves through the system",
        paragraphs: [
          "The request starts by reading the person from Azure AD. That gives the application the user information already held in the directory, rather than asking someone to retype it. Microsoft Graph is the connection used for that directory read.",
          "The approver then receives an email and can approve or reject the request. If the request is approved, the application sends the payload to SAP and the user record is updated. A rejection stops the request before that SAP update.",
        ],
        steps: [
          {
            title: "Read the person from Azure AD",
            description:
              "The application reads the user from the directory, using Azure AD and Microsoft Graph, so the request starts from an existing person record.",
          },
          {
            title: "Send the approval email",
            description:
              "An email asks the approver to approve or reject the request. The decision arrives by email rather than as a separate, disconnected step.",
          },
          {
            title: "Record the decision",
            description:
              "An approval allows the request to continue. A rejection stops it before the SAP update.",
          },
          {
            title: "Send the approved update to SAP",
            description:
              "When the request is approved, the application sends the payload to SAP so the user record is updated.",
          },
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Connecting user information with access requests",
        paragraphs: [
          "We built a web application that holds those steps together. The directory read, the approval email and the SAP update sit on one request. The application was deployed for the team that runs it.",
          "The order of events is simple. The person is identified first. A human decision comes next. SAP is updated only after approval.",
        ],
      },
      {
        eyebrow: "Connecting the systems behind the workflow",
        title: "Sending approved changes to SAP",
        paragraphs: [
          "Azure AD is the directory. The application reads the person from there. Email is the approval channel. SAP receives the update only after that approval, and the user record is updated from that payload.",
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The integration behind the process",
        paragraphs: [
          "The engineering work was the web application, the Azure AD and Microsoft Graph connection, the approve-or-reject email flow, the SAP payload after approval, and deployment.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "One request, from the directory to SAP",
        paragraphs: [
          "The team has a web application that reads the person from Azure AD, asks for approval or rejection by email, and updates the user in SAP when the request is approved. Dacche is in production.",
        ],
      },
    ],
  },
  {
    slug: "cosmo-chemistry",
    category: "Industry",
    title: "Cosmo Chemistry",
    headline: "A clearer online presence for an industrial chemicals business.",
    excerpt:
      "The public website for an industrial chemicals supplier and manufacturer, covering the company, the products and a way to enquire.",
    description:
      "Triodec built the public-facing website for Cosmo Chemistry, an industrial chemicals supplier and manufacturer. The work included the website frontend and content, helping visitors understand the company, explore its products and make an enquiry.",
    client: "Chemical buyers",
    industry: "Chemicals",
    duration: "In production",
    cover: "/case-studies/cosmo-chemistry.jpg",
    coverAlt: "The Cosmo Chemistry site, with the company name and a way to request a quote",
    coverCaption: "The company, the products and a way to ask sit on one site.",
    bullets: ["Frontend", "The words on the pages"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Making the company and its products easier to understand",
    challenge:
      "A buyer visiting the site needs to understand who the company is, what it supplies and how to ask a question.",
    workEyebrow: "Our work",
    workTitle: "Bringing the website design and content together",
    solution:
      "We built the frontend and wrote the content. The site introduces the company and the products, and a buyer can ask from the page they are on.",
    featuresEyebrow: "Website features",
    featuresTitle: "Company information, products and enquiries",
    highlights: [
      "A frontend a buyer can move through",
      "The words for the company and the products",
      "A way to ask from the site, including a quote request from the page",
    ],
    results: [
      { metric: "Pages", label: "The company and the products" },
      { metric: "Words", label: "Written for the site" },
      { metric: "Ask", label: "A quote from the page" },
      { metric: "Site", label: "One place to read it" },
    ],
    engineeringEyebrow: "What we delivered",
    engineeringTitle: "The website and its content",
    engineeringLead:
      "This was a website project. The delivery was the public site, the frontend and the content written for those pages.",
    outcomes: [
      "Frontend for the public site",
      "Content for the company and the products",
      "The pages and the words kept on one build",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "A public website for an industrial chemicals business",
        paragraphs: [
          "Cosmo Chemistry supplies and manufactures industrial chemicals. Triodec built the public-facing website: the frontend and the content. The site is there so a visitor can understand the company, look at the products and make an enquiry.",
          "This was a website project. The audience is a buyer or visitor who needs a clear public introduction to the business. The site is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Making the company's offering easier to understand",
        paragraphs: [
          "A buyer looking at an industrial chemicals supplier usually has practical questions. Who is this company? Does it supply what I need? How do I ask for a price? If the website does not answer them, the buyer may leave before the company knows they were there.",
          "Industrial chemicals are not a simple retail catalogue. One visitor may start with an industry, another with a product or a service. The site had to introduce the company and what it supplies in language a visitor can follow, without assuming that everyone will look in the same way.",
          "The layout and the wording also had to be settled together. When they are not, a visitor can reach the right page and still have to hunt for a contact path.",
        ],
        problemsTitle: "What a buyer needs from the site",
        problems: [
          {
            title: "It is hard to tell what the company does",
            description:
              "A product list alone does not explain a supplier and manufacturer. We wrote the content that introduces the company, its work and its products.",
          },
          {
            title: "Buyers do not all search in the same way",
            description:
              "The site has separate routes for industries, products and services, so a visitor can start from what they already know.",
          },
          {
            title: "An interested buyer cannot find how to ask",
            description:
              "The quote request sits with the company and product information, so an enquiry does not need a separate search for contact details.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Helping visitors find the right information",
        paragraphs: [
          "The public homepage introduces the company. The navigation includes Home, Industries, Products, Services, Logistics, About and Insights, with a Request a quote action. A visitor can move from the company introduction to the products and then to an enquiry.",
          "The homepage introduces the company and its manufacturing work. From there, the visitor can look at industries and products, read about the company, and ask for a quote. The enquiry path sits with the rest of the site.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Organising company and product information",
        paragraphs: [
          "We built the frontend and wrote the content. The pages and the words were kept on one build, so the layout and the copy describe the same company. A buyer can read about the business and the products, then ask from the site.",
          "The delivery was the public website frontend and the words on those pages, kept together so a visitor can read about the company and the products in one place.",
        ],
      },
      {
        eyebrow: "Website features",
        title: "Company information, products and enquiries",
        features: [
          {
            title: "A public introduction to the company",
            description:
              "The homepage introduces Cosmo Chemistry and the manufacturing work. A visitor can start there before moving into the rest of the site.",
          },
          {
            title: "Industries, products and services",
            description:
              "The site organises information around industries, products and services, so a buyer can look for the area that matches what they need.",
          },
          {
            title: "Logistics, about and insights",
            description:
              "The navigation also includes logistics, company information and insights. Those pages give the visitor more than a product list.",
          },
          {
            title: "A quote request from the page",
            description:
              "A visitor can request a quote from the site. The enquiry path sits with the company and product information, so asking a question does not require a separate search for contact details.",
          },
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "The website and its content",
        paragraphs: [
          "Triodec delivered the public website frontend and the content for the company and the products. The site is in production.",
        ],
      },
    ],
  },
  {
    slug: "indotech",
    category: "Inspection",
    title: "Indotech",
    headline: "A website that helps buyers understand inspection services.",
    excerpt:
      "A site for a third-party inspection agency. The work covered the layout, the service pages, the content and the search setup.",
    description:
      "Triodec designed and built the Indotech website for a third-party inspection agency. The work included the page layout, service content and search setup, making it easier for buyers and importers to understand the company's inspection services.",
    client: "Buyers and importers",
    industry: "Inspection",
    duration: "In production",
    cover: "/case-studies/indotech.jpg",
    coverAlt: "The Indotech services page, with the warehouse, the trucks, and the company name",
    coverCaption: "The services page introduces the inspection work, with the warehouse behind the company name.",
    bullets: ["Layout and service pages", "Content and search"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Explaining inspection services clearly online",
    challenge:
      "A buyer looking for an inspection needs a page that explains the work in plain language. That page also has to be set up so it can be found.",
    workEyebrow: "Our work",
    workTitle: "Designing the website around the services",
    solution:
      "We designed the layout, wrote the content and built the site around the inspection work. Search setup was part of the build, so the pages can be found.",
    featuresEyebrow: "Website features",
    featuresTitle: "Service pages, content and search",
    highlights: [
      "A layout for the inspection work",
      "Pages for the services",
      "The words on those pages",
      "Search setup so the pages can be found",
    ],
    results: [
      { metric: "Layout", label: "The pages, in order" },
      { metric: "Services", label: "The inspection work" },
      { metric: "Words", label: "Written for the site" },
      { metric: "Search", label: "The pages can be found" },
    ],
    engineeringEyebrow: "What we delivered",
    engineeringTitle: "A website built around the company's work",
    engineeringLead:
      "The delivery was the public website: layout, service pages, content and search setup.",
    outcomes: [
      "Layout and interface for the public site",
      "Service pages for the inspection work",
      "Content written for those pages",
      "Search setup so the site can be found",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "A public site for a third-party inspection agency",
        paragraphs: [
          "Indotech is a third-party inspection agency. The company inspects goods and advises on quality for buyers. Triodec designed and built the website: the layout, the service pages, the content and the search setup.",
          "The audience is buyers and importers who need to understand the inspection work before they get in touch. This was a website project. The site is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Making inspection services easier to understand",
        paragraphs: [
          "Inspection work can be hard to explain to someone who does not already know the terms. A buyer or an importer may know they want goods checked, but not which service to ask for or what the agency will actually do.",
          "A generic company brochure does not settle that. If the services are covered in a few broad lines, the buyer still has to call and ask for the basics, or move on to another agency. The site needed to stay close to the inspection work itself.",
          "There was a second need. Even a clear page is of little use to a buyer who cannot find it, so search had to be considered along with the layout and the words.",
        ],
        problemsTitle: "What the website had to make clear",
        problems: [
          {
            title: "Trade terms get in the way",
            description:
              "We wrote the service content in plain language, for buyers and importers who may be new to inspection.",
          },
          {
            title: "The services are lost in general company information",
            description:
              "A single paragraph cannot explain the work. The services have their own pages, and the layout puts them first.",
          },
          {
            title: "Buyers may not find the page at all",
            description:
              "Search setup was part of the build, along with the layout and the content.",
          },
          {
            title: "The next step is not obvious",
            description:
              "Once the service makes sense, the visitor needs somewhere to go. The About and Contact pages follow on from the services.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Organising information around the services",
        paragraphs: [
          "The services page is the main introduction to the work. The navigation includes Services, About and Contact. The page introduces the inspection work with the warehouse and the company name in view, then points the visitor towards what the agency can do.",
          "A buyer can start with the services, read about the company and use the contact path. The structure is simple on purpose: services first, then company information, then a way to get in touch.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Designing the website around the services",
        paragraphs: [
          "We designed the layout, wrote the content and built the site around the inspection work. The pages follow the services rather than a generic company template. Search setup was part of the build, so the pages can be found.",
          "The aim was a public site that helps buyers and importers understand the company's inspection services.",
        ],
      },
      {
        eyebrow: "Website features",
        title: "Service pages, content and search",
        features: [
          {
            title: "A layout for the inspection work",
            description:
              "The site layout was designed around the agency's services, so a visitor can see the inspection work without working through unrelated pages first.",
          },
          {
            title: "Service pages",
            description:
              "The services have their own pages. That gives a buyer a place to read what the agency does, rather than a single paragraph on a homepage.",
          },
          {
            title: "Content written for those pages",
            description:
              "The words on the site were written for the inspection work. The content and the layout were built together.",
          },
          {
            title: "Search setup",
            description:
              "Search setup was part of the build, so the pages can be found.",
          },
          {
            title: "About and contact",
            description:
              "The site also gives visitors a way to read about the company and get in touch, which is the next step after they understand the services.",
          },
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "Building the website and preparing its content",
        paragraphs: [
          "Triodec delivered the layout and interface, the service pages, the content and the search setup. The Indotech website is in production.",
        ],
      },
    ],
  },
  {
    slug: "solidus",
    category: "Open source",
    title: "Solidus",
    headline: "Contributing improvements to the Solidus e-commerce ecosystem.",
    excerpt:
      "Open-source contributions to Solidus and its extensions, including product brands, category URL history, subscriptions and Solidus 4 compatibility.",
    description:
      "Solidus is an open-source e-commerce framework. Triodec contributed improvements to its core, starter storefront and extensions, including product brands, category URL history, subscriptions and compatibility work for Solidus 4.",
    client: "Stores on Solidus",
    industry: "Commerce",
    duration: "Open source",
    cover: "/case-studies/solidus.jpg",
    coverAlt: "The Solidus sample store, with the bottles and the tote on the homepage",
    coverCaption: "The public Solidus store. The work itself is in the open-source project.",
    bullets: ["Core, storefront, and subscriptions", "Extensions on Solidus 4"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Keeping existing store features working across upgrades",
    challenge:
      "A store on a newer Solidus still needs the extensions it already runs. The catalogue still needs a brand, and a category still needs its old address after the link changes.",
    workEyebrow: "Our work",
    workTitle: "Contributing improvements to Solidus and its extensions",
    solution:
      "We merged changes into Solidus and into the extensions. This is contribution work on an open-source framework. Triodec does not own Solidus.",
    featuresEyebrow: "Technical contributions",
    featuresTitle: "What changed in the framework",
    highlights: [
      "A brand on a product, read from the Brands taxonomy",
      "Permalink history for taxons, with redirects on the starter storefront",
      "Subscriptions on Solidus 4.4, and a check that the product can be subscribed",
      "Related products, the redirector, static pages, zip zones, multi-domain and virtual gift cards on Solidus 4",
    ],
    results: [
      { metric: "Brand", label: "On the product" },
      { metric: "Address", label: "Old taxon links redirect" },
      { metric: "Subscriptions", label: "On Solidus 4.4" },
      { metric: "Extensions", label: "Brought onto Solidus 4" },
    ],
    engineeringEyebrow: "Project details",
    engineeringTitle: "Updates merged into the open-source ecosystem",
    engineeringLead:
      "These changes were merged into Solidus and its extensions, so stores on a current Solidus can keep using them.",
    outcomes: [
      "Brand selection on a product, through a configurable selector",
      "Permalink history for taxons",
      "Redirects for taxon permalinks and product slugs on the starter storefront",
      "Subscriptions updated for Solidus 4.4, with a check on subscribable products",
      "Compatibility work merged for related products, the redirector, static pages, zip zones, multi-domain and virtual gift cards",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Working within an established e-commerce framework",
        paragraphs: [
          "Solidus is an open-source e-commerce framework. Stores use it to run a catalogue, a checkout and the admin around an online shop. The wider Solidus community maintains the framework. Triodec contributed updates to the core, the starter storefront and several extensions. Triodec does not own Solidus.",
          "The work is open-source contribution. The image shows the public Solidus sample store. The changes themselves live in the Solidus repositories.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Keeping existing store features working across upgrades",
        paragraphs: [
          "Solidus keeps moving forward, and the stores built on it need to move with it. A store on a newer version still needs the features and extensions it already runs, and an extension that worked on an earlier Solidus may not run cleanly after the framework changes.",
          "Everyday catalogue work raises its own questions. A shop may need to show the brand of a product. A category may be renamed, while search engines, bookmarks and old emails still point to the earlier address. A broken category link sends a shopper to a dead page.",
          "These are shared framework needs, not the story of one client's store. The changes had to work for different shops, and they had to fit into a project that the wider Solidus community maintains.",
        ],
        problemsTitle: "Gaps the contributions address",
        problems: [
          {
            title: "Brand is hard to use across a catalogue",
            description:
              "Without a common way to read it, each store has to work out its own. Our core contribution lets a product read its brand from the Brands taxonomy, through a configurable selector.",
          },
          {
            title: "Old category links stop working",
            description:
              "A taxon now keeps its permalink history, and the starter storefront redirects an old address to the current one.",
          },
          {
            title: "A subscription can be offered on the wrong product",
            description:
              "We updated the subscriptions extension for Solidus 4.4, with a check that the product allows it.",
          },
          {
            title: "An older extension can block an upgrade",
            description:
              "We updated related products, the redirector, static pages, zip zones, multi-domain and virtual gift cards for Solidus 4.",
          },
        ],
      },
      {
        eyebrow: "Our work",
        title: "Contributing improvements to Solidus and its extensions",
        paragraphs: [
          "Triodec merged changes into Solidus core, the starter storefront and the extensions. The core work added a brand on a product and permalink history for taxons. The starter storefront then redirects an old taxon address, and product slug redirects were part of the same storefront work. Subscriptions were updated for Solidus 4.4, with a check that a line can be subscribed only when the product allows it.",
          "Related products, the redirector, static pages, zip zones, multi-domain and virtual gift cards were updated for Solidus 4. The contributions sit alongside the work of the wider Solidus community. They are not a rewrite of the framework.",
        ],
      },
      {
        eyebrow: "Technical contributions",
        title: "Adding and maintaining commerce features",
        features: [
          {
            title: "A brand on a product",
            description:
              "A product can read its brand from the Brands taxonomy. The selector is configurable, so a store can keep the default behaviour or replace the class that chooses the brand. This landed in Solidus core.",
          },
          {
            title: "Permalink history for taxons",
            description:
              "A taxon keeps a history of its permalink. When a category address changes, the old permalink is not simply lost. That history is what makes a later redirect possible.",
          },
          {
            title: "Redirects on the starter storefront",
            description:
              "The starter storefront sends an old taxon address to the new one. Product slug redirects were part of the same storefront work, so a changed product or category URL can still reach the current page.",
          },
          {
            title: "Subscriptions on Solidus 4.4",
            description:
              "The subscriptions extension was updated for Solidus 4.4. A line can be subscribed only when the product allows it, which keeps a subscription from being offered on a product that should not have one.",
          },
          {
            title: "Extensions brought onto Solidus 4",
            description:
              "Related products, the redirector, static pages, zip zones, multi-domain and virtual gift cards were updated for Solidus 4. The point of that work is compatibility: stores that already use those extensions can keep them on a current Solidus.",
          },
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "Preparing for Solidus version compatibility",
        paragraphs: [
          "The brand work added a product method that asks a configurable selector for the brand, with the default selector reading the first taxon under the Brands taxonomy. The taxon work stores permalink history so a category can keep its earlier addresses. The starter storefront uses that history to redirect an outdated taxon permalink.",
          "The subscription and extension work was compatibility work against Solidus 4 and, for subscriptions, Solidus 4.4.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "Contributing back to the open-source ecosystem",
        paragraphs: [
          "The changes were merged into Solidus and its extensions. Stores on a current Solidus can use the brand support, the taxon permalink history, the starter-storefront redirects, the updated subscriptions and the extensions brought onto Solidus 4.",
          "This remains open-source contribution work. Triodec does not own Solidus.",
        ],
      },
    ],
  },
  {
    slug: "gmail-addon",
    category: "Add-on",
    title: "Gmail add-on",
    headline: "Save contact details and notes without leaving your inbox.",
    excerpt:
      "Contact details are easily left behind in an email. This internal Gmail add-on and Chrome extension save the contact and a note from the message itself.",
    description:
      "Triodec built a Gmail add-on and Chrome extension for internal use. Both let employees save contact information and a note directly from a message, keeping the details together without switching to a separate tool.",
    client: "In-house teams",
    industry: "Internal tools",
    duration: "In production",
    cover: "/case-studies/gmail-addon.jpg",
    coverAlt: "The Gmail add-on open on a message, and the Chrome extension that saved the same contact",
    coverCaption: "The add-on sits on the message, and the Chrome extension can save the same contact.",
    bullets: ["Gmail add-on and Chrome extension", "Contacts and notes from the message"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Saving useful contact information from email",
    challenge:
      "A contact and a note taken from a message tend to land in a separate list. The person writing them is already in the mailbox.",
    workEyebrow: "Our work",
    workTitle: "Building tools that work alongside Gmail and Chrome",
    solution:
      "We built a Gmail add-on and a Chrome extension for in-house use. From the message, each one saves the contact information and a note.",
    featuresEyebrow: "Product features",
    featuresTitle: "Contacts and notes, saved from a message",
    highlights: [
      "Contact information saved from Gmail",
      "A note kept with that contact",
      "A Chrome extension that saves the same contact from the browser",
      "Used inside the company",
    ],
    results: [
      { metric: "Contact", label: "Saved from the message" },
      { metric: "Note", label: "Kept with the contact" },
      { metric: "Add-on", label: "Open in the mailbox" },
      { metric: "Extension", label: "Open in the browser" },
    ],
    engineeringEyebrow: "What we delivered",
    engineeringTitle: "A Gmail add-on and a Chrome extension",
    engineeringLead:
      "The delivery was an internal Gmail add-on and a Chrome extension that save the same contact and note.",
    outcomes: [
      "A Gmail add-on for saving contacts",
      "A Chrome extension for the same save",
      "Notes stored with those contacts",
      "Built for in-house use",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "An internal tool for contact details from email",
        paragraphs: [
          "Triodec built a Gmail add-on and a Chrome extension for use inside the company. From a message, either one saves the contact information and a note. The tools were built for in-house use. They are not a public commercial product.",
          "The people using them are employees who already work in Gmail. The useful details are often in the message itself: a name, an email address, a phone number and a short note about the conversation.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Capturing useful information from email",
        paragraphs: [
          "Useful contact details often arrive in the middle of an email conversation. The name, the phone number and the reason to stay in touch are all in the message, but the place to record them is somewhere else.",
          "Switching to another tool is a small step, which is exactly why it is easy to skip. Details then get copied by hand, or they stay in the email and are hard to find later. A name saved without a note is not much better, because the reason for saving it is soon forgotten.",
          "Nothing had to be broken for this to be worth fixing. The team needed a way to save those details from the message itself. The work stayed internal and was not built as a product for outside customers.",
        ],
        problemsTitle: "Small steps the tools remove",
        problems: [
          {
            title: "Saving a contact means leaving the message",
            description:
              "The Gmail add-on opens on the email, so the name, email address and phone number can be saved from there.",
          },
          {
            title: "The reason for saving someone gets lost",
            description: "A note is stored with the contact, so the context stays with the person.",
          },
          {
            title: "People also work from the browser",
            description:
              "The Chrome extension saves the same contact and note, so the task does not depend on the add-on alone.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Working directly inside Gmail",
        paragraphs: [
          "In Gmail, the add-on opens on the message. The fields saved from that message are name, email, phone and a note. After the save, the add-on can confirm that the contact and note were saved with the message.",
          "The Chrome extension supports the same save from the browser. After the save, it can confirm that the contact and note were saved, with a way to open the mailbox. An employee can stay in the email they are reading, save the details, and keep the note with the contact.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Extending the workflow into Chrome",
        paragraphs: [
          "We built two tools for the same internal job. The Gmail add-on works inside the mailbox. The Chrome extension can save the same contact from the browser. Both keep the contact information and the note together.",
          "The details saved from the message are the contact information and the note. The tools stay inside the company.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Contacts and notes, saved from a message",
        features: [
          {
            title: "Save a contact from Gmail",
            description:
              "From an open message, an employee can save the contact information without leaving the inbox.",
          },
          {
            title: "Keep a note with that contact",
            description:
              "A note is stored with the contact, so the reason for saving the details stays with the person rather than in a separate reminder.",
          },
          {
            title: "The same save from Chrome",
            description:
              "The Chrome extension saves the same contact and note from the browser, for the times the work is happening there rather than only inside the Gmail add-on.",
          },
          {
            title: "Internal use only",
            description:
              "The tools were built for use inside the company.",
          },
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The tools behind the internal workflow",
        paragraphs: [
          "The delivery was a Gmail add-on and a Chrome extension. Both save the contact and the note from a message, so the internal workflow can start in the mailbox or in the browser.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "A Gmail add-on and a Chrome extension",
        paragraphs: [
          "Triodec delivered an internal Gmail add-on and Chrome extension that save contact information and a note from a message. The tools are in production for in-house use.",
        ],
      },
    ],
  },
  {
    slug: "magento",
    category: "Privacy",
    title: "Magento",
    headline: "Share contact details without sharing your original email or phone number.",
    excerpt:
      "Sharing an email or phone number gives away the real contact details. This Magento application creates alternatives that stay connected to the original account.",
    description:
      "Triodec built a Magento application that creates alternative email addresses and phone numbers for an account. These details stay connected to the original account, allowing a person to share the alternative contact information instead of their original details.",
    client: "Account holders",
    industry: "Privacy",
    duration: "In production",
    cover: "/case-studies/magento.jpg",
    coverAlt: "The Magento screen for a stand-in email and phone, in sync with the original account",
    coverCaption: "The alternative email and phone stay in sync with the original account.",
    bullets: ["A stand-in email and phone", "Synced with the original account"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Sharing contact details while keeping original information private",
    challenge:
      "Sharing a personal email or phone number hands over the real contact details. An alternative still has to reach the original account.",
    workEyebrow: "Our work",
    workTitle: "Creating alternative contact details that stay connected",
    solution:
      "We built a Magento application that creates an email address and a phone number for personal use, and syncs them with the original account.",
    featuresEyebrow: "Product features",
    featuresTitle: "Alternative email, phone and account sync",
    highlights: [
      "A new email address, in place of the original",
      "A new phone number, in place of the original",
      "The stand-ins stay in sync with the original account",
      "The original details stay off what gets shared",
    ],
    results: [
      { metric: "Email", label: "A stand-in address" },
      { metric: "Phone", label: "A stand-in number" },
      { metric: "Sync", label: "Tied to the original account" },
      { metric: "Share", label: "The stand-in goes out" },
    ],
    engineeringEyebrow: "What we delivered",
    engineeringTitle: "A Magento application for contact privacy",
    engineeringLead:
      "The delivery was the Magento application that creates the alternative contact details and keeps them tied to the original account.",
    outcomes: [
      "A Magento application that creates the stand-in email and phone",
      "Sync with the original accounts",
      "The contact that gets shared is the stand-in",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Alternative contact details for a Magento account",
        paragraphs: [
          "Triodec built a Magento application that creates an alternative email address and phone number for an account. Those stand-in details stay connected to the original account. A person can share the alternative contact information instead of their original email or phone number.",
          "The application sits in the Magento store admin. A Contact aliases area shows the shared details on one side and the original account on the other. The application is in production.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Keeping primary contact details separate",
        paragraphs: [
          "Sharing a personal email or phone number hands over the real contact details. Once someone has them, they cannot be taken back. Yet people still need to give others a way to reach them.",
          "A second address or number seems like a simple answer, but it only helps if it stays connected to the original account. Otherwise the shared details become a second, disconnected contact, and it is no longer clear who they belong to.",
          "The application therefore had two jobs. It needed to create the stand-in details, and it had to keep them in sync with the original account inside Magento, where the store team manages them.",
        ],
        problemsTitle: "What the alternative details had to do",
        problems: [
          {
            title: "Being reachable means giving away the original details",
            description:
              "The application creates a stand-in email and phone number to share, while the originals stay on the account.",
          },
          {
            title: "An alternative contact can lose its owner",
            description:
              "Each stand-in stays in sync with the original account, so it still belongs to the right person.",
          },
          {
            title: "The store team cannot see what is connected",
            description:
              "The Contact aliases area shows shared and original details side by side, with a synced status and a search across accounts.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Creating alternative contact information",
        paragraphs: [
          "In the store admin, an account can have a shared email and phone, and the original account details stay on the account. The shared contact is what other people see, while the original email and phone stay on the account. A synced status shows that the stand-in details are still tied to that account.",
          "The admin also lists other accounts and provides a search. The person managing the aliases can see which accounts have stand-in details and whether those details are in sync.",
        ],
      },
      {
        eyebrow: "The solution we built",
        title: "Connecting alternative details to an account",
        paragraphs: [
          "We built the Magento application to create the stand-in email and phone and to sync them with the original account. What gets shared is the stand-in. The original details stay off what is shared.",
          "The connection matters as much as the new details. If the alternative email and phone were not kept in sync with the original account, the shared contact would no longer belong to the person it was created for.",
        ],
      },
      {
        eyebrow: "What the application can do",
        title: "Alternative email, phone and account sync",
        features: [
          {
            title: "A stand-in email address",
            description:
              "The application creates a new email address that can be shared in place of the original address.",
          },
          {
            title: "A stand-in phone number",
            description:
              "The application also creates a new phone number that can be shared in place of the original number.",
          },
          {
            title: "Sync with the original account",
            description:
              "The stand-in details stay in sync with the original account. The shared contact remains tied to the person it belongs to.",
          },
          {
            title: "The original details stay on the account",
            description:
              "The original email and phone stay on the account. What other people see is the stand-in contact.",
          },
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "Building the application within Magento",
        paragraphs: [
          "The work was a Magento application, with the contact aliases managed from the store admin. The application creates the stand-in email and phone, and keeps them in sync with the original account.",
        ],
      },
      {
        eyebrow: "What we delivered",
        title: "A Magento application for contact privacy",
        paragraphs: [
          "Triodec delivered a Magento application that creates alternative email addresses and phone numbers and keeps them connected to the original account. The application is in production.",
        ],
      },
    ],
  },
  {
    slug: "role-agents",
    category: "Agents",
    title: "Role agents",
    headline: "Coordinating software development tasks with role-based AI agents.",
    excerpt:
      "An ongoing workflow in which AI agents take on different roles. A person still reviews, approves and merges the work.",
    description:
      "Triodec is developing a workflow in which AI agents take on different roles across software development and business tasks. A CTO agent assigns work, development agents open pull requests, and a QA agent reviews changes against acceptance criteria. A person remains responsible for approving the work and merging changes.",
    client: "Engineering teams",
    industry: "Software",
    duration: "Ongoing",
    tags: ["Ongoing"],
    cover: "/case-studies/role-agents.jpg",
    coverAlt: "Role agents on a board, with a task in review beside its pull request, merge, and deployment",
    coverCaption: "A task in review, with the pull request still waiting for a person to merge and deploy.",
    bullets: ["The CTO assigns the task", "Review, then merge and deploy"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Coordinating work across different roles",
    challenge:
      "The CTO, frontend, backend, QA, marketing and data each keep a separate list. A code change still has to be written, reviewed and merged before it can deploy.",
    workEyebrow: "Current approach",
    workTitle: "Giving each role a defined part of the workflow",
    solution:
      "The CTO plans the work and assigns each task by role. Frontend and backend take a code task in a separate checkout. QA reviews the pull request. A person merges.",
    featuresEyebrow: "How it works today",
    featuresTitle: "From task assignment to review",
    highlights: [
      "The CTO assigns each task to the role that owns it",
      "Frontend and backend open a pull request from their own checkout",
      "QA reviews against the acceptance criteria and can send the work back",
      "The CTO approves, a person merges, and the change can deploy",
    ],
    results: [
      { metric: "Board", label: "Tasks assigned by role" },
      { metric: "Code", label: "A pull request per task" },
      { metric: "Review", label: "QA, then the CTO" },
      { metric: "Release", label: "A person merges, then deploy" },
    ],
    engineeringEyebrow: "Current progress",
    engineeringTitle: "What is being developed",
    engineeringLead:
      "This project is still ongoing. The workflow as it stands today still includes human approval and a merge by a person.",
    outcomes: [
      "Tasks assigned by role, on one board",
      "A pull request opened from the code task",
      "Review by QA, with the work sent back when it fails",
      "Approval by the CTO, then a merge by a person and a deployment",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Role-based agents for development and business tasks",
        paragraphs: [
          "Triodec is developing a workflow in which AI agents take on different roles. The roles currently named are CTO, frontend, backend, QA, marketing and data. A CTO agent assigns work. Development agents open pull requests. A QA agent reviews changes against acceptance criteria. A person remains responsible for merging changes.",
          "This project is ongoing. The current workflow still depends on review, approval and a person merging the change.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Coordinating work across different roles",
        paragraphs: [
          "Software work and the business tasks around it often sit on separate lists. The CTO, frontend, backend, QA, marketing and data each keep track of their own work, so it takes effort to see what is moving and what is waiting.",
          "The handover is usually the harder part. A code change still has to be written, reviewed and merged before it can deploy. If nobody clearly owns the next step, a change can look finished while it is still waiting for review. If the review fails, the task has to go back to the role that wrote it, with a reason.",
          "Using AI agents adds a question of control. An agent can prepare a change, but someone still has to be responsible for what is released. This is ongoing work, and the current workflow is our present answer to that question.",
        ],
        problemsTitle: "What the workflow is being built to solve",
        problems: [
          {
            title: "Work is spread across separate lists",
            description:
              "Tasks for every role sit on one board with the same statuses, and each task shows the role that owns it.",
          },
          {
            title: "Code tasks can interfere with each other",
            description:
              "Frontend and backend agents work in separate checkouts, and each code task has its own pull request.",
          },
          {
            title: "Finished can mean different things",
            description:
              "The QA agent reviews against acceptance criteria and returns the task with what failed.",
          },
          {
            title: "An agent should not release its own work",
            description:
              "The CTO agent can approve a change, but a person does the merge before it can deploy.",
          },
        ],
      },
      {
        eyebrow: "Current approach",
        title: "Giving each agent a defined responsibility",
        paragraphs: [
          "The CTO plans the work and assigns each task to the role that owns it. Frontend and backend take a code task in a separate checkout, so two tasks do not share a branch. The agent opens a pull request and hands it to QA with the acceptance criteria.",
          "QA runs the checks, looks at the screen, and either signs off or returns the task with what failed. The task goes back to the same agent until QA is satisfied. The CTO then approves. The merge stays with a person. After the merge, the change can deploy.",
          "Marketing and data tasks sit on the same board, with the same statuses. Every task keeps a note, so the work is not silent.",
        ],
      },
      {
        eyebrow: "How it works today",
        title: "How tasks move through the workflow",
        steps: [
          {
            title: "The CTO assigns the task",
            description:
              "The CTO agent breaks the work into tasks and assigns each one to the role that owns it.",
          },
          {
            title: "The development agent opens a pull request",
            description:
              "Frontend or backend makes the change in its own checkout and opens a pull request for that task.",
          },
          {
            title: "QA reviews against the acceptance criteria",
            description:
              "QA checks the work and can send it back with what failed. The same agent continues until QA is satisfied.",
          },
          {
            title: "A person merges, then the change can deploy",
            description:
              "The CTO approves. A person merges. After the merge, the change can deploy. A task in review still has merge and deploy ahead of it.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Development, review and human approval",
        paragraphs: [
          "The board shows tasks in statuses such as to do, in progress, in review and shipped. A person can see which role owns a task and whether a pull request is waiting. Human involvement is part of the current workflow. A person merges, and deployment follows that merge.",
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "The systems connecting the agents",
        paragraphs: [
          "The current implementation is the role board, the separate checkout for a code task, the pull request, the QA review against acceptance criteria, the CTO approval, the human merge and the later deployment.",
        ],
      },
      {
        eyebrow: "Current progress",
        title: "What is working and what is still being developed",
        paragraphs: [
          "Today, tasks can be assigned by role on one board. A code task can open a pull request. QA can review it and send it back. The CTO can approve it. A person merges, and the change can deploy. Marketing and data tasks can sit on the same board.",
          "The project remains ongoing.",
        ],
      },
    ],
  },
  {
    slug: "linkedin-prospects",
    category: "Prospects",
    title: "LinkedIn prospects",
    headline: "Using AI to help identify and understand potential clients.",
    excerpt:
      "An ongoing prospect research tool that reads LinkedIn profiles, recent posts and the match with our services, then prepares a suggested solution.",
    description:
      "Triodec is building a prospect research tool that looks at LinkedIn profiles, recent posts and how closely an account matches the services the team provides. It scores these signals and prepares a suggested solution for the account, along with the reasons behind the match.",
    client: "The team finding work",
    industry: "Business development",
    duration: "Ongoing",
    tags: ["Ongoing"],
    cover: "/case-studies/linkedin-prospects.jpg",
    coverAlt: "A LinkedIn prospect with the headline, a post, a confidence, and a proposed solution",
    coverCaption: "The headline, the post, the confidence based on those signals, and the work we would propose.",
    bullets: ["Match, posts, and headline", "A confidence and a proposed solution"],
    challengeEyebrow: "The challenge",
    challengeTitle: "Finding relevant prospects takes research",
    challenge:
      "A headline, a recent post and a profile match can each point a different way. Someone still has to decide whether the account looks like a real prospect.",
    workEyebrow: "Current approach",
    workTitle: "Bringing profile information and business needs together",
    solution:
      "We read LinkedIn for accounts that fit the work. The match, the posts and the headline are separate factors. The result is a confidence based on those available signals, and a proposed solution written for that account.",
    featuresEyebrow: "How it works today",
    featuresTitle: "From account research to a suggested solution",
    highlights: [
      "Accounts read from LinkedIn",
      "The match, the posts and the headline scored apart, then together",
      "A confidence based on the available signals",
      "A proposed solution kept with that account",
    ],
    results: [
      { metric: "Source", label: "LinkedIn" },
      { metric: "Factors", label: "Match, posts, headline" },
      { metric: "Confidence", label: "Based on available signals" },
      { metric: "Offer", label: "A proposed solution" },
    ],
    engineeringEyebrow: "Current progress",
    engineeringTitle: "What is being developed",
    engineeringLead:
      "This project is still ongoing. The tool currently scores the match, the posts and the headline, then keeps a proposed solution with the reason for that match.",
    outcomes: [
      "A search for likely clients on LinkedIn",
      "The match, the posts and the headline scored together",
      "A confidence based on the available signals",
      "A proposed solution kept with the match",
    ],
    sections: [
      {
        eyebrow: "Understanding the project",
        title: "Prospect research for the team finding work",
        paragraphs: [
          "Triodec is building a prospect research tool. It looks at LinkedIn profiles, recent posts and how closely an account matches the services the team provides. It scores those signals and prepares a suggested solution for the account, along with the reasons behind the match.",
          "The tool is for the team finding work. It is an ongoing internal project. The score is a confidence based on the available signals, and a person still decides whether the account is worth pursuing.",
        ],
      },
      {
        eyebrow: "The challenge",
        title: "Why relevant prospect research takes time",
        paragraphs: [
          "Finding a relevant prospect takes more than collecting a list of names. A headline, a recent post and a profile match can each point a different way. Someone still has to decide whether the account looks like a real prospect, and what would be worth offering.",
          "That research is slow when each account has to be read by hand. It is also hard to compare. Without a record of why an account looked promising, the next person has to read the same profile and make the same judgement again.",
          "The tool is still being developed for our own team. Its purpose is to give them a clearer starting point, not to make the decision for them.",
        ],
        problemsTitle: "What the tool is being built to help with",
        problems: [
          {
            title: "The signals do not always agree",
            description:
              "The profile match, the posts and the headline are scored separately, then together, so the team can see which ones line up.",
          },
          {
            title: "The reasoning is easily lost",
            description: "The confidence and the reason for the match are kept with the account.",
          },
          {
            title: "Research still leaves the question of what to offer",
            description:
              "The tool prepares a suggested solution beside the research, and a person decides whether to use it.",
          },
        ],
      },
      {
        eyebrow: "Current approach",
        title: "Bringing account information together",
        paragraphs: [
          "The tool reads LinkedIn for accounts that fit the work. With each account it keeps the headline, a recent post and the profile match. Those factors are scored apart, then together.",
          "A headline and posts about the same problem raise the confidence. A match the posts do not support stays lower. Fit labels for the headline, the post and the profile help the team see which signals lined up.",
        ],
      },
      {
        eyebrow: "How it works today",
        title: "From account research to a suggested solution",
        steps: [
          {
            title: "Read the account",
            description:
              "The tool looks at the LinkedIn profile, including the headline and recent posts, and at how closely the account matches the services the team provides.",
          },
          {
            title: "Score the signals",
            description:
              "The match, the posts and the headline are scored as separate factors, then together. The result is a confidence based on those available signals.",
          },
          {
            title: "Prepare a suggested solution",
            description:
              "The tool writes a proposed solution for that account and keeps it with the reason for the match. The proposal sits beside the research, with the points the offer is based on.",
          },
        ],
      },
      {
        eyebrow: "How people use the system",
        title: "Where human judgement remains important",
        paragraphs: [
          "The score is a confidence based on the available signals. A person still has to decide whether to pursue the account and whether the suggested solution is the right one to offer.",
          "The current output is the research, the confidence and the proposed solution kept with the account. A person reviews that result before deciding what to do next.",
        ],
      },
      {
        eyebrow: "Behind the technology",
        title: "Understanding how closely an account matches",
        paragraphs: [
          "The current workflow reads the LinkedIn profile, scores the match, the posts and the headline, combines those signals into a confidence, and keeps a proposed solution with the reason for the match.",
        ],
      },
      {
        eyebrow: "Current progress",
        title: "What is being developed",
        paragraphs: [
          "Today, the tool can search for likely accounts on LinkedIn, score the match, the posts and the headline, and keep a proposed solution with that match. The project is still ongoing.",
        ],
      },
    ],
  },
];
