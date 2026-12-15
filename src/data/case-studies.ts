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
  bullets: string[];
  challenge: string;
  solution: string;
  results: { metric: string; label: string }[];
  outcomes: string[];
  quote?: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bms-portal",
    category: "Operations",
    title: "Business Management System Portal",
    excerpt:
      "One place for sites, work orders, stock, and purchasing, so the office and the field are looking at the same job.",
    description:
      "A portal for field and install teams. Sites, work orders, schedules, stock, bills of material, purchase orders, estimates, vendors, files, and the calendar sit on the same job, so the office and the people on site share one record.",
    client: "Field and install teams",
    industry: "Field operations",
    duration: "In production",
    cover: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    bullets: ["Sites and work orders", "Stock and purchasing"],
    challenge:
      "Jobs, parts, and purchase orders were easy to lose once the work left the office. The people on site and the people buying parts were not looking at the same record.",
    solution:
      "We built and improved a business management portal that keeps the site, the work order, the schedule, the bill of materials, and the purchase order together. Estimates, vendors, files, and the calendar sit on the same job.",
    results: [
      { metric: "Sites", label: "Locations on the job" },
      { metric: "Orders", label: "Work orders and tasks" },
      { metric: "Stock", label: "Parts and bills of material" },
      { metric: "Buying", label: "Purchase orders" },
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
    title: "Occasion Venue Booking Platform",
    excerpt:
      "Bookings, orders, and gift cards for venues and hosts, including the hours when the front desk is already full.",
    description:
      "A booking platform for venues and hosts. Venues, rooms, products, and time slots sit with guest orders, payments, gift cards, coupons, email, and SMS, so the front desk is not juggling separate tools for a single visit.",
    client: "Venues and hosts",
    industry: "Events",
    duration: "In production",
    cover: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80",
    bullets: ["Time slots and orders", "Gift cards"],
    challenge:
      "A venue can sell a time, take a payment, and hand someone a gift card, and still have those three records in different tools.",
    solution:
      "We delivered a booking platform where hosts configure venues, rooms, products, and time slots in one place. Guests place an order, pay, and can buy or redeem a gift card. Coupons, customer mail, and SMS sit next to the order.",
    results: [
      { metric: "Slots", label: "Times a guest can book" },
      { metric: "Orders", label: "Checkout and payment" },
      { metric: "Cards", label: "Gift cards" },
      { metric: "Hosts", label: "Venues and rooms" },
    ],
    outcomes: [
      "Clearer structure for venues, rooms, slots, orders, and gift cards",
      "Architecture work so booking, payment, and messaging stay connected",
      "Code improvements across host setup and guest checkout paths",
      "Database changes that keep orders, customers, and gift cards aligned",
      "Database optimisation for busy booking and redemption traffic",
      "Stronger security around payments, customer data, and account access",
    ],
  },
  {
    slug: "ar-workflow",
    category: "Billing",
    title: "Accounts Receivable Workflow Platform",
    excerpt:
      "Invoices, card and bank payments, and a sync into QuickBooks, so the bill and the books stay together.",
    description:
      "A billing platform for businesses that invoice. Invoices, card and bank payments, customer accounts, SMS notices, and QuickBooks sync stay on one path so the bill and the books do not drift apart.",
    client: "Businesses that invoice",
    industry: "Billing",
    duration: "In production",
    cover: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80",
    bullets: ["Invoices", "QuickBooks"],
    challenge:
      "Sending an invoice, taking the payment, and recording it in the books are three steps. They drift apart when each one lives in its own tool. Payment handling had also grown across separate codebases, which made releases and support harder to keep aligned.",
    solution:
      "We consolidated the product onto a single Rails platform. Application logic was migrated from the earlier Node.js repository into Rails, and two dedicated Rails payment services were brought into the parent application so invoicing, card and bank payments, and QuickBooks sync run in one codebase. Customers and the business stay on the same account, with SMS when a bill needs to go out.",
    results: [
      { metric: "Bills", label: "Invoices" },
      { metric: "Pay", label: "Card and bank payments" },
      { metric: "Books", label: "QuickBooks sync" },
      { metric: "SMS", label: "A note when it matters" },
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
    title: "F2F Conference Registration Platform",
    excerpt:
      "Signup for a conference: sessions, add-ons, and checkout, with a view for the organizer.",
    description:
      "A conference registration platform designed and delivered by Triodec. Events, sessions, pricing, add-ons, attendee checkout, and organizer reports sit together so signup and what was sold stay on one path.",
    client: "Conference organizers",
    industry: "Conferences",
    duration: "In production",
    cover: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
    bullets: ["Sessions and add-ons", "Checkout"],
    challenge:
      "A conference signup is more than a ticket. People pick sessions, add extras, and pay, and the organizer still has to see who is coming. There was no existing product to extend; the registration flow had to be defined end to end.",
    solution:
      "Triodec designed and built the full registration platform. Organizers configure conferences, sessions, and pricing. Attendees choose add-ons and complete checkout. The organizer dashboard and reports show what was sold. Structure, data model, payments, and security were established as part of the delivery.",
    results: [
      { metric: "Events", label: "Conferences" },
      { metric: "Sessions", label: "What people sign up for" },
      { metric: "Add-ons", label: "Extras on the ticket" },
      { metric: "Pay", label: "Checkout" },
    ],
    outcomes: [
      "End-to-end product design for events, sessions, add-ons, and checkout",
      "Application architecture defined for organizer setup and attendee registration",
      "Full codebase delivery covering registration, pricing, payments, and reporting",
      "Database schema built for conferences, sessions, and attendee records",
      "Database optimisation for signup peaks and organizer dashboards",
      "Security controls for payments, attendee data, and organizer accounts",
    ],
  },
];
