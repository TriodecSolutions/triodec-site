import type { Post } from "../posts";

export const applicationCloudSecurity: Post = {
  slug: "application-cloud-security-checklist",
  title: "Application and Cloud Security: A Practical Checklist for Growing Businesses",
  seoTitle: "Application Security Best Practices and Cloud Checklist",
  seoDescription:
    "Application security best practices for a growing business: access, MFA, APIs, secrets, encryption, logging, backups, and cloud controls you can maintain.",
  excerpt:
    "Security for a growing company is mostly access, secrets, patches, and the ability to notice when something looks wrong. A checklist beats a scare story.",
  category: "Cyber Security",
  date: "October 28, 2026",
  readTime: "10 min read",
  cover:
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=80",
  coverAlt: "Padlock resting on a laptop keyboard",
  tags: ["Security", "Cloud", "Access"],
  related: [
    "what-good-soc-actually-looks-like",
    "application-performance-optimization",
    "server-migration-checklist-minimal-downtime",
  ],
  body: [
    {
      type: "p",
      text: "A ten-person company can get away with a shared admin password longer than it should. A company with customers, a cloud account, contractors, and a second product cannot. The attack does not need to be sophisticated. It needs one old account, one key in a repository, or one API that trusts whatever user id the caller sends. Application security best practices are the ordinary controls that close those doors, kept up as the company changes.",
    },
    {
      type: "p",
      text: "This is a working checklist for owners and IT managers, not a claim that any list makes you safe. Cloud security best practices have the same shape as application ones: decide who can do what, protect the credentials, keep the software you run current, and make sure you would notice a bad week. If you are buying a detection service, the separate note on [what a good SOC looks like](/blog/what-good-soc-actually-looks-like) is about that purchase. This article is about the controls on the software and the account.",
    },
    {
      type: "callout",
      title: "Short answer",
      text: "Turn on multi-factor authentication for email and cloud administration, give people the minimum access their job needs, keep secrets out of code, patch what you run, log the actions that matter, and test that you can restore a backup. Review it when someone joins, when someone leaves, and when you ship a new service.",
    },
    { type: "h2", text: "What changes as the company grows" },
    {
      type: "p",
      text: "Early on, the people who built the system are the people who operate it, and informal access works until it does not. Growth adds contractors, a finance tool, a support team, a second cloud account, and an integration that was granted whatever role made the error go away. Each of those is reasonable on the day. Together they are an access problem.",
    },
    {
      type: "p",
      text: "The OWASP Top 10 is a consensus list of the most serious web application risks, updated as the industry's data changes. The 2025 edition still puts broken access control first. Security misconfiguration moved up, and software supply chain failures expanded the older category about vulnerable components. You do not need to memorize ten labels to act on that. It means: check who can reach which record, check the defaults you left on, and check the libraries and build plugins you did not write. The [OWASP Top 10 project](https://owasp.org/www-project-top-ten/) is the list itself. Treat it as a backlog, not as a score.",
    },
    { type: "h2", text: "Identity, MFA, and least privilege" },
    {
      type: "p",
      text: "Identity and access management is the control that makes the others matter. If anyone can become an administrator, encryption is a detail.",
    },
    {
      type: "ul",
      items: [
        "One account per person. Shared inboxes for administration make it impossible to say who changed a firewall rule.",
        "Multi-factor authentication on email, the VPN, the source host, and the cloud console. Email is the account people use to reset the others, so it comes first. CISA's [MFA guidance](https://www.cisa.gov/mfa) is a plain public explanation. Prefer phishing-resistant methods, such as a hardware key or a platform passkey, for administrators.",
        "Role-based access that matches the job. A developer who deploys does not also need to be the only person who can delete backups, and a support agent does not need production database credentials to read one customer's status.",
        "Remove access when the person or the contractor leaves, in the same week, including SaaS tools and the CI system.",
        "Review administrator lists on a schedule. They grow. They rarely shrink on their own.",
      ],
    },
    {
      type: "p",
      text: "Least privilege is a direction, not a weekend in which you lock everyone out and halt the business. Start with the cloud root or global admin, the production database, and the email super-users. Those three are where a single extra login does the most harm.",
    },
    { type: "h2", text: "APIs" },
    {
      type: "p",
      text: "APIs are the application, for most products that have a mobile client or a partner integration. The mistakes are consistent. An endpoint trusts an identifier in the request and returns that customer's record. A token issued for a mobile app never expires. An admin route sits on the same host with no extra check because it was 'internal' and then the host became reachable.",
    },
    {
      type: "p",
      text: "Authenticate every route that is not deliberately public. Authorize against the record, not only against the fact that a token was valid. Rate-limit authentication and anything expensive. The [OWASP API Security project](https://owasp.org/API-Security/) collects these failures in one place if you want a longer list for an engineering review. Rotate credentials that have been in a shipped client. You should assume a mobile binary can be read.",
    },
    { type: "h2", text: "Secrets and credentials" },
    {
      type: "p",
      text: "Keys in a repository, in a chat log, or in a container image are how a private API becomes a public one. The [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) is a practical reference: keep secrets out of source, inject them at runtime from a store you can audit, and rotate them when someone who could see them leaves.",
    },
    {
      type: "ul",
      items: [
        "Use the cloud provider's secret store or a dedicated manager. A spreadsheet of production passwords is not a manager.",
        "Different secrets for development, staging, and production. A staging leak should not open production.",
        "No long-lived keys in laptops for the CI job. The pipeline has its own identity.",
        "When a secret has been exposed, rotate it. Deleting the commit does not un-clone the repository.",
      ],
    },
    { type: "h2", text: "Encryption in transit and at rest" },
    {
      type: "p",
      text: "Encryption in transit means clients and services talk over TLS, including the ones inside your network that people describe as private. Internal HTTP survives until the day a misrouted request or a curious tenant proves the network was not as private as the diagram.",
    },
    {
      type: "p",
      text: "Encryption at rest is table stakes for disks, databases, and backups, and on AWS and Azure it is often available as a setting you should confirm rather than assume. It protects a stolen disk and a misplaced snapshot. It does not stop an application bug or a valid login from reading the data. Access control still does that work. Manage the keys, and know who can disable the setting.",
    },
    { type: "h2", text: "Network boundaries" },
    {
      type: "p",
      text: "Infrastructure security at this scale is a short list of openings. Administrative ports are not on the public internet. Databases accept connections from the application, not from the world. The cloud console is behind MFA and, where you can, a restriction on which networks may use the most powerful roles.",
    },
    {
      type: "p",
      text: "Security groups, network security groups, and firewalls drift. A rule added for a vendor demo in April is still there in October. Export the rules a few times a year and delete the ones nobody can explain. A migration is a natural moment to do this, which is one reason the [server migration checklist](/blog/server-migration-checklist-minimal-downtime) treats allow-lists as a work item rather than an afterthought.",
    },
    { type: "h2", text: "Dependencies, images, and patches" },
    {
      type: "p",
      text: "You run code you did not write: libraries, container base images, plugins, and the build action that publishes them. The 2025 OWASP list treats failures in that supply chain as their own category because the impact, when it happens, is high, and because teams struggle to see it in a normal application test. Practical steps are less dramatic than the category name.",
    },
    {
      type: "ul",
      items: [
        "A bill of what you ship, and a person who can upgrade it. Alerts with no owner become a muted channel.",
        "Pin and review dependency changes. Auto-merge of every patch is convenient until a patch is the incident.",
        "Rebuild images so they pick up operating-system fixes. A container that has not been rebuilt in a year is an old server with extra steps.",
        "Remove applications and plugins you no longer use. The abandoned admin plugin is a common front door.",
      ],
    },
    { type: "h2", text: "Logging, and what you do when a log looks wrong" },
    {
      type: "p",
      text: "OWASP's 2025 list names security logging and alerting failures as their own risk. The useful version for a growing business is specific. Log authentication, privilege changes, access to sensitive records where you can do it without logging the sensitive data itself, and administrative actions in the cloud account. Protect the logs. An attacker who can edit them has edited the story of the week.",
    },
    {
      type: "p",
      text: "Decide, in writing, who gets called and what they can do in the first hour: disable an account, revoke a key, take a system off the internet. A tool that collects logs and a page that nobody reads is not a response plan. You do not need a large security department to have those names and that first hour written down.",
    },
    { type: "h2", text: "Backups you have restored" },
    {
      type: "p",
      text: "Backups are a security control because ransomware and simple mistakes both end at the same question: can you get yesterday's data back from a copy the incident cannot delete. Keep a copy in an account or a vault the application administrators do not use day to day. Test a restore. A backup that has never been restored is a hope.",
    },
    {
      type: "p",
      text: "Know the recovery point you practiced, not the one in the sales brochure of the backup product. If the test restore took a day, the business should hear 'a day' before it hears 'we have backups.'",
    },
    { type: "h2", text: "How the team builds and ships" },
    {
      type: "p",
      text: "Secure software development, at a size that does not have a separate security department, fits in the pipeline you already have.",
    },
    {
      type: "ul",
      items: [
        "Review changes that touch authentication, authorization, and anything that handles payment or personal data. The rest of the review can stay ordinary.",
        "Separate production credentials from the laptops developers use.",
        "Run a dependency and secret scan in the pipeline, and fail the build on a known leaked key.",
        "Give staging data that is useful and not a full copy of production personal data, unless you have treated staging with production controls.",
        "Keep the production deploy reversible. A security fix you cannot ship quickly is a control you do not have yet.",
      ],
    },
    {
      type: "p",
      text: "Performance work and security work meet in a few places: verbose debug endpoints left on, admin tools exposed for convenience, and logs so detailed they become a second database of customer data. The [performance guide](/blog/application-performance-optimization) is about finding bottlenecks. While you are in that code, notice the routes that should not be reachable at all.",
    },
    { type: "h2", text: "A security checklist" },
    {
      type: "checklist",
      items: [
        "MFA on email, cloud administration, source control, and remote access. Phishing-resistant MFA for admins where you can.",
        "Named accounts only. No shared root password in a note.",
        "Administrators listed, and access removed when people leave.",
        "APIs check the caller's right to the specific record, not only that a token exists.",
        "Secrets in a manager, not in git, chat, or images. Production secrets differ from staging.",
        "TLS on services, including internal ones. Encryption at rest confirmed on disks, databases, and backups.",
        "Administrative ports and databases are not open to the internet.",
        "A way to see vulnerable dependencies, and a person who can ship the upgrade.",
        "Logs for sign-in, privilege changes, and cloud admin actions, stored where the app admin cannot quietly edit them.",
        "A written first hour: who is called, and how an account or a key is revoked.",
        "A backup restore you have actually done, from a copy a compromised admin cannot delete.",
        "The same list revisited when you add a product, a vendor, or a new cloud account.",
      ],
    },
    { type: "h2", text: "Reviews that continue" },
    {
      type: "p",
      text: "A checklist run once before a launch decays. Put a short review on the calendar: new administrators, secrets older than your rotation habit, public-facing ports, and dependencies with a known fix you have not shipped. An external review or a penetration test is useful before you handle more sensitive data, or when a customer asks a question you cannot answer from your own notes. It does not replace the monthly habits. A test report with twenty findings and no owner is a PDF.",
    },
    {
      type: "p",
      text: "Triodec's [cyber security](/solutions/cyber-security) work is this kind of practical control: access that matches the job, secrets out of the code, and notes a review can read. It is not a round-the-clock detection desk. [Cloud services](/solutions/cloud-services) and [managed services](/solutions/managed-services) cover the account, the patches, and the day-to-day watch when your own team is already full. If you want the checklist walked against a real account, [contact us](/contact) and say which systems hold customer data. That is enough to start.",
    },
    { type: "h2", text: "Frequently asked questions" },
    { type: "h3", text: "Do small companies need the same security as a bank?" },
    {
      type: "p",
      text: "No. You need controls matched to what you hold and who can reach it. MFA, least privilege on the cloud admin, secrets out of code, patches, logs of admin actions, and a tested backup are the baseline once customers trust you with data. A bank's control set is larger because its obligations and its attackers are different. Copying the labels without the operations does not help.",
    },
    { type: "h3", text: "Is encryption enough?" },
    {
      type: "p",
      text: "Encryption protects data from someone who obtains a disk or who is sitting on the network without the keys. It does not replace authentication and authorization. A valid user, or a bug that returns another customer's record, reads plaintext the application has already decrypted.",
    },
    { type: "h3", text: "How often should we review access?" },
    {
      type: "p",
      text: "Remove access in the same week someone leaves. Review the administrator list at least quarterly, and whenever you add a major SaaS tool or a contractor. Waiting for an annual audit means the extra admin lives there for most of the year.",
    },
    { type: "h3", text: "What is the first thing to fix if we have done very little?" },
    {
      type: "p",
      text: "MFA on email and on the cloud administrator accounts, then unique logins instead of shared ones, then a look through the code history for secrets. Those three reduce the most common ways into a young company's systems. Then work the rest of the checklist.",
    },
    { type: "h3", text: "Does this replace a SOC or a penetration test?" },
    {
      type: "p",
      text: "No. This is the hygiene those services assume. A detection service watches for bad activity. A penetration test looks for holes on a given week. Neither one turns on MFA or takes a key out of a repository for you. Do the checklist, and use testing and monitoring where the data justifies the cost.",
    },
  ],
};
