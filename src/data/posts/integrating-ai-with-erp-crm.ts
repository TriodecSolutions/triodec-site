import type { Post } from "../posts";

export const integratingAiWithErpCrm: Post = {
  slug: "integrating-ai-with-erp-crm-systems",
  title: "Integrating AI with ERP and CRM Systems: A Practical Guide for Businesses",
  seoTitle: "AI Integration with ERP and CRM Systems",
  seoDescription:
    "A practical guide to AI integration with ERP and CRM systems: APIs, permissions, human approval, and how to tell if the workflow is working.",
  excerpt:
    "The useful AI projects sit on top of the ERP and CRM you already run. They read the record, draft the next step, and stop before they quietly change it.",
  category: "AI",
  date: "December 3, 2026",
  readTime: "10 min read",
  cover:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
  coverAlt: "Laptop on a desk showing business charts and graphs",
  tags: ["AI integration", "ERP", "CRM"],
  related: [
    "ai-pilot-to-production-roadmap",
    "designing-agents-that-do-not-hallucinate",
    "the-quiet-power-of-internal-tools",
  ],
  body: [
    {
      type: "p",
      text: "Finance, sales, and support already live in systems of record. An AI tool that cannot see an invoice, an opportunity, or a case ends up as another window staff forget to open. AI integration with ERP and CRM is the work of letting a model read those records, under the same permissions as the person, and of being very deliberate about anything it is allowed to write back.",
    },
    {
      type: "p",
      text: "The point is not to replace SAP, Salesforce, Workday, ServiceNow, or the industry system you spent years configuring. Those products hold the transactions, the audit history, and the process your auditors already understand. AI business automation works when it shortens a step inside that process. Enterprise AI integration fails when it tries to become a second ledger.",
    },
    {
      type: "callout",
      title: "Short answer",
      text: "Connect AI to the ERP or CRM through the product's API or a governed copy of the data. Let it retrieve and draft first. Require a person, and the system's own permissions, before it posts a financial document, changes a customer commitment, or updates an employee record. Judge success by cases completed cleanly, not by how often the model was invoked.",
    },
    { type: "h2", text: "Why companies are connecting AI to the stack they have" },
    {
      type: "p",
      text: "The repetitive cost in operations is often the hop between systems. A clerk opens the invoice, finds the purchase order, checks the receipt, and types a note. A seller looks up the account, the last three cases, and the contract terms before a call. A team lead exports a report because the dashboard answers a different question than the one in the meeting.",
    },
    {
      type: "p",
      text: "A model is good at reading unstructured text and proposing the next structured step. The ERP and CRM are good at being the place the step is stored, approved, and reported. AI workflow automation that respects that split is easier to explain to finance and to an auditor than a design that stores 'the AI's version' of the customer.",
    },
    { type: "h2", text: "What AI can usefully do with ERP and CRM data" },
    {
      type: "p",
      text: "Think in three depths. Each one has a different risk, and you can stop at the first depth that pays for itself.",
    },
    {
      type: "table",
      caption: "How far the integration is allowed to go",
      headers: ["Depth", "What the system does", "Typical control"],
      rows: [
        [
          "Read and explain",
          "Summarises a record, finds a clause, answers 'what is the status' from the systems of record.",
          "The user only sees rows their own login could open.",
        ],
        [
          "Draft",
          "Prepares a reply, a coding suggestion, a case note, or a report narrative for a person to send or post.",
          "Nothing is written until someone accepts it.",
        ],
        [
          "Write back",
          "Creates or updates a record: a draft bill, a case field, a task, an opportunity note.",
          "The product's validation still runs, and sensitive actions wait for approval.",
        ],
      ],
    },
    {
      type: "p",
      text: "Most companies should live at 'draft' for anything a customer, a supplier, or a regulator will see. Write-back is reasonable for low-risk fields once the draft step has been dull for a while. Dull is the goal.",
    },
    { type: "h2", text: "Illustrative workflows" },
    {
      type: "p",
      text: "These are patterns, not case studies of Triodec clients. The product names are examples of systems teams already run. The same shape applies to other ERPs and CRMs with an API and an audit log.",
    },
    { type: "h3", text: "Invoice processing" },
    {
      type: "p",
      text: "A model reads a supplier invoice, proposes the vendor, the purchase order, the tax, and the lines that do not match the receipt, and parks the exceptions. In an SAP-style setup that proposal becomes a parked document or a comment, and the existing release strategy still decides who can post it. The model does not bypass a tolerance or a segregation-of-duties rule. If the match is ambiguous, the work item goes to the clerk with the conflicting lines highlighted.",
    },
    { type: "h3", text: "Customer support" },
    {
      type: "p",
      text: "ServiceNow, Zendesk, or the case object in Salesforce already holds the history. The integration pulls the case, the entitlement, and the relevant knowledge article, then drafts a reply and a suggested category. An agent sends it. Refunds, credits, and contract changes stay on the approval path the CRM already has. A chatbot on the website can be the front door. The system of record is still the case.",
    },
    { type: "h3", text: "Sales operations" },
    {
      type: "p",
      text: "Before a call, an assistant can assemble the open opportunities, the unpaid invoices, and the last support cases for that account. After the call, it can propose CRM field updates from the notes. A person accepts the update. Automatically overwriting forecast category or close date is how sales leaders stop trusting the tool.",
    },
    { type: "h3", text: "Reporting" },
    {
      type: "p",
      text: "Leaders ask questions that do not match the saved report. A retrieval layer over the data warehouse, or over a tightly scoped query API, can explain a variance in plain language and show the figures it used. The figures should come from the query, not from the model's memory of a similar company. If the user cannot see the underlying rows, they should not see the narrative either.",
    },
    { type: "h3", text: "Internal knowledge" },
    {
      type: "p",
      text: "HR and IT questions often sit in Workday, a policy site, and a ticket history at the same time. Answering 'how do I change my bank account' from a public model, with no link to the current policy, is how you get a confident wrong procedure. Point the retrieval at the owned pages, cite them, and refuse when the pages do not cover the question. [AI chatbots](/ai/ai-chatbots) built this way are a retrieval product with a conversation on the front, not a new HR system.",
    },
    { type: "h2", text: "How the connection actually works" },
    {
      type: "p",
      text: "There are three common paths, and mature projects often use more than one.",
    },
    {
      type: "ul",
      items: [
        "Product APIs. Salesforce, ServiceNow, Workday, and SAP's current product lines expose APIs, but the objects, the authentication, and the rate limits differ. Plan for an integration user with a narrow role, not a shared administrator password.",
        "A governed read model. For reporting and search, copy the fields you need into a store you control, on a schedule, with a record of when it was refreshed. This is often kinder to the ERP than letting a model trigger ad-hoc queries during month-end close.",
        "Event or file drops. Some estates still emit invoices as PDFs or IDocs. That is fine for a first workflow if you are explicit about what the file is allowed to become: a suggestion, not a posted document.",
      ],
    },
    {
      type: "p",
      text: "Retrieval over company information needs the same care as an API. The index is another copy of the business. If a salesperson's login cannot see a contract, the search result for that login cannot see it either. Filtering after the model has already read the text is late. Filter at retrieval time.",
    },
    {
      type: "p",
      text: "Direct database access to an ERP schema is usually a poor trade. The schema is not a public contract, upgrades break it, and you skip the application checks that stop an impossible combination of fields. Use it only when the vendor offers no API for that data and the business has accepted the upgrade risk.",
    },
    { type: "h2", text: "Permissions and data security" },
    {
      type: "p",
      text: "The integration should not be smarter than the access model. A helpful assistant that can summarise any account in the CRM is a data incident waiting for the first shared login.",
    },
    {
      type: "ul",
      items: [
        "Run queries as the user, or as a service account whose role is narrower than the users it serves, and filter to that user's records.",
        "Separate read credentials from write credentials. A drafting tool does not need permission to post.",
        "Keep prompts and logs out of analytics tools that a wider audience can export.",
        "Treat attachments as data. Invoices and contracts in a vector index are still invoices and contracts.",
        "Record which record identifiers were retrieved for each answer, so a later question about access has an answer.",
      ],
    },
    {
      type: "p",
      text: "Provider terms matter here as much as your own network rules. Confirm, in the agreement you actually signed, whether prompts are retained and whether they are used to train models. That answer is product-specific and it changes. Design so that a switch of provider does not require a new map of your ERP.",
    },
    { type: "h2", text: "Human approval on the steps that matter" },
    {
      type: "p",
      text: "Approval is a product decision, not a disclaimer at the bottom of a chat. Decide the actions that pause. Good candidates are anything that moves money, changes a customer-visible commitment, alters master data, or touches payroll and personal data.",
    },
    {
      type: "p",
      text: "The person should see the proposed change and the records it was based on, and should be able to reject it without leaving the tool they already use. Anthropic's tool-use guidance makes the same distinction in product terms: a runner that executes tools automatically is convenient, and a manual check belongs on the calls you are not willing to have happen unattended. Their [tool runner notes](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner) describe that split. You can get the same outcome with another provider. The design point is the pause, not the brand.",
    },
    {
      type: "p",
      text: "Put the pause in the system of record when you can. An SAP release strategy, a Salesforce approval process, or a ServiceNow flow already has an audit trail. An [AI agent](/ai/ai-agents) that creates the draft and lets that flow finish the job is easier to defend than an agent with its own notion of 'approved.'",
    },
    { type: "h2", text: "What implementation asks of the team" },
    {
      type: "p",
      text: "Cost is mostly attention and access, not a licence line you can look up in this article. Budget for the unglamorous parts.",
    },
    {
      type: "ul",
      items: [
        "Time from the people who know the exceptions. A finance lead for invoices. A sales manager for CRM fields. Their review hours belong in the estimate.",
        "Integration work: authentication, a non-production tenant, sandbox data that is realistic and not a dump of production secrets.",
        "The evaluation set: real cases with the outcome you wanted, plus cases that should have been refused.",
        "Run cost: model calls, retrieval, and the extra storage for logs. This is measurable after a week of shadow mode. It is not a number to invent up front.",
        "Change in the procedure. If the clerk's instructions still say 'type it in by hand,' the integration will be bypassed.",
      ],
    },
    {
      type: "p",
      text: "A contained read-and-draft workflow on one object is a different project from write-back across finance. Scope the first release to one object and one action. [AI integrations](/ai/ai-integrations) and [intelligent automation](/ai/intelligent-automation) are the right conversations when that first object is clear and the question is how to wire it without a second system of record.",
    },
    { type: "h2", text: "How to tell whether it is working" },
    {
      type: "p",
      text: "Review a fixed sample every week. Do not let the model grade its own homework. Numbers that survive contact with operations:",
    },
    {
      type: "ul",
      items: [
        "Acceptance rate: how often a person sends the draft with no material change. A low rate means you are adding a step.",
        "Exception quality: when it escalates, is the escalation real. A tool that escalates everything is a router with extra cost.",
        "Downstream corrections: invoices reopened, CRM fields fixed the next day, cases reopened after the reply.",
        "Time on the task, measured on a sample, including the review. Compare with the previous month, not with a theoretical fully manual day.",
        "Access incidents: any answer that included a record the user should not have seen. One of these pauses the rollout.",
      ],
    },
    {
      type: "p",
      text: "If acceptance is high and corrections are low on a boring subset, widen that subset. If corrections cluster on one vendor, one region, or one case type, exclude that slice instead of retraining the whole story you tell leadership.",
    },
    {
      type: "checklist",
      items: [
        "Retrieval respects the same permissions as the person's own login.",
        "Anything customer-facing or financial is still a draft until a person accepts it.",
        "Write-back goes through the ERP or CRM validation and approval path.",
        "A weekly sample covers acceptance, downstream corrections, and access mistakes.",
        "Prompt logs follow the same retention rules as the records they were built from.",
      ],
    },
    { type: "h2", text: "Problems that show up after the demo" },
    {
      type: "ul",
      items: [
        "Sandbox data was tidy. Production has duplicate accounts and a vendor master nobody wants to own.",
        "The API that worked for 50 test records is rate-limited at month end, or the integration user was given a temporary admin role that security will revoke.",
        "The knowledge article the model cites was superseded. Retrieval has no freshness rule.",
        "Staff paste the answer into the ERP and also edit the record, so you now have two versions and no link between them.",
        "A write-back skipped a validation the UI normally enforces, because the API path was more permissive.",
        "Personal data from a support attachment landed in a prompt log a vendor can read.",
      ],
    },
    {
      type: "p",
      text: "The [roadmap from pilot to production](/blog/ai-pilot-to-production-roadmap) is the wider sequence. This article is the part about staying attached to the systems you already trust. If you are deciding whether an agent should touch the CRM at all, read [How we stop agents inventing answers](/blog/designing-agents-that-do-not-hallucinate) before you grant a write scope.",
    },
    {
      type: "p",
      text: "If you want that boundary drawn for a specific ERP or CRM, Triodec's [AI integration](/ai/ai-integrations) work starts from the record, the permission, and the action you are willing to allow. [Contact us](/contact) with the system name and the step you want shortened.",
    },
    { type: "h2", text: "Frequently asked questions" },
    { type: "h3", text: "Do we have to replace our ERP or CRM to use AI?" },
    {
      type: "p",
      text: "No. The practical path is to read and draft against the system you have, through its API or a governed copy of the data, and to let that system keep the transaction, the approval, and the audit history. Replacement is a separate business case.",
    },
    { type: "h3", text: "Can AI post invoices or update opportunities on its own?" },
    {
      type: "p",
      text: "It can be built that way, and for most companies it should not, at least not at first. Let it propose the document or the field change. Let the existing approval path post it. Widen unattended writes only for low-risk fields after the corrections stay rare.",
    },
    { type: "h3", text: "How should permissions work if the model sits in the middle?" },
    {
      type: "p",
      text: "The user should not learn anything through the assistant that their ERP or CRM login would refuse. Enforce that when you retrieve the data, not after the answer is written. Use a narrow integration role for anything the service does on its own, and keep read and write credentials apart.",
    },
    { type: "h3", text: "Which systems can be integrated?" },
    {
      type: "p",
      text: "Any system with a supported API, a reliable export, or a file feed you are willing to treat as an input. Salesforce, SAP, Workday, and ServiceNow are common examples because they are widespread, not because the pattern is unique to them. The limiting factor is usually the quality of the data and the clarity of the action, not the logo.",
    },
    { type: "h3", text: "How do we measure an AI integration?" },
    {
      type: "p",
      text: "Watch how often people accept the draft, how often the downstream record is corrected, how long the task takes including review, and whether anyone saw data they should not have. A rise in model calls without a change in those numbers is not a successful rollout.",
    },
  ],
};
