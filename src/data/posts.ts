import { aiPilotToProduction } from "./posts/ai-pilot-to-production";
import { integratingAiWithErpCrm } from "./posts/integrating-ai-with-erp-crm";
import { serverMigrationChecklist } from "./posts/server-migration-checklist";
import { cloudCostOptimization } from "./posts/cloud-cost-optimization";
import { applicationPerformanceOptimization } from "./posts/application-performance";
import { applicationCloudSecurity } from "./posts/application-cloud-security";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "checklist"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** Document title before the site name. Falls back to `title`. */
  seoTitle?: string;
  /** Meta and social description. Falls back to `excerpt`. */
  seoDescription?: string;
  category: string;
  date: string;
  readTime: string;
  cover: string;
  coverAlt?: string;
  tags: string[];
  /** Slugs of articles to show after this one. */
  related?: string[];
  body: PostBlock[];
};

export const posts: Post[] = [
  aiPilotToProduction,
  integratingAiWithErpCrm,
  serverMigrationChecklist,
  cloudCostOptimization,
  applicationPerformanceOptimization,
  applicationCloudSecurity,
  {
    slug: "the-quiet-cost-of-legacy-it",
    title: "What the old systems cost",
    excerpt:
      "The most expensive systems are usually the ones nobody talks about. Here is how to see the real cost, and start taking them apart without a rewrite.",
    category: "Strategy",
    date: "May 2, 2025",
    readTime: "9 min read",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    tags: ["Modernization", "Cost", "Architecture"],
    body: [
      { type: "p", text: "Most leadership teams underestimate what their old systems cost. The line on the budget, the licence, the hosting, the maintenance contract, is rarely the whole bill. The rest sits in teams, in quarters, and in decisions that never get made because the platform under them cannot take a change." },
      { type: "p", text: "We've spent the last three years helping mid-market companies untangle systems that were built when the business looked different. The more important an old platform is, the harder it is to talk about it honestly." },
      { type: "h2", text: "Where the money goes" },
      { type: "p", text: "When we look at one of these, we split the cost five ways. The hosting and licence bill is usually the smallest." },
      { type: "ul", items: [
        "Every new system has to be glued to the old one, and that glue is rarely free.",
        "Unsupported runtimes, missing patches, and login flows that block the security work.",
        "People put off the next project because nobody wants to estimate against a system that keeps moving.",
        "Senior engineers spend the week keeping the platform up, instead of building the next thing.",
        "One retiring contractor, or one product the vendor is ending, can stall a whole department.",
      ]},
      { type: "callout", title: "A useful question for your next leadership meeting", text: "If this system disappeared tomorrow, how many people in the company would notice in the first hour? In the first week? The answer usually reveals where the hidden cost lives." },
      { type: "h2", text: "Why a rewrite is almost never the right answer" },
      { type: "p", text: "A full rewrite fails for the same reason people attempt it. The system is too central, too poorly understood, and too tied up with the business to replace in one move. The teams that get through it treat the work as several years of small replacements." },
      { type: "h3", text: "What has worked" },
      { type: "ol", items: [
        "Steady it first. Spend 60 to 90 days cutting the incidents, adding a way to see what the system is doing, and naming an owner.",
        "Find a seam. Pick the smallest piece that can be replaced behind a stable interface. Usually one workflow.",
        "Run the new piece beside the old one, through an interface, until people trust it.",
        "Turn the old piece off on purpose. Each retirement is its own small project: who to tell, how the data moves, and a way back.",
      ]},
      { type: "quote", text: "The teams that get this done do small, boring work every quarter. That beats a heroic rewrite.", cite: "From a Triodec engagement debrief" },
      { type: "h2", text: "Signals it's time to start" },
      { type: "ul", items: [
        "Onboarding a new engineer to a core system takes more than a month.",
        "A simple change requires sign-off from three or more teams.",
        "You can't safely deploy on a Friday — or any day, really.",
        "Audit and compliance work is consuming an outsized share of engineering capacity.",
      ]},
      { type: "p", text: "If two or more of those feel familiar, the cost is already there. Seeing it is the first step. Taking it apart is the work of the next few quarters, and it is almost always cheaper than leaving it, even when the spreadsheet does not show that yet." },
    ],
  },
  {
    slug: "what-good-soc-actually-looks-like",
    title: "What a good SOC looks like",
    excerpt: "Most SOC proposals are won on logos, not on what the team can do. A checklist for judging managed detection, past the marketing.",
    category: "Cyber Security",
    date: "April 18, 2025",
    readTime: "10 min read",
    cover: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    tags: ["SOC", "MDR", "MITRE ATT&CK"],
    body: [
      { type: "p", text: "Buying managed detection and response is one of the highest-stakes procurement decisions a security team makes. It's also one of the least transparent. Vendors compete on dashboards and brand recognition; the actual capability you're paying for is hidden two layers behind a salesperson." },
      { type: "p", text: "We've helped enough clients leave providers that were not doing the job. The difference between a security operation and an alerting service with a logo shows up fast. Here is the short version of what to look for, and what to ignore." },
      { type: "h2", text: "Detection coverage you can check" },
      { type: "p", text: "Ask a provider to walk through their coverage against MITRE ATT&CK for the techniques that matter in your environment. Not the slide. The rule list, with the date each rule was last tuned." },
      { type: "ul", items: [
        "Which techniques are covered by signature-based detections versus behavioural analytics?",
        "How often is each detection reviewed, tested and retired?",
        "What is the false-positive rate per detection, and how is it measured?",
      ]},
      { type: "callout", title: "Red flag", text: "If the answer involves a number larger than 'thousands of detections' and no story about how they're maintained, you're buying noise, not coverage." },
      { type: "h2", text: "Response, with real SLAs" },
      { type: "p", text: "Mean-time-to-detect and mean-time-to-respond are the metrics that matter, and they should be backed by contractual SLAs with credits for misses. Ask for the last four quarters of MTTR data segmented by severity." },
      { type: "h3", text: "Questions worth asking" },
      { type: "ol", items: [
        "What is your median MTTR for high-severity incidents over the last 12 months?",
        "Who has the authority to isolate a host or disable an account, and how fast can they do it?",
        "Can you show us a redacted incident report from a real engagement?",
      ]},
      { type: "h2", text: "Engineering culture, not just analyst headcount" },
      { type: "p", text: "Strong SOC team we've worked with look more like product teams than call centres. They have a detection engineering pipeline, version control on rules, dedicated tuning capacity and a feedback loop from analyst to engineer that closes in days, not months." },
      { type: "quote", text: "An MDR provider without detection engineers is a help desk with extra logs. You can tell within fifteen minutes of a technical conversation which one you're talking to." },
      { type: "h2", text: "What to ignore" },
      { type: "ul", items: [
        "AI-powered claims with no description of the underlying detection logic.",
        "Dashboards full of green lights that don't map to any business risk.",
        "Threat intel feeds counted as a feature instead of an input to detection engineering.",
      ]},
      { type: "p", text: "Good SOCs are boring on the surface and rigorous underneath. If a vendor demo feels more exciting than the conversation about their engineering process, the priorities are inverted." },
    ],
  },
  {
    slug: "cloud-migration-without-the-drama",
    title: "Cloud migration without the drama",
    excerpt: "Phased moves that have worked on teams that run this kind of cutover, including the hard ones.",
    category: "Cloud",
    date: "March 30, 2025",
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    tags: ["Cloud", "Migration", "Playbook"],
    body: [
      { type: "p", text: "The riskiest part of a cloud migration is rarely the technology. It's the change around it. New on-call rotations, an unfamiliar bill, and a team that has run a data centre for a decade now asked to think in regions and IAM policies." },
      { type: "p", text: "We've cut over financial systems, hospital scheduling platforms and manufacturing telemetry pipelines. The pattern that works is always the same: small waves, real rehearsals, tested rollback." },
      { type: "h2", text: "The four phases we run every time" },
      { type: "ol", items: [
        "Discover. List the workloads, the dependencies, the data flows, and the people who own them.",
        "Design. Pick a target setup for each workload, and write down the cost and how it will be run.",
        "Rehearse. Cut over to a parallel environment, run a realistic load, and measure it.",
        "Cut over. Run the wave with a tested way back, then turn the old one off.",
      ]},
      { type: "callout", title: "The dress rehearsal is non-negotiable", text: "We have never had a clean cutover that wasn't preceded by at least one full dress rehearsal under realistic load. Skipping it doesn't save time; it just moves the failure into production." },
      { type: "h2", text: "What we plan for that teams forget" },
      { type: "ul", items: [
        "DNS and certificate ownership — usually held by someone who left two years ago.",
        "Outbound IPs that downstream partners have allow-listed.",
        "Batch jobs that run once a quarter and only on the legacy host.",
        "A watch on the bill before the first workload lands, not after the first invoice.",
      ]},
      { type: "h2", text: "Org change is half the project" },
      { type: "p", text: "We pair every migration with time for the team that will run the new environment. Without that, the move works and the day-to-day slowly gets worse. With it, the team owns what we built and keeps improving it after we leave." },
      { type: "quote", text: "Cutover day should be the most boring day of the project. If it's exciting, something earlier in the plan went wrong." },
    ],
  },
  {
    slug: "designing-agents-that-do-not-hallucinate",
    title: "How we stop agents inventing answers",
    excerpt: "When an agent invents an answer, the model is rarely the whole problem. Retrieval, tools, checks, and a person on the risky steps.",
    category: "AI",
    date: "March 12, 2025",
    readTime: "11 min read",
    cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    tags: ["Agents", "RAG", "Evals"],
    body: [
      { type: "p", text: "Many production AI failures share the same root. Somebody treated the model as the product. The model is one part. The product is the system around it: what it can look up, which tools it can call, how you test a change, when a person has to step in, and whether you can see what it did." },
      { type: "h2", text: "Four parts of an agent that holds up" },
      { type: "ol", items: [
        "Every claim traces back to something the agent looked up, not to what the model remembers.",
        "Actions go through a typed list, with a schema for each one, not a free-form function call.",
        "Every change to the prompt, the model, or the search runs against a saved test set before it ships.",
        "Risky actions wait for a person, with the reasoning attached.",
      ]},
      { type: "h2", text: "Retrieval is where the work is" },
      { type: "p", text: "Most of the reliability comes from the retrieval layer. How you split the documents, which embedding model you use, whether you mix keyword and vector search, how you re-rank, and how fresh the source is. Those choices decide whether the agent is reading something, or making it up." },
      { type: "callout", title: "One step that helps", text: "Make the model cite the chunk it used for each claim. The drop in invented answers shows up right away, and you can measure it." },
      { type: "h2", text: "A test set, on every change" },
      { type: "p", text: "Every agent we ship has a test set that runs on every change. It grows with every incident and every report from a user. Without that, you are guessing." },
      { type: "h3", text: "What goes in an eval set" },
      { type: "ul", items: [
        "Happy-path queries that the agent should answer correctly.",
        "Adversarial queries designed to elicit hallucination.",
        "Out-of-scope queries the agent should refuse.",
        "Real production queries that previously failed.",
      ]},
      { type: "quote", text: "If you can't show me your eval set, I can't trust your agent. That's it. That's the whole rule." },
      { type: "h2", text: "Humans in the loop, deliberately" },
      { type: "p", text: "Not every action needs a person's approval. The ones that move money, send a message outside the company, or change something you cannot undo usually do. Design that path early. Adding it after launch is painful and slow." },
    ],
  },
  {
    slug: "the-quiet-power-of-internal-tools",
    title: "The tools customers never see",
    excerpt: "The software with the best return this year is probably the one customers never see.",
    category: "Engineering",
    date: "February 24, 2025",
    readTime: "7 min read",
    cover: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80",
    tags: ["Internal tools", "DX", "Productivity"],
    body: [
      { type: "p", text: "Internal tools rarely get the budget they deserve, and almost always return it five times over. A two-week build that saves an operations team an hour a day pays back in a quarter. A platform that removes a recurring bottleneck pays back forever." },
      { type: "h2", text: "Why they get neglected" },
      { type: "ul", items: [
        "No customer-facing revenue line, so they lose every prioritisation fight.",
        "The people who feel the pain don't speak the language of product roadmaps.",
        "Engineers building them get less visible credit than those shipping customer features.",
      ]},
      { type: "h2", text: "How to do them well" },
      { type: "p", text: "Treat internal tools like products. A named owner. A list of what comes next. A count of who uses it, and how much time it saves. The tools that matter most often have no owner and no numbers. Put those in place first." },
      { type: "callout", title: "One number that changes the conversation", text: "For each internal tool, track minutes saved per week, per person. Add it up. Multiply by what those people cost. The number is usually larger than anyone expected." },
      { type: "quote", text: "The best operations teams we work with all have one thing in common: a small platform team that treats them as customers." },
    ],
  },
  {
    slug: "buying-vs-building-in-the-age-of-ai",
    title: "When to buy a super intelligent tool, and when to build one",
    excerpt: "A way to decide when to use an off-the-shelf model, and when to build your own, before a year and a budget are gone.",
    category: "Strategy",
    date: "February 8, 2025",
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
    tags: ["AI", "Strategy", "Build vs buy"],
    body: [
      { type: "p", text: "The default should be to integrate, not to build. Most teams underestimate what it takes to run their own model. The data pipeline, the test set, the on-call rotation, the safety reviews, and the cost as usage grows." },
      { type: "h2", text: "When buying is right" },
      { type: "ul", items: [
        "The capability is common. A reasonable model would do.",
        "Your data isn't unique enough to justify the operational overhead.",
        "Speed to value matters more than long-term unit economics.",
      ]},
      { type: "h2", text: "When building is right" },
      { type: "ul", items: [
        "The workload is core to your differentiation, not adjacent to it.",
        "Your data is proprietary and meaningfully better than what's publicly available.",
        "You have, or can hire, the team to run the system for years, not just to ship the first version.",
      ]},
      { type: "callout", title: "The middle path most teams miss", text: "Integrate first to learn the shape of the problem in production. Once you know what good looks like, then decide whether building gives you a real edge." },
      { type: "quote", text: "Every AI build decision we've seen regret was made before the team had run the integrate-first version in production for a quarter." },
      { type: "p", text: "The choice is the same as any other build-or-buy decision. Start small, measure it, and only build your own once you have evidence from the version you bought." },
    ],
  },
];
