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
  short: string;
  long: string;
  icon: LucideIcon;
  overview: string[];
  benefits: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  deliverables: string[];
  useCases: string[];
  outcomes: { value: string; label: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "managed-services",
    title: "Managed Services",
    titlePrefix: "Managed",
    titleAccent: "Services",
    short:
      "Day-to-day support, monitoring, and the tickets your own team should not have to carry.",
    long:
      "We take the day-to-day. Monitoring, the helpdesk, patches, and the calls to your vendors. You get a named team, and a response time you can hold us to.",
    icon: Workflow,
    overview: [
      "A small IT team spends most of the week on tickets, patches, and chasing vendors. A move, a look at the bill, a review of the architecture: that work stays at the bottom of the list.",
      "We take the routine. Endpoints, the network, cloud accounts, and the SaaS apps. Named engineers, a response time written down, and a review every quarter against the numbers you asked for.",
      "The queue gets quieter. The monthly cost is easier to predict. Your own people spend less time on tickets.",
    ],
    benefits: [
      { title: "Someone on the alerts", description: "Someone watches the alerts. Most problems are caught before a user writes in." },
      { title: "A flat monthly fee", description: "One fee. The bill does not jump every time something breaks." },
      { title: "Room to add people", description: "New staff, new offices, and new apps, without standing up a second ops team." },
      { title: "A timed first reply", description: "A first reply with a time you can hold us to. We send the numbers each month." },
    ],
    process: [
      { step: "01", title: "Look", description: "We go through what you run, what's fragile, and what's missing." },
      { step: "02", title: "Move over", description: "Tools, notes, and ownership move across without stopping support." },
      { step: "03", title: "Run it", description: "We monitor, patch, take the tickets, and deal with the vendors." },
      { step: "04", title: "Review", description: "Every quarter we look at cost and uptime, and what to change next." },
    ],
    deliverables: [
      "Monitoring on endpoints, the network, and the cloud",
      "A desk for tickets, with the response time written down",
      "Patches, and a list of the vulnerabilities still open",
      "A review every quarter, covering cost and how often things stayed up",
      "Runbooks your team can open without calling us",
    ],
    useCases: [
      "A company whose IT team is stuck in the ticket queue",
      "Several offices that need the same answer, not a different one in each city",
      "A regulated business that has to show patches and the audit notes",
      "A company adding people faster than it can hire ops staff",
      "Replacing a provider that has gone quiet, or gotten expensive",
    ],
    outcomes: [
      { value: "Monitoring", label: "Endpoints, network, and cloud" },
      { value: "First reply", label: "A time you can hold us to" },
      { value: "Handoff", label: "Notes and ownership moved cleanly" },
    ],
  },
  {
    slug: "it-consulting-advisory",
    title: "IT Consulting & Advisory",
    titlePrefix: "IT Consulting &",
    titleAccent: "Advisory",
    short:
      "Help choosing the technology, and a plan your own team can follow.",
    long:
      "Help deciding what to buy, what to build, and what to leave in place. A written plan, with a budget, that your own team can follow.",
    icon: Users,
    overview: [
      "A vendor is in the room. The board wants an answer next quarter. Inside the company, three people want three different systems. The easy choice is the one that feels safest.",
      "We sit with the people who run it, look at the systems and the team, and write a plan a finance lead can defend and an engineer can start on. We don't get paid by the vendors, and we put that in writing.",
      "If you want the build done with you, we stay. If your team wants to run it, we hand over the notes and step back.",
    ],
    benefits: [
      { title: "A decision the board can read", description: "The technical choice, written so a board can act on it." },
      { title: "No reseller cut", description: "We don't get paid to pick one vendor over another." },
      { title: "A written plan", description: "Phases, a budget, and a name next to each piece of work. A timeline is shared after the approach is clear." },
      { title: "Problems named early", description: "The dependencies and the weak spots, written down before they get expensive." },
    ],
    process: [
      { step: "01", title: "Listen", description: "Meetings with the people who sign off, the people who run ops, and the people who build." },
      { step: "02", title: "Look", description: "The architecture, how the work gets done, what the team can take on, and which vendors are already in the account." },
      { step: "03", title: "Write it down", description: "A phased plan, a budget, a rough return, and who owns each piece." },
      { step: "04", title: "Stay or hand off", description: "We stay through the build, or we hand the notes to your team if you want to run it." },
    ],
    deliverables: [
      "A write-up of what you have now, and the risks in it",
      "A sketch of the target setup, with a few reference designs",
      "A phased plan, with a budget and what has to happen first",
      "A vendor comparison, scored, so the choice is on paper",
      "A short briefing your leadership team can read",
    ],
    useCases: [
      "A look at the technology before a merger or an acquisition",
      "Putting the systems together after two companies become one",
      "A cloud or ERP choice that will cost seven figures",
      "A plan for a pile of old applications",
      "Cover while a technical lead seat is empty",
    ],
    outcomes: [
      { value: "Written", label: "A plan you can share" },
      { value: "Independent", label: "Of any vendor" },
      { value: "Clear", label: "What to do first" },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    titlePrefix: "Cyber",
    titleAccent: "Security",
    short:
      "Access, secrets, and the notes a review asks for, as part of the software we build.",
    long:
      "Access that matches the job, secrets kept out of the code, and written notes when a project has to pass a review.",
    icon: ShieldCheck,
    overview: [
      "A product already has customers, staff, and logins. Someone has admin they do not need. A secret sits in a file. A review asks for a diagram and a written note.",
      "We set access, secrets, and network rules as part of the software. When a project has to pass a review, we write the diagrams and the notes a reviewer asks for.",
      "This page is about that work. It does not describe a round-the-clock security desk.",
    ],
    benefits: [
      { title: "Access that matches the job", description: "Who can sign in, MFA on the accounts, and access limited to the people who need it." },
      { title: "Secrets kept out of the code", description: "Keys and passwords stored the way the team can rotate them." },
      { title: "Notes for a review", description: "Diagrams and a written note when a project has to show how the system is run." },
      { title: "A list of what to fix first", description: "The gaps that matter, written in an order the team can follow." },
    ],
    process: [
      { step: "01", title: "Look", description: "Who can sign in, where secrets live, and what a review would ask for." },
      { step: "02", title: "Fix", description: "Access, secrets, and the network rules around the software." },
      { step: "03", title: "Write it down", description: "Diagrams, a short risk list, and notes the team can open later." },
      { step: "04", title: "Hand over", description: "Your team can run the controls. We stay if you want help on the next review." },
    ],
    deliverables: [
      "Access rules for the people who use the system",
      "Secrets kept out of the code and the repos",
      "A short risk list, in the order to fix them",
      "Diagrams and notes when a review asks for them",
      "Runbooks for who to call and what to check",
    ],
    useCases: [
      "A portal or billing system that has to control who can open it",
      "Software that stores customer or payment details",
      "A project that has to show a diagram and a written note to a reviewer",
      "Tightening access after a near miss",
      "Handing a system to an in-house team with clear security notes",
    ],
    outcomes: [
      { value: "Access", label: "Who can sign in" },
      { value: "Secrets", label: "Kept out of the code" },
      { value: "Notes", label: "For a review, when needed" },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    titlePrefix: "Web",
    titleAccent: "Development",
    short:
      "Sites and web apps that load quickly, and that your team can still change next year.",
    long:
      "Sites and web apps in React and TypeScript, hosted at the edge. Fast on a phone, usable with a keyboard, and still editable a year later.",
    icon: Code2,
    overview: [
      "The site is slow. The CMS was picked because the demo looked nice. The design worked on launch day and got messy after. Nobody has trimmed the tag manager in two years.",
      "We keep the stack small. A design system you can reuse. A load-time budget we hold to. Search, accessibility, and structured data are part of the build.",
      "The site should feel quick on a phone. Search is set up for the queries you care about. The code is something your team can change.",
    ],
    benefits: [
      { title: "Fast on a real phone", description: "Fast on a real phone. We agree a speed target before build." },
      { title: "Pieces you can reuse", description: "A component library that covers a landing page and a logged-in portal." },
      { title: "Search and access", description: "WCAG AA, sensible HTML, structured data, and Core Web Vitals as part of the build." },
      { title: "Room to change the CMS", description: "The front end can move if the CMS or the shop changes." },
    ],
    process: [
      { step: "01", title: "Sort the brief", description: "Who it's for, what you want them to do, how you'll measure it, and how the content is structured." },
      { step: "02", title: "Design", description: "Research, a prototype, and a design system you'll still be using." },
      { step: "03", title: "Build", description: "Engineering, QA, accessibility checks, and a preview for every branch." },
      { step: "04", title: "After launch", description: "A/B tests, a look at what converts, and a performance check each quarter." },
    ],
    deliverables: [
      "A live site on a stack your team can keep",
      "A design system and a component library",
      "Scores for speed, accessibility, and search, taken on launch day",
      "Analytics and experiments wired up",
      "Notes your team can follow without calling us",
    ],
    useCases: [
      "A new marketing site for a B2B product or a services firm",
      "A content or media site with editors and a lot of traffic",
      "A customer or partner portal behind a login",
      "A shop front on Shopify, BigCommerce, or commercetools",
      "An internal product screen, built on a shared design system",
    ],
    outcomes: [
      { value: "Fast", label: "Checked on a real phone" },
      { value: "Reusable", label: "Pieces you can use again" },
      { value: "Accessible", label: "Keyboard and screen-reader ready" },
    ],
  },
  {
    slug: "mobile-development",
    title: "Mobile Development",
    titlePrefix: "Mobile",
    titleAccent: "Development",
    short:
      "iOS and Android apps. Native or shared code, depending on what the product needs.",
    long:
      "iOS and Android apps, native or in React Native. The API, the build pipeline, and the analytics are part of the same build.",
    icon: Smartphone,
    overview: [
      "Store review is strict. People delete a slow app. Old phones, old OS versions, and patchy networks show every shortcut. A rough app costs more to fix than it cost to ship.",
      "We build native and React Native. Smooth use on real devices, accessibility checks, and store submission are part of done.",
      "The app should feel like the phone it runs on. It has to work on the devices your customers carry. A year later, your team should still be able to add a screen.",
    ],
    benefits: [
      { title: "Smooth on the phone", description: "Smooth on the phone. We check it on real devices." },
      { title: "Native or shared", description: "React Native when one codebase is enough. Native when the product needs it. We decide that per app." },
      { title: "Through store review", description: "Submission, review, a rejection, and the rollout. Handled by people who have shipped this before." },
      { title: "After the launch week", description: "Tests, crash and usage numbers, and a codebase you can still change." },
    ],
    process: [
      { step: "01", title: "Agree the scope", description: "Which phones, what done looks like, and how you'll know it worked." },
      { step: "02", title: "Try the hard part", description: "A clickable Figma, and a short spike on the riskiest assumption." },
      { step: "03", title: "Build", description: "Weekly builds on TestFlight and Play's internal track." },
      { step: "04", title: "Ship", description: "Submit it, watch the crashes, answer the ratings, and keep going after launch." },
    ],
    deliverables: [
      "iOS and Android apps live on the stores",
      "The API and the servers behind them",
      "A pipeline that ships TestFlight and Play builds",
      "Dashboards for crashes, speed, and usage",
      "A release note, and the store listing assets",
    ],
    useCases: [
      "A consumer app going to iOS and Android together",
      "An app for technicians, drivers, or inspectors in the field",
      "A patient or member app for a regulated business",
      "Loyalty or a shop, added onto a product you already have on the web",
      "An internal app that replaces paper or a spreadsheet",
    ],
    outcomes: [
      { value: "Smooth", label: "Checked on real devices" },
      { value: "Stable", label: "Watched after launch" },
      { value: "Weekly", label: "Internal builds" },
    ],
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    titlePrefix: "Cloud",
    titleAccent: "Services",
    short:
      "A move onto AWS or Azure, and a watch on the bill after you get there.",
    long:
      "Help picking AWS or Azure, and moving the workloads over. After that we watch the bill, and the setup is written down.",
    icon: CloudCog,
    overview: [
      "The bill climbs on its own. Idle servers, boxes that are too big, storage nobody has opened in a year, and services no one can explain. The account grew faster than anyone was watching it.",
      "We write the infrastructure as code. The move goes in waves, and each wave has a way back. Cost numbers sit with the people who start new services.",
      "It grows when the work grows. It can also get smaller. Finance gets a number they can plan with.",
    ],
    benefits: [
      { title: "AWS or Azure", description: "Picked for the workload and for a system that is already in place." },
      { title: "A way to move", description: "A straight move, or a rebuild. Each wave has a way back." },
      { title: "The bill", description: "A running look at cost, split by team or product." },
      { title: "It stays up", description: "Infrastructure as code, careful deploys, a written recovery plan, and steps the team can follow." },
    ],
    process: [
      { step: "01", title: "Look", description: "A list of what you run, how ready it is to move, and what it costs today." },
      { step: "02", title: "Plan", description: "The target setup, the order of the waves, and how the cutover goes." },
      { step: "03", title: "Move", description: "Cutover in phases. Each wave has a way back." },
      { step: "04", title: "Keep tuning", description: "After you're there, we keep working on cost, speed, and how often it stays up." },
    ],
    deliverables: [
      "A landing zone, written as infrastructure as code",
      "A migration plan: waves, an owner for each, and a way back",
      "A cost dashboard, split by team or product",
      "Runbooks the team can open without calling us",
      "Notes for the platform, and the path a new service should follow",
    ],
    useCases: [
      "Leaving a datacentre, or updating a co-location setup",
      "Moving a regulated workload",
      "A landing zone across many accounts, or many subscriptions",
      "A cloud bill that has gotten away from you",
      "A platform your own engineers can use without a ticket for every environment",
    ],
    outcomes: [
      { value: "Bill watch", label: "Cost by team or product" },
      { value: "Phased move", label: "Each wave has a way back" },
      { value: "Written as code", label: "The setup is documented" },
    ],
  },
];
