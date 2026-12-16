import type { Post } from "../posts";

export const applicationPerformanceOptimization: Post = {
  slug: "application-performance-optimization",
  title: "Application Performance Optimization: How to Identify and Fix the Real Bottlenecks",
  seoTitle: "Application Performance Optimization: Find the Bottleneck",
  seoDescription:
    "Find the real bottleneck before you add hardware. A practical guide to application performance optimization across the front end, APIs, queries, and caching.",
  excerpt:
    "Slow software gets blamed on the server. Often the server is waiting on a query, a chatty API, or a page that ships too much. Measure that before you resize anything.",
  category: "Engineering",
  date: "November 5, 2026",
  readTime: "10 min read",
  cover:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
  coverAlt: "Code on a laptop screen in a dim workspace",
  tags: ["Performance", "Databases", "APIs"],
  related: [
    "cloud-cost-optimization-guide",
    "application-cloud-security-checklist",
    "the-quiet-cost-of-legacy-it",
  ],
  body: [
    {
      type: "p",
      text: "Users describe a slow application as one thing. The trace usually shows several: a page waiting on a large script, an API waiting on a query, a query waiting on a lock, and a lock waiting on a job that should never have been on the request. Application performance optimization is the work of finding which of those is actually on the critical path, and of fixing that one before you buy a larger instance or rewrite the product.",
    },
    {
      type: "p",
      text: "Speed matters in ordinary business terms. A checkout that stalls loses the order. An internal tool that takes eight seconds to open a case gets worked around with a spreadsheet. A nightly job that overruns into the morning becomes an incident. None of those is fixed by a slogan about scalability. They are fixed by a measurement and a change you can reverse.",
    },
    {
      type: "callout",
      title: "Short answer",
      text: "Define the slow action and the latency you will tolerate at a high percentile, not as an average. Trace one real request from the screen or the client to the database and back. Fix the largest contributor on that path. Repeat. Add capacity when the work itself is efficient and the peak still does not fit.",
    },
    { type: "h2", text: "Why averages hide the problem" },
    {
      type: "p",
      text: "An average response time can look fine while the slow requests are bad enough that people complain. Those slow requests are often a different code path: a search with no filter, a customer with ten years of history, a report someone runs at 9 a.m. Track a high percentile, commonly the 95th, for the specific action. 'The API is slow' is not an action. 'Open invoice' and 'save opportunity' are.",
    },
    {
      type: "p",
      text: "For public websites, Google's Core Web Vitals are a shared language for what a visitor feels. Google's current guidance is that a good experience means largest contentful paint within 2.5 seconds, interaction to next paint of 200 milliseconds or less, and cumulative layout shift of 0.1 or less, judged at the 75th percentile of real visits. The [Web Vitals article](https://web.dev/articles/vitals) is the reference, and it changes when Google changes the metrics. Those numbers apply to web pages. They do not describe a batch job or a private API. Give those their own budget.",
    },
    { type: "h2", text: "Where slowness actually comes from" },
    {
      type: "p",
      text: "Use the symptom to choose the first tool, then confirm with a trace. This table is a starting map, not a diagnosis.",
    },
    {
      type: "table",
      caption: "A first place to look, before you assume the server is small",
      headers: ["What people report", "Often worth tracing first"],
      rows: [
        [
          "The page feels late to appear",
          "Large images, render-blocking scripts, a slow document response",
        ],
        [
          "The page appears, then clicks lag",
          "Heavy client work, too many requests, a long task on the main thread",
        ],
        [
          "One screen is slow, others are fine",
          "The API and query behind that screen, including N+1 calls",
        ],
        [
          "It is fine alone and poor at 9 a.m.",
          "Contention, pool exhaustion, a lock, or a job sharing the database",
        ],
        [
          "It got worse after a release",
          "The diff, not the infrastructure. Compare traces from before.",
        ],
      ],
    },
    { type: "h2", text: "Frontend bottlenecks" },
    {
      type: "p",
      text: "On a website or web app, the browser has to download, parse, and run what you sent. Common contributors are images larger than the slot they sit in, third-party tags that block the main thread, and a bundle that includes the admin UI for a public page. Website speed optimization here is mostly subtraction.",
    },
    {
      type: "p",
      text: "Measure on a device and network that resemble your users. A developer laptop on the office network will not show the same largest contentful paint as a mid-range phone. Field data, from real sessions, beats a single lab run. Lab runs are still useful for catching a regression before you ship.",
    },
    {
      type: "p",
      text: "Layout shift is a product bug as much as a performance bug. A button that moves while someone is clicking it creates support tickets that never mention milliseconds. Reserve space for images and late-loading banners.",
    },
    { type: "h2", text: "APIs and the work on the request" },
    {
      type: "p",
      text: "API performance optimization starts with one trace of one request: time in authentication, time in each downstream call, time in serialization, time in the database. If the handler makes forty calls to fetch a list, you have an N+1 problem and a larger instance will wait forty times as well.",
    },
    {
      type: "p",
      text: "Timeouts and retries need a number. A client that retries a slow call three times, quickly, will turn a tired dependency into an outage. Back off, and do not retry a write unless you know it is safe to send twice. Idempotency keys exist for that reason.",
    },
    {
      type: "p",
      text: "Payloads grow quietly. Returning every column, every related record, and a base64 document because the mobile app 'might need it' costs both the database and the phone. Select what the screen renders.",
    },
    { type: "h2", text: "Database queries" },
    {
      type: "p",
      text: "Database performance tuning is where a lot of 'we need more cloud' conversations should have started. Look at the queries that run on the slow action, with a realistic amount of data. An index that makes a ten-row table instant can be irrelevant, or harmful, at a million rows if it does not match the filter and the sort you actually use.",
    },
    {
      type: "p",
      text: "For PostgreSQL, EXPLAIN and EXPLAIN ANALYZE show the plan and, with ANALYZE, the time actually spent. The project documentation for [using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) is the reference for reading that output. Other engines have the same idea under different commands. Read the plan for the query in production's shape: sequential scans on large tables, row estimates that are wildly off, and sorts that spill to disk are the usual flags. Adding an index is a change with a write cost. Add the one the slow query needs, and check that the plan uses it.",
    },
    {
      type: "p",
      text: "Locks and long transactions show up as slowness that moves around. A report that holds a transaction open while it formats a PDF will block the people trying to save. That is not fixed by a bigger database class until you stop doing the formatting inside the transaction.",
    },
    { type: "h2", text: "Caching, used narrowly" },
    {
      type: "p",
      text: "Cache data that is read often, expensive to compute, and acceptable to be slightly stale. Do not cache as a first response to a slow query you have not read. You will cache the wrong thing, and you will have a new system to invalidate.",
    },
    {
      type: "p",
      text: "The cache key has to include everything that changes the result. A shared key for a page that also contains another customer's prices, or another role's fields, is a data leak that presents as a performance feature. If the result depends on the user, the tenant, or the permission, the key depends on them too, or the response should not be cached.",
    },
    {
      type: "p",
      text: "Set a lifetime you can explain. 'Until we remember to clear it' is how a pricing change fails to show up and the incident channel blames the database.",
    },
    { type: "h2", text: "Work that should leave the request" },
    {
      type: "p",
      text: "Sending mail, generating a PDF, calling a slow partner, resizing images, and rebuilding a search document do not need to finish before the user sees a confirmation. Put them on a queue, return the confirmation, and record failure where someone will see it. This is ordinary application design, and it removes more latency than a new instance family in a surprising number of codebases.",
    },
    {
      type: "p",
      text: "The queue then needs its own limit. An unbounded worker pool will protect the web request and knock over the database instead. That is still a bottleneck. You have moved it.",
    },
    { type: "h2", text: "Infrastructure, after the code is understood" },
    {
      type: "p",
      text: "CPU, memory, disk, and network saturation are real. They are the right fix when a trace shows the application is doing reasonable work and the machine is busy doing it. They are the expensive fix when the trace shows a missing index. Look at saturation at the time of the slow requests, not at a daily average that includes the night.",
    },
    {
      type: "p",
      text: "Connection pools are a frequent false shortage. If the pool is exhausted, find out what is holding connections. Raising the pool limit without that answer often raises the number of queries the database is trying to run at once, and everything gets slower together.",
    },
    {
      type: "p",
      text: "Scaling out helps when the work is stateless and the database, the lock, or a single-threaded partner is not the constraint. If every new application node multiplies load on one database, you have purchased a clearer view of the bottleneck. The cost side of 'just add instances' is covered in the [cloud cost guide](/blog/cloud-cost-optimization-guide). Performance and cost should be the same conversation.",
    },
    { type: "h2", text: "Load tests and ongoing monitoring" },
    {
      type: "p",
      text: "A load test is useful when it resembles the real mix: the same actions, the same data volume, and a think-time that is not zero. A test that hammers a health endpoint, or runs against an empty database, will bless an architecture that fails on Monday. Test the action users say is slow.",
    },
    {
      type: "p",
      text: "In production, keep a trace or a structured log that can answer 'where did this request spend its time' for a slow example. Alert on the percentile and the error rate of the important actions, and on saturation of the database. A CPU alert on a web node, alone, will page you for the wrong layer often enough that people mute it.",
    },
    { type: "h2", text: "When the architecture does have to change" },
    {
      type: "p",
      text: "Some limits are structural. A single database that is the system of record for a workload it cannot serve, a synchronous chain of six services for a click, or a report running on the transactional store during the trading day. Split those when measurement says the simpler fixes are done. A rewrite of the whole application is rarely the first structural change that pays. Extract the slow path.",
    },
    {
      type: "p",
      text: "Application scalability is the ability to add capacity where the measurement says it helps, and to refuse work you cannot do yet. Queues, read replicas for genuine read-heavy reporting, and moving blobs out of the database are boring changes. They are usually enough. A new distributed architecture is occasionally enough, and it brings operational cost you should be able to name before you start.",
    },
    { type: "h2", text: "A performance audit checklist" },
    {
      type: "checklist",
      items: [
        "Name the slow action and the percentile you will call unacceptable.",
        "Capture one trace of that action in a production-like environment.",
        "Check the front end only if the user is waiting on the browser: weight, main thread, layout shift.",
        "Count downstream calls. Collapse N+1 queries and chatty APIs.",
        "Read the query plan on realistic data before you add an index or a replica.",
        "Move mail, documents, and partner calls off the request when the user does not need the result inline.",
        "Review cache keys for correctness and staleness, not only for hit rate.",
        "Look at saturation and pool exhaustion at the time of the slow requests.",
        "Load-test the action with production-like data before you call a resize done.",
        "Write down the before and after for the same percentile, on the same action.",
      ],
    },
    { type: "h2", text: "How to know the change worked" },
    {
      type: "p",
      text: "Compare the same action, the same percentile, before and after, with enough requests that one quiet hour cannot flatter you. Watch the error rate beside the latency. A faster timeout that fails more often is not an improvement. Watch the database and the queue, because a local win that moves the pile-up downstream will show up there within a day.",
    },
    {
      type: "p",
      text: "Keep the previous configuration. If the number does not move, revert and look at the next contributor on the trace. Stacking three hopeful changes makes the next incident harder to explain.",
    },
    {
      type: "p",
      text: "Triodec's [web development](/solutions/web-development) work treats load time as part of the build, not a later campaign. When the slow path is an older system, [cloud services](/solutions/cloud-services) and application modernization are how you change the hosting without guessing at the bottleneck. If you have a trace, or even a screen name and a time of day, [contact us](/contact). The first question we will ask is which action is slow, and what it is waiting on.",
    },
    { type: "h2", text: "Frequently asked questions" },
    { type: "h3", text: "Should we upgrade the server first?" },
    {
      type: "p",
      text: "Upgrade when the trace shows efficient work and the machine is saturated at the moment users feel the pain. If the request is waiting on a query, a lock, or a fan-out of API calls, a larger server waits more expensively. Spend an afternoon on one trace before you change the instance.",
    },
    { type: "h3", text: "Which metric should we optimize?" },
    {
      type: "p",
      text: "The latency of a named action at a high percentile, plus the error rate. For a public website, also watch Core Web Vitals on real user data. Averages and server CPU, on their own, will send you after the wrong fix.",
    },
    { type: "h3", text: "Do we need a caching layer?" },
    {
      type: "p",
      text: "Only for data that is expensive, frequently read, and safe to reuse, with a key that includes tenant and permission where those change the result. Fix an obviously bad query first. A cache in front of a mistake becomes a second source of truth.",
    },
    { type: "h3", text: "Will a rewrite make it fast?" },
    {
      type: "p",
      text: "A rewrite can remove an architectural limit, and it can also rebuild the same N+1 calls in a new language. Extract and measure the slow path before you fund a replacement of the whole system. Many production systems get their time back from indexes, fewer round trips, and moving work off the request.",
    },
    { type: "h3", text: "How do performance and cloud cost relate?" },
    {
      type: "p",
      text: "Wasteful queries and chatty designs increase both latency and the bill. Right-sizing a slow, inefficient service makes it cheaper and still slow. Find the bottleneck, then decide whether the remaining peak needs more capacity. That capacity is a legitimate cost when the work is already lean.",
    },
  ],
};
