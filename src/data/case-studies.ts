export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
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
  challenge: string;
  solution: string;
  /** Product capabilities, shown under the metric row when present. */
  highlights?: string[];
  /** Extra screenshots, shown after the situation and the work. */
  figures?: { src: string; alt: string; caption: string }[];
  results: { metric: string; label: string }[];
  outcomes: string[];
  quote?: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bms-portal",
    category: "Operations",
    title: "Business Matrix Solutions",
    excerpt:
      "Job management for contractors and trades. Tasks, the crew, the calendar, stock, estimates, and invoices sit in one portal.",
    description:
      "Business Matrix Solutions builds My Business Portal for contractors, trades, and service companies. Jobs, the people on them, the calendar, customers, inventory, estimates, and invoices share one record. The same portal opens on a desktop, a tablet, or a phone, in the office or on the job.",
    client: "Contractors and trades",
    industry: "Trade and service",
    duration: "In production",
    cover: "/case-studies/business-matrix-solutions.jpg",
    coverAlt: "My Business Portal on a phone, tablet, laptop, and desktop",
    coverCaption: "The same portal on the desk and on the job.",
    bullets: ["Jobs, crew, and calendar", "Estimates, invoices, and stock"],
    challenge:
      "A contractor can keep the job in one place, the schedule in another, the parts list in a spreadsheet, and the invoice in email. The person on site and the person sending the estimate are not looking at the same record.",
    solution:
      "We built and improved My Business Portal so the job, the crew, the schedule, the stock, the estimate, and the invoice stay together. The dashboard shows tasks, priorities, and how the work is moving. The office assigns a job, sets a deadline, and can see who is on it. Inventory and orders sit next to that job. An estimate goes to the customer, and the invoice and the payment stay on the same account.",
    highlights: [
      "A dashboard for the tasks, priorities, and progress on the jobs in front of the team",
      "A live view of who is working, what they are on, and when it is due",
      "Assigning jobs, setting priorities, and following the crew from one place",
      "Inventory and orders, so the next job is not waiting on a missing part",
      "Estimates a customer can read, then invoices and payment tracking on the same account",
      "Accounting, the calendar, customers, inventory, and the work itself, without a second tool for each",
      "The same record on a desktop, a tablet, or a phone",
    ],
    figures: [
      {
        src: "/case-studies/my-business-portal.jpg",
        alt: "Field work from My Business Portal: wiring, a cut, a roof, and a crew on a house",
        caption: "Work from the job, kept with the record.",
      },
    ],
    results: [
      { metric: "Jobs", label: "Tasks and crew" },
      { metric: "Schedule", label: "Calendar and deadlines" },
      { metric: "Bills", label: "Estimates and invoices" },
      { metric: "Stock", label: "Inventory and orders" },
    ],
    outcomes: [
      "Clearer product structure so office and field workflows sit in one place",
      "Architecture updates that make new modules easier to add without breaking the job record",
      "Code cleanup and steadier releases for day-to-day portal use",
      "Database improvements for sites, work orders, stock, and purchasing",
      "Database optimisation so common job and inventory lookups stay responsive",
      "Stronger access controls and security around accounts, files, and purchasing data",
    ],
  },
  {
    slug: "occasion",
    category: "Bookings",
    title: "Occasion",
    excerpt:
      "Booking for classes, workshops, and events. A one-off, a series, a drop-in, and the front desk all land on the same calendar.",
    description:
      "Occasion is booking software for businesses that run classes, workshops, and events. A host sets up a one-time session, a multi-week series, a camp, a drop-in, or a private event. Guests book on the site, by phone, or at the desk. The calendar, the waitlist, checkout, coupons, gift cards, reminders, and check-in stay on that listing.",
    client: "Studios and event hosts",
    industry: "Classes and events",
    duration: "In production",
    cover: "/case-studies/occasion.jpg",
    coverAlt: "Occasion, the booking platform for classes, workshops, and events",
    coverCaption: "One-time sessions, a series, a drop-in, or a private event, on the same calendar.",
    bullets: ["Classes, series, and drop-ins", "Waitlist and check-in"],
    challenge:
      "A studio can sell a class, keep a waitlist in a text thread, and take the payment somewhere else. The person at the desk and the person booking online are not looking at the same seats.",
    solution:
      "We built and improved Occasion so the listing, the calendar, and the guest stay together. Hosts embed a calendar on their site and take a booking online, by phone, or at the front desk. A sold-out class can hold a waitlist and offer the seat when one opens. Checkout can carry a coupon or a gift card, and payment can run through Square or Stripe. Confirmation, a reminder, and a note after class go out on their own. Guests check in from a link on a phone or a tablet, without a separate login.",
    highlights: [
      "A calendar the host can brand and embed on their own site",
      "One-time sessions, multi-week series, camps, drop-ins, and private events",
      "A waitlist that tells the next person when a seat opens",
      "Bookings from the website, the phone, and the front desk on one calendar",
      "Checkout in the host's logo and colours, with coupons and gift cards",
      "Confirmation, a reminder, and a follow-up, plus a note when someone leaves without booking",
      "Check-in from a link on a phone or a tablet, with no extra login",
      "Customer records, rosters, and a text or email to the people on a class",
    ],
    results: [
      { metric: "Classes", label: "Sessions, series, drop-ins" },
      { metric: "Calendar", label: "Embedded on the site" },
      { metric: "Seats", label: "Waitlist and check-in" },
      { metric: "Pay", label: "Coupons and gift cards" },
    ],
    outcomes: [
      "Clearer structure for listings, calendars, orders, and gift cards",
      "Architecture work so booking, payment, and reminders stay connected",
      "Code improvements across host setup and guest checkout",
      "Database changes that keep orders, customers, credits, and gift cards aligned",
      "Database optimisation for busy booking and check-in traffic",
      "Stronger security around payments, customer data, and account access",
    ],
  },
  {
    slug: "ar-workflow",
    category: "Billing",
    title: "AR Workflow",
    excerpt:
      "AI follow-up on unpaid invoices for contractors on QuickBooks. Email, text, and voicemail go out on a schedule, and the customer can pay from the message.",
    description:
      "AR Workflow is accounts receivable software for contractors who use QuickBooks Online. AI follows up on the invoices a business chooses, by email, text, and a delivered voicemail. When a customer replies, AI drafts the answer and the team approves it before it sends. The message can include a card or ACH payment link, and the invoice and the payment stay in sync with QuickBooks.",
    client: "Contractors on QuickBooks",
    industry: "Accounts receivable",
    duration: "In production",
    cover: "/case-studies/ar-workflow.jpg",
    coverAlt: "AR Workflow following up on a past-due invoice by email, text, and voicemail",
    coverCaption: "Email, a text, and a voicemail on the schedule the business sets, with QuickBooks still the books.",
    bullets: ["Email, text, and voicemail", "QuickBooks and payment links"],
    challenge:
      "The job is done, and the invoice is still open. Someone has to remember the email, the text, and the call, then remember again next week. When the office is busy, the follow-up slips, and the books get updated later.",
    solution:
      "We consolidated AR Workflow onto a single Rails platform. Application logic moved from the earlier Node.js repository into Rails, and two payment services came into the parent application, so follow-up, payment, and QuickBooks sync run in one codebase. The business connects QuickBooks Online, picks the invoices, and sets the channels, the tone, and how often a customer hears from them. AI sends the routine email, text, and voicemail. A reply is drafted for the team to approve. Disputes, a missed promise to pay, and an account that needs a real call are flagged. The customer can pay by card or ACH from the message, and the payment syncs back to QuickBooks.",
    highlights: [
      "Connect QuickBooks Online and bring open invoices in without typing them again",
      "Choose the invoices, the contacts, the channels, the tone, and how often customers hear from you",
      "Personalised email and text on that schedule, with a payment link on the message",
      "A delivered voicemail for the routine reminder, not a live phone call",
      "When a customer replies, AI drafts the answer and the team approves it before it sends",
      "Disputes, missed payment promises, and accounts that need a call rise to the top",
      "Card or ACH payment from the message, then the balance syncs back to QuickBooks",
      "Start with one invoice, and pause or stop a workflow at any time",
    ],
    results: [
      { metric: "Email", label: "A reminder they can open" },
      { metric: "Text", label: "A short note, on schedule" },
      { metric: "Voice", label: "A voicemail, no one dials" },
      { metric: "Books", label: "QuickBooks stays current" },
    ],
    outcomes: [
      "Platform consolidation from a Node.js codebase into a unified Rails application",
      "Merger of two standalone Rails payment repositories into the parent billing platform",
      "Clearer architecture for invoices, settlement, and QuickBooks synchronisation",
      "Code and data-model hardening across billing, payments, and customer accounts",
      "Database redesign and optimisation for invoice lists, payment history, and sync reliability",
      "Enhanced security for payment credentials, financial data, and account access",
    ],
  },
  {
    slug: "f2f",
    category: "Conferences",
    title: "Face to Face",
    excerpt:
      "Conference booking for sessions, speakers, and add-ons. Each organisation has its own admin panel, and attendees pay at checkout.",
    description:
      "Face to Face is a conference and booking platform. An organisation plans sessions, speakers, and add-ons in one place. Attendees book and pay. Each organisation has its own admin panel, and each speaker has a page.",
    client: "Conference organisers",
    industry: "Conferences",
    duration: "In production",
    cover: "/case-studies/face-to-face.jpg",
    coverAlt: "A Face to Face registration page with the venue, the dates, ticket options, and add-ons",
    coverCaption: "The venue, the dates, and the add-ons on one registration page.",
    bullets: ["Sessions, speakers, and add-ons", "An admin panel per organisation"],
    challenge:
      "A conference signup is sessions, speakers, extras, and payment, and more than one organisation may run events on the same system. The booking flow had to be defined from the start.",
    solution:
      "Triodec designed and built Face to Face from the interface through to deployment. Organisers plan sessions and speakers, and set optional add-ons. Each organisation has its own admin panel. Attendees book what they want and pay. Speaker pages sit with the session plan, so the programme and the signup stay on one path.",
    highlights: [
      "Sessions, speakers, and add-ons planned from one place",
      "Attendees book a session and pay, with more than one payment method",
      "A page for each speaker on the programme",
      "An admin panel for each organisation",
      "Optional add-ons on the same registration",
      "Several organisations can run events on the platform at once",
    ],
    results: [
      { metric: "Sessions", label: "What people book" },
      { metric: "Speakers", label: "A page for each one" },
      { metric: "Add-ons", label: "Chosen at checkout" },
      { metric: "Panels", label: "One per organisation" },
    ],
    outcomes: [
      "End-to-end product design for sessions, speakers, add-ons, and checkout",
      "Architecture for more than one organisation, each with its own admin panel",
      "Full codebase from the interface through registration, payments, and deployment",
      "Database schema for conferences, sessions, speakers, and attendee records",
      "Database optimisation for signup peaks and organiser dashboards",
      "Security controls for payments, attendee data, and organiser accounts",
    ],
  },
  {
    slug: "gms",
    category: "Commerce",
    title: "GMS",
    excerpt:
      "Electronics stores for more than one region. A visitor lands on the store for their country, with that language, tax, shipping, and trade-in.",
    description:
      "GMS is a trade-in and storefront platform for electronics. A visitor is sent to the store for their region. That store has its own language, prices, tax, shipping, returns, and trade-in. The catalogue and the orders stay in sync with the ERP.",
    client: "Regional electronics stores",
    industry: "Electronics",
    duration: "In production",
    cover: "/case-studies/gms.jpg",
    coverAlt: "The GMS store, with a trade-in campaign and the device catalogue",
    coverCaption: "The store for that region, with the trade-in and the catalogue on one page.",
    bullets: ["A store for each region", "Trade-in, tax, and shipping"],
    challenge:
      "Language, tax, shipping, prices, returns, and the trade-in change from one country to the next. Each region needs its own store, and the catalogue still has to match the ERP.",
    solution:
      "We built one Rails platform that sends each visitor to the store for their region. Language, prices, tax, shipping, returns, and the trade-in follow that store. A new region is another store on the same platform, with its own admin and storefront. The catalogue and the orders stay in sync with the ERP.",
    highlights: [
      "A visitor opens the store for their country",
      "Language, prices, tax, and shipping follow that store",
      "Returns and the trade-in use the rules for that region",
      "The trade-in and the device catalogue sit on the same storefront",
      "Another region is another store, on the same platform",
      "The catalogue and the orders stay in sync with the ERP",
    ],
    results: [
      { metric: "Stores", label: "One for each region" },
      { metric: "Locale", label: "Language, tax, shipping" },
      { metric: "Trade-in", label: "The local rules" },
      { metric: "ERP", label: "Catalogue and orders" },
    ],
    outcomes: [
      "A proxy that sends each visitor to the store for their region",
      "Architecture for language, pricing, tax, shipping, and returns per store",
      "Storefront and admin that can take another region on the same platform",
      "ERP integration so the catalogue and the orders stay together",
      "A Rails application for the stores, the trade-in, and the admin",
      "Deployment for the stores and the routing in front of them",
    ],
  },
  {
    slug: "aais",
    category: "Security",
    title: "AAIS",
    excerpt:
      "Awareness software for a suspicious email. A Gmail add-in, an Outlook add-in, and the APIs that take the report.",
    description:
      "AAIS is cybersecurity software that trains people to notice a fake message. Triodec worked on the application in Django: the APIs, a Gmail add-in, an Outlook add-in, and the documentation for them.",
    client: "Security teams",
    industry: "Cybersecurity",
    duration: "In production",
    cover: "/case-studies/aais.jpg",
    coverAlt: "An AAIS report button on a suspicious payment email",
    coverCaption: "A report from the inbox, with the message and the checks on the same screen.",
    bullets: ["Gmail and Outlook add-ins", "APIs and documentation"],
    challenge:
      "A suspicious email is easy to delete and hard to hand to the security team. The report has to start in the mailbox the person already has open, and the application has to receive it through an API.",
    solution:
      "We worked on the AAIS application in Django. The Gmail add-in and the Outlook add-in sit in the inbox, so a person can report the message they are reading. The APIs carry that report into the application. The documentation describes the APIs and the add-ins for the people who run them.",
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
    outcomes: [
      "API work so the mailbox add-ins and the application stay connected",
      "A Gmail add-in and an Outlook add-in in the inbox people already use",
      "Documentation for the APIs and the add-ins",
      "Django application work around those integrations",
    ],
  },
  {
    slug: "dacche",
    category: "Access",
    title: "Dacche",
    excerpt:
      "An access request that starts in Azure AD. A person approves or rejects by email, and an approval updates the user in SAP.",
    description:
      "Dacche is an access request tool. It reads the person from Azure AD, sends an approve or reject email, and on approval sends the update to SAP.",
    client: "IT teams",
    industry: "Identity",
    duration: "In production",
    cover: "/case-studies/dacche.jpg",
    coverAlt: "An access request that reads Azure AD, asks for approval by email, and updates SAP",
    coverCaption: "The directory, the email, and the SAP update on one request.",
    bullets: ["Azure AD and an approval email", "The update goes to SAP"],
    challenge:
      "A new account has to be checked before it exists in SAP. The request, the approval, and the update were separate.",
    solution:
      "We built a web application that reads the person from Azure AD. The approver gets an email and can approve or reject. An approval sends the payload to SAP so the user record is updated.",
    highlights: [
      "The request reads the person from Azure AD",
      "An email to approve or reject",
      "An approved request sends the update to SAP",
      "The web app is deployed for the team that runs it",
    ],
    results: [
      { metric: "Azure", label: "The person, from the directory" },
      { metric: "Email", label: "Approve or reject" },
      { metric: "SAP", label: "The user record updates" },
      { metric: "App", label: "One request, end to end" },
    ],
    outcomes: [
      "Azure AD and Microsoft Graph so the request starts from the directory",
      "An email flow for approve and reject",
      "The payload to SAP after an approval",
      "Deployment of the web application",
    ],
  },
  {
    slug: "cosmo-chemistry",
    category: "Industry",
    title: "Cosmo Chemistry",
    excerpt:
      "The public site for a chemicals company. The pages and the words, so a buyer can see the work and ask.",
    description:
      "Cosmo Chemistry supplies and makes industrial chemicals. Triodec built the frontend and wrote the content, so the company, the products, and the way to enquire sit on one site.",
    client: "Chemical buyers",
    industry: "Chemicals",
    duration: "In production",
    cover: "/case-studies/cosmo-chemistry.jpg",
    coverAlt: "The Cosmo Chemistry site, with the company name and a way to request a quote",
    coverCaption: "The company, the products, and a way to ask, on one site.",
    bullets: ["Frontend", "The words on the pages"],
    challenge:
      "A buyer needs a site they can read. The pages and the words had to be settled together.",
    solution:
      "We built the frontend and wrote the content. The site introduces the company and the products, and a buyer can ask from the page they are on.",
    highlights: [
      "A frontend a buyer can move through",
      "The words for the company and the products",
      "A way to ask from the site",
    ],
    results: [
      { metric: "Pages", label: "The company and the products" },
      { metric: "Words", label: "Written for the site" },
      { metric: "Ask", label: "A quote from the page" },
      { metric: "Site", label: "One place to read it" },
    ],
    outcomes: [
      "Frontend for the public site",
      "Content for the company and the products",
      "The pages and the words kept on one build",
    ],
  },
  {
    slug: "indotech",
    category: "Inspection",
    title: "Indotech",
    excerpt:
      "A site for a third-party inspection agency. The layout, the service pages, the words, and the search setup.",
    description:
      "Indotech inspects goods and advises on quality for buyers. Triodec designed and built the site: the layout, the service pages, the content, and the search setup.",
    client: "Buyers and importers",
    industry: "Inspection",
    duration: "In production",
    cover: "/case-studies/indotech.jpg",
    coverAlt: "The Indotech services page, with the warehouse, the trucks, and the company name",
    coverCaption: "The services page, with the warehouse behind the company name.",
    bullets: ["Layout and service pages", "Content and search"],
    challenge:
      "A buyer looking for an inspection needs a page that explains the work, and that page has to be findable.",
    solution:
      "We designed the layout, wrote the content, and built the site around the inspection work. Search was part of the build, so the pages can be found.",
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
    outcomes: [
      "Layout and interface for the public site",
      "Service pages for the inspection work",
      "Content written for those pages",
      "Search setup so the site can be found",
    ],
  },
  {
    slug: "solidus",
    category: "Open source",
    title: "Solidus",
    excerpt:
      "Merged work on Solidus and its extensions. A brand on a product, permalink history for taxons, subscriptions, and extensions brought onto Solidus 4.",
    description:
      "Solidus is the open-source commerce framework. Triodec merged changes on the core, the starter storefront, subscriptions, and several extensions, so a store on a current Solidus can keep using them.",
    client: "Stores on Solidus",
    industry: "Commerce",
    duration: "Open source",
    cover: "/case-studies/solidus.jpg",
    coverAlt: "The Solidus sample store, with the bottles and the tote on the homepage",
    coverCaption: "The public Solidus store. The work is in the project.",
    bullets: ["Core, storefront, and subscriptions", "Extensions on Solidus 4"],
    challenge:
      "A store on a newer Solidus still needs the extensions it already runs. The catalogue still needs a brand, and a category still needs its old address after the link changes.",
    solution:
      "We merged the changes into Solidus and into the extensions. A product can read its brand from a taxonomy. A taxon keeps a history of its permalink, and the starter storefront sends the old address to the new one. Subscriptions run on Solidus 4.4, and a line can be subscribed only when the product allows it. Related products, the redirector, static pages, zip zones, multi-domain, and virtual gift cards were updated for Solidus 4.",
    highlights: [
      "A brand on a product, read from the Brands taxonomy",
      "Permalink history for taxons, with redirects on the starter storefront",
      "Subscriptions on Solidus 4.4, and a check that the product can be subscribed",
      "Related products, the redirector, static pages, zip zones, multi-domain, and virtual gift cards on Solidus 4",
    ],
    results: [
      { metric: "Brand", label: "On the product" },
      { metric: "Address", label: "Old taxon links redirect" },
      { metric: "Subscriptions", label: "On Solidus 4.4" },
      { metric: "Extensions", label: "Brought onto Solidus 4" },
    ],
    outcomes: [
      "Brand selection on a product, through a configurable selector",
      "Permalink history for taxons",
      "Redirects for taxon permalinks and product slugs on the starter storefront",
      "Subscriptions updated for Solidus 4.4, with a check on subscribable products",
      "Compatibility work merged for related products, the redirector, static pages, zip zones, multi-domain, and virtual gift cards",
    ],
  },
  {
    slug: "gmail-addon",
    category: "Add-on",
    title: "Gmail add-on",
    excerpt:
      "A Gmail add-on and a Chrome extension for in-house use. From a message, they save the contact and a note.",
    description:
      "Triodec built a Gmail add-on and a Chrome extension for use inside the company. From a message, either one saves the contact information and a note, so both stay with the mailbox.",
    client: "In-house teams",
    industry: "Internal tools",
    duration: "In production",
    cover: "/case-studies/gmail-addon.jpg",
    coverAlt: "The Gmail add-on open on a message, and the Chrome extension that saved the same contact",
    coverCaption: "The add-on on the message, and the Chrome extension beside it.",
    bullets: ["Gmail add-on and Chrome extension", "Contacts and notes from the message"],
    challenge:
      "A contact and a note taken from a message tend to land in a separate list. The person writing them is already in the mailbox.",
    solution:
      "We built a Gmail add-on and a Chrome extension for in-house use. From the message, each one saves the contact information and a note.",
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
    outcomes: [
      "A Gmail add-on for saving contacts",
      "A Chrome extension for the same save",
      "Notes stored with those contacts",
      "Built for in-house use",
    ],
  },
  {
    slug: "magento",
    category: "Privacy",
    title: "Magento",
    excerpt:
      "A Magento application that creates a stand-in email and phone, and keeps them in sync with the original account.",
    description:
      "Triodec built a Magento application so a person can use a new email address and phone number. Those stand-ins stay in sync with the original account, and the original details stay off what gets shared.",
    client: "Account holders",
    industry: "Privacy",
    duration: "In production",
    cover: "/case-studies/magento.jpg",
    coverAlt: "The Magento screen for a stand-in email and phone, in sync with the original account",
    coverCaption: "The stand-in email and phone, in sync with the original account.",
    bullets: ["A stand-in email and phone", "Synced with the original account"],
    challenge:
      "Sharing a personal email or phone number hands over the real account. A stand-in still has to reach that account.",
    solution:
      "We built a Magento application that creates an email address and a phone number for personal use, and syncs them with the original account. What gets shared is the stand-in.",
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
    outcomes: [
      "A Magento application that creates the stand-in email and phone",
      "Sync with the original accounts",
      "The contact that gets shared is the stand-in",
    ],
  },
  {
    slug: "role-agents",
    category: "Agents",
    title: "Role agents",
    excerpt:
      "One agent for the CTO, frontend, backend, QA, marketing, and data. The CTO assigns the task. Code opens as a pull request. QA can send it back. The CTO approves, a person merges, and the change can deploy.",
    description:
      "Triodec is running one agent for each role. The CTO breaks the work into tasks and assigns each task to the role that owns it. Frontend and backend make the change in their own checkout and open a pull request. QA checks it against the acceptance criteria and either signs off or sends it back. The CTO approves. The merge waits for that review, and a passed review can deploy. Marketing and data use the same board.",
    client: "Engineering teams",
    industry: "Software",
    duration: "Ongoing",
    tags: ["Ongoing"],
    cover: "/case-studies/role-agents.jpg",
    coverAlt: "Role agents on a board, with a task in review beside its pull request, merge, and deployment",
    coverCaption: "A task in review, with the pull request still to be merged and deployed.",
    bullets: ["The CTO assigns the task", "Review, then merge and deploy"],
    challenge:
      "The CTO, frontend, backend, QA, marketing, and data each keep a separate list. A code change still has to be written, reviewed, and merged before it can deploy, and a failed review has to go back to the person who wrote it.",
    solution:
      "The CTO plans the work and assigns each task by role. Frontend and backend take a code task in a separate checkout, so two tasks do not share a branch. The agent opens a pull request and hands it to QA with the acceptance criteria. QA runs the checks, looks at the screen, and either signs off or returns the task with what failed. The task goes back to the same agent until QA is satisfied. The CTO then approves. The merge stays with a person. After the merge, the change can deploy. Marketing and data tasks sit on the same board, with the same statuses, and every task keeps a note so the work is not silent.",
    highlights: [
      "The CTO assigns each task to the role that owns it",
      "Frontend and backend open a pull request from their own checkout",
      "QA reviews against the acceptance criteria and can send the work back",
      "The CTO approves, a person merges, and the change can deploy",
      "Marketing and data tasks stay on the same board",
    ],
    results: [
      { metric: "Board", label: "Tasks assigned by role" },
      { metric: "Code", label: "A pull request per task" },
      { metric: "Review", label: "QA, then the CTO" },
      { metric: "Release", label: "A person merges, then deploy" },
    ],
    outcomes: [
      "Tasks assigned by role, on one board",
      "A pull request opened from the code task",
      "Review by QA, with the work sent back when it fails",
      "Approval by the CTO, then a merge and a deployment",
    ],
  },
  {
    slug: "linkedin-prospects",
    category: "Prospects",
    title: "LinkedIn prospects",
    excerpt:
      "A search for likely clients on LinkedIn. The match, the posts, and the headline set a confidence, and the same pass proposes the work.",
    description:
      "Triodec is building a search for likely clients on LinkedIn. It reads the match with the work we do, the posts, and the headline. Each factor is scored on its own. Together they give a confidence that the account could become a client, and a proposed solution for that account.",
    client: "The team finding work",
    industry: "Business development",
    duration: "Ongoing",
    tags: ["Ongoing"],
    cover: "/case-studies/linkedin-prospects.jpg",
    coverAlt: "A LinkedIn prospect with the headline, a post, a confidence, and a proposed solution",
    coverCaption: "The headline, the post, the confidence, and the work we would propose.",
    bullets: ["Match, posts, and headline", "A confidence and a proposed solution"],
    challenge:
      "A headline, a recent post, and a profile match each point a different way. Someone still has to decide if the account is a real prospect, how sure that is, and what to offer.",
    solution:
      "We read LinkedIn for accounts that fit the work. The match, the posts, and the headline are separate factors. A headline and posts about the same problem raise the confidence. A match the posts do not support stays lower. The result is a confidence that the account could become a client, and a proposed solution written for that account, kept with the reason for the match.",
    highlights: [
      "Accounts read from LinkedIn",
      "The match, the posts, and the headline scored apart, then together",
      "A confidence that the account could become a client",
      "A proposed solution kept with that account",
    ],
    results: [
      { metric: "Source", label: "LinkedIn" },
      { metric: "Factors", label: "Match, posts, headline" },
      { metric: "Confidence", label: "How likely a client" },
      { metric: "Offer", label: "A proposed solution" },
    ],
    outcomes: [
      "A search for likely clients on LinkedIn",
      "The match, the posts, and the headline scored together",
      "A confidence on whether the account could become a client",
      "A proposed solution kept with the match",
    ],
  },
];
