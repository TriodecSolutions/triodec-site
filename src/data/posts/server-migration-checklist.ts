import type { Post } from "../posts";

export const serverMigrationChecklist: Post = {
  slug: "server-migration-checklist-minimal-downtime",
  title: "Server Migration Without Unplanned Downtime: A Practical Step-by-Step Guide",
  seoTitle: "Server Migration Checklist for Minimal Downtime",
  seoDescription:
    "A server migration checklist for moving workloads with a planned window: inventory, backups, testing, DNS, cutover, and a rollback you have rehearsed.",
  excerpt:
    "Downtime gets expensive when it is a surprise. A server move can stay inside a window you chose, if the rehearsal and the way back are real.",
  category: "Cloud",
  date: "November 20, 2026",
  readTime: "11 min read",
  cover:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
  coverAlt: "Illuminated server racks in a data centre aisle",
  tags: ["Migration", "Servers", "Downtime"],
  related: [
    "cloud-migration-without-the-drama",
    "cloud-cost-optimization-guide",
    "application-cloud-security-checklist",
  ],
  body: [
    {
      type: "p",
      text: "Companies move servers because the hardware is ageing, the data centre contract is ending, a region is wrong for the users, or the team can no longer patch what it runs. The technology for copying a disk is mature. The outages come from everything around the disk: a job that only runs on that host, a partner who allow-listed the old address, a DNS record nobody lowered, and a rollback that existed only as a sentence in the plan.",
    },
    {
      type: "p",
      text: "A server migration checklist is how you make the interruption planned. Zero unplanned downtime is a reasonable target. Zero interruption of any kind is often the wrong promise, especially for a database with constant writes. Aim for a short window you have already timed in a rehearsal, with a decision point where you can still stay on the old server.",
    },
    {
      type: "callout",
      title: "Short answer",
      text: "Inventory the server and everything that calls it, replicate or rebuild into a staging environment, prove a restore and a realistic test, lower DNS TTLs, cut over only when replication lag is understood, and keep the source running until you have accepted the new one. The rollback that works is the one you can still choose before you shut the source down.",
    },
    { type: "h2", text: "Why companies migrate servers" },
    {
      type: "p",
      text: "The trigger is usually concrete. A host is out of warranty. A colo renewal is six months out. An application needs a region closer to its users, or a compliance boundary the current room cannot meet. Sometimes the server is fine and the operating system is not: the vendor has ended support, and every quarter of staying put is another quarter without patches.",
    },
    {
      type: "p",
      text: "Migration is worth doing when the reason is one of those, and the application has an owner who can say whether it worked afterwards. It is a weak project when the goal is 'be in the cloud' and nobody can name the workload, the dependency, or the hour of the week it is allowed to be interrupted. If the deeper issue is a decade of accumulated systems rather than a host you can point at, the notes on [what old systems cost](/blog/the-quiet-cost-of-legacy-it) are the better starting point.",
    },
    { type: "h2", text: "On-premises, AWS, and Azure" },
    {
      type: "p",
      text: "You are choosing a landing zone and a method, not a logo. The method should match how much you are willing to change the server while you move it.",
    },
    {
      type: "ul",
      items: [
        "Rehost, or lift-and-shift. Copy the machine and boot it in the new place. Fastest path when the operating system is supported and you mostly need to leave the building. You bring the old patch level and the old sizing with you.",
        "Replatform. Move the workload and change the parts that are easy to change: managed disks, a managed database, a load balancer. More design, fewer snowflake hosts afterwards.",
        "Rebuild. New infrastructure as code, application redeployed from the pipeline. Right when the server is not the asset. The pipeline and the data are.",
      ],
    },
    {
      type: "p",
      text: "On AWS, lift-and-shift of servers is documented in Application Migration Service. The current guide, titled under AWS Transform MGN, says to test well before the window. AWS's own cutover guidance recommends a test at least two weeks before you migrate the source servers, so problems show up while you can still fix them. Read the [cutover section](https://docs.aws.amazon.com/mgn/latest/ug/launch-cutover-gs.html) for the sequence: test instance, acceptance, then a cutover when you are actually ready. Do not treat that document as a substitute for your own application test. It will not know about your batch calendar.",
    },
    {
      type: "p",
      text: "On Azure, server migration is documented in Azure Migrate. Current Microsoft Learn pages also refer to this tooling in the Azure Catalyst portal. The important operational fact is in Microsoft's migration FAQ: a test migration does not affect the source machine, which keeps running and replicating. After a final migration, once the on-premises source has been shut down, Microsoft states that you cannot roll the machine back from Azure to on-premises. The [migration FAQ](https://learn.microsoft.com/en-us/azure/migrate/common-questions-server-migration) is the page to hand the project lead. The way back is to delay the final cutover, not to undo it after the source is gone.",
    },
    {
      type: "p",
      text: "Microsoft also notes that test virtual machines keep incurring charges until you clean them up. Put cleanup on the checklist. A forgotten test VM is a quiet line on the next invoice, which the [cloud cost guide](/blog/cloud-cost-optimization-guide) covers from the billing side.",
    },
    { type: "h2", text: "What to inventory before you move anything" },
    {
      type: "p",
      text: "A server is a poor unit of migration. The unit is the service and the things that will break when its name or address changes. Walk this list with the person who gets paged, not only with the diagram.",
    },
    {
      type: "ul",
      items: [
        "Hostnames, IP addresses, and every DNS record that points at them, including internal zones and records created by hand on a load balancer.",
        "Inbound callers: other applications, partner allow-lists, VPN users, scanners, and the monitoring system.",
        "Outbound calls: payment providers, SMTP relays, SFTP drops, APIs that expect this server's address.",
        "Scheduled tasks, cron, Windows task scheduler, and SQL Agent jobs. Include the ones that run monthly or yearly.",
        "File shares, local disk paths baked into config, licence servers, and hardware dongles.",
        "Accounts that run the services, and where those passwords live.",
        "Certificates, who can renew them, and which names are on them.",
        "Backup product, where the backups land, and when you last restored one.",
      ],
    },
    {
      type: "p",
      text: "Write the dependency map as a list you can check on cutover night. A picture is fine for the design review. A list is what someone tired at 1 a.m. can use.",
    },
    { type: "h2", text: "Backup, restore, and a recovery you have tried" },
    {
      type: "p",
      text: "Take a backup you could restore even if the migration tool misbehaves, and restore something from it before the window. A file is enough to prove the backup is not empty. A database restore into an isolated network is better when the data is the asset.",
    },
    {
      type: "p",
      text: "Replication is not a backup. Replication will copy a dropped table with enthusiasm. Keep the backup on storage the migration cannot overwrite, with credentials that are not the same as the server admin password.",
    },
    {
      type: "p",
      text: "For databases, agree the recovery point you can tolerate. If the business can lose no transactions, the cutover has to quiesce writes or use a replication method whose lag you can see hit zero. If the business can tolerate a short gap, say so in writing. Guessing during the window is how small gaps become unexplained ones.",
    },
    { type: "h2", text: "Application compatibility" },
    {
      type: "p",
      text: "Booting the operating system is not the same as the application working. Check the unglamorous constraints before you book the weekend.",
    },
    {
      type: "ul",
      items: [
        "Is this OS version supported on the target, including the kernel or Windows build you actually run, not the one in the standard image.",
        "32-bit components, old TLS, SMBv1, and software that binds to a MAC address or a specific CPU flag.",
        "Time sync. Authentication and certificates fail in ways that look like random application bugs when the clock is off.",
        "Licence reactivation. Some products treat a new virtual machine as a new install and will not start until a person talks to the vendor.",
        "Hard-coded IP addresses in application config, in partners' firewalls, and in other servers you are not moving this wave.",
      ],
    },
    { type: "h2", text: "Rehearse in a staging run" },
    {
      type: "p",
      text: "A staging cutover is the migration, done once while users are still on the old server. Point a hosts file or a test DNS name at the new machine. Run the login, the critical transaction, the nightly job, and a report someone will ask for on Monday. Use a data volume that resembles production. An empty database will hide the query that only hurts at real size.",
    },
    {
      type: "p",
      text: "Time it. You want a number for 'from stopping writes to the first successful transaction,' and a number for 'how long acceptance testing took.' Those two numbers are the window you ask the business for. If the rehearsal took four hours and the business offered one, you do not have a plan yet. You have a disagreement to settle before the night.",
    },
    {
      type: "p",
      text: "AWS's guidance to test a couple of weeks ahead is a floor, not a ceremony. Microsoft's guidance is the same idea from the other console: finish initial replication early enough to run a test migration, and clean up the test resources afterwards. Do at least one full rehearsal. Two, if the first one found anything you had to fix.",
    },
    { type: "h2", text: "DNS, networking, and the quiet failure points" },
    {
      type: "p",
      text: "Most 'the migration worked but nobody can connect' incidents are name resolution and paths, not disks.",
    },
    {
      type: "ul",
      items: [
        "Lower the TTL on the records you will change, with enough lead time that the previous TTL has expired. If the record was cached for a day, changing it an hour before cutover does not shorten the cache the world already holds.",
        "Plan internal DNS separately from public DNS. They are often different teams and different tools.",
        "Decide the new IP addresses early and have partners update allow-lists before the window, not during it.",
        "Confirm routes, security groups, network security groups, and firewall rules in both directions. A server that can be reached but cannot reach its database is down.",
        "Keep the old and new names documented. Some clients cache the old address in an application setting that is not DNS at all.",
      ],
    },
    { type: "h2", text: "Cutover and the real rollback" },
    {
      type: "p",
      text: "Cut over in this order, and give someone the authority to stop.",
    },
    {
      type: "ol",
      items: [
        "Confirm the rehearsal issues are closed or explicitly accepted.",
        "Confirm replication lag, or the backup timestamp, matches the recovery point you agreed.",
        "Stop writers. That includes application pools, task schedulers, and the integration that 'only runs sometimes.'",
        "Take the final sync or the final backup.",
        "Start the new server, run the acceptance checks you wrote down, and only then move DNS or the load balancer.",
        "Watch logs, error rate, and a real user transaction. Do not declare success because the VM is 'running.'",
        "Keep the source powered and unchanged until acceptance is done. That is your rollback: point traffic back, because you have not destroyed the old machine and you have not let it diverge with new writes.",
      ],
    },
    {
      type: "p",
      text: "Once users write to the new server, rolling back means moving those writes too, or losing them. That is a different project. On Azure, Microsoft's documented position is stricter still: after final migration shuts down the source, rollback to on-premises is not available. On AWS, reverting a cutover is a feature of the migration tool before you finalise it. Finalising stops replication and discards the replication resources. Read that as 'the tool will not save you after you tell it you are done.'",
    },
    {
      type: "p",
      text: "Write the abort criteria before the night. Examples: login failing for the test account, replication of the last transactions incomplete, error rate above the rehearsal, or the acceptance tester saying the critical job did not run. 'We'll see how it feels' is not a criterion.",
    },
    { type: "h2", text: "The first week after" },
    {
      type: "p",
      text: "Leave monitoring louder than usual. Watch disk, CPU, the database, certificate expiry, and the jobs that do not run daily. Compare a business total, not only a technical one: orders taken, invoices posted, messages sent. A green dashboard can hide a queue that stopped.",
    },
    {
      type: "p",
      text: "Decommission on purpose. Remove the old host from backup, monitoring, and allow-lists only after the business owner accepts the new one. Until then it is a spare, and it should not be receiving writes. Clean up test instances so they do not bill you for a rehearsal you have finished.",
    },
    {
      type: "p",
      text: "The organisational side of a move, including who is on call and how the team learns the new account, is covered in [cloud migration without the drama](/blog/cloud-migration-without-the-drama). This checklist is the operational half. [Cloud services](/solutions/cloud-services) at Triodec cover the move onto AWS or Azure and the watch on the environment after. [Managed services](/solutions/managed-services) are the right follow-on when your own team should not be the only people watching the new hosts. If you are planning a window, [talk to us](/contact) with the workload and the date the current contract or hardware forces the issue.",
    },
    { type: "h2", text: "Server migration checklist" },
    {
      type: "checklist",
      items: [
        "Name the business owner and the abort criteria for the window.",
        "List hostnames, IPs, DNS records, certificates, and service accounts.",
        "List inbound and outbound dependencies, including partner allow-lists and scheduled jobs.",
        "Confirm the target supports the operating system and the licence can move.",
        "Take a backup and restore a sample from it before cutover.",
        "Replicate or rebuild into a non-production test and run a realistic acceptance pass.",
        "Time the rehearsal. Set the window from that number.",
        "Lower DNS TTLs early enough that caches actually expire.",
        "Update firewall and partner allow-lists to the new addresses before the night.",
        "Quiesce writers, final-sync, boot, test, then shift traffic.",
        "Keep the source intact and free of new writes until acceptance is signed.",
        "Watch business totals the next day, then remove test resources and, later, the old host.",
      ],
    },
    { type: "h2", text: "Mistakes that turn a window into an outage" },
    {
      type: "ul",
      items: [
        "Migrating a server nobody has logged into in a year, and discovering the application during the cutover.",
        "Changing DNS without lowering the TTL, then waiting on caches you no longer control.",
        "Shutting the source down to 'make it clean' before anyone has completed a transaction on the new host.",
        "Forgetting a monthly job, a fax line, or a printer share that still matters to one team.",
        "Testing on an empty database and calling the performance acceptable.",
        "Leaving the test migration running because the project channel went quiet.",
      ],
    },
    { type: "h2", text: "Frequently asked questions" },
    { type: "h3", text: "Can a server migration have no downtime at all?" },
    {
      type: "p",
      text: "Sometimes, for stateless applications behind a load balancer where you can add the new node before you remove the old one. Databases and anything with local files usually need a short, planned freeze while the last writes move. Plan that freeze from a rehearsal. Unplanned downtime is the failure. A published window is the design.",
    },
    { type: "h3", text: "Should we lift-and-shift or rebuild?" },
    {
      type: "p",
      text: "Lift-and-shift when the constraint is the building, the hardware, or the contract, and the operating system is still supportable. Rebuild when the server is a snowflake, the pipeline is the real source of the application, or you would otherwise copy a machine you already struggle to patch. Replatforming the database and leaving the application for a second wave is a common middle path.",
    },
    { type: "h3", text: "What is the rollback plan?" },
    {
      type: "p",
      text: "Until the new server is accepted, rollback is to keep serving from the source, which you have not shut down and have not allowed to take new writes. After users write to the new side, you need a data-move plan or you accept the new side. On Azure, Microsoft documents that a final migration which shuts down the on-premises source cannot be rolled back. Do not use 'we will undo it tomorrow' as the plan.",
    },
    { type: "h3", text: "How do AWS and Azure migration tools differ from a backup restore?" },
    {
      type: "p",
      text: "The tools replicate a server and give you a test instance and a cutover step. A backup restore is your independent copy if the tool, the account, or the process fails. Use both. Replication keeps the cutover short. The backup is what you still have if replication is not the thing that broke.",
    },
    { type: "h3", text: "When should we start?" },
    {
      type: "p",
      text: "Early enough to inventory dependencies, lower DNS TTLs, and run a rehearsal that you have time to fix. AWS suggests testing at least two weeks before the migration. Microsoft suggests completing initial replication several days before the window so a test migration fits. If a contract ends next month and you have not listed the scheduled jobs, the date is already tight.",
    },
  ],
};
