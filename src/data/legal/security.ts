import { site } from "@/data/site";
import { list, text, type LegalDocument } from "./shared";

export const securityPage: LegalDocument = {
  path: "/security",
  title: "Security at Triodec",
  intro: "How we approach security, and how to report a concern about a system we operate.",
  metaTitle: "Security at Triodec",
  metaDescription:
    "How Triodec Solutions approaches security in its own systems and in project work, and how to report a security concern.",
  lastUpdated: "30 December 2026",
  approved: true,
  sections: [
    {
      id: "our-approach",
      title: "Our approach",
      blocks: [
        text("This page is published by **{legalName}**, which uses the name **Triodec**."),
        text("Security is an important part of building, operating and maintaining software."),
        text(
          "At Triodec, we aim to handle information and systems responsibly and to apply safeguards appropriate to the nature of the information, the services involved and the risks identified.",
        ),
        text(
          "The specific security measures used depend on the project, its technology, its operating environment and the responsibilities agreed with the customer.",
        ),
        text(
          "We do not claim that every project uses the same security controls or that a particular certification or independent audit applies to all our work.",
        ),
      ],
    },
    {
      id: "protecting-information",
      title: "Protecting information",
      blocks: [
        text(
          "We aim to protect information handled through our website and business processes against unauthorised access, misuse, loss or disclosure.",
        ),
        text(
          "The controls used for a particular system depend on that system. They may include measures relating to access, data handling, maintenance and incident response.",
        ),
      ],
    },
    {
      id: "security-in-project-work",
      title: "Security in project work",
      blocks: [
        text("Security requirements vary from one project to another."),
        text(
          "For customer projects, relevant security responsibilities, access arrangements, operational processes and requirements should be discussed and agreed as part of the project scope and supporting agreements.",
        ),
        text(
          "Where a project has particular regulatory, contractual or security requirements, those requirements should be identified before work begins.",
        ),
        text(
          "We do not imply that every project is certified against a particular security standard or that a website statement is a substitute for a project-specific security assessment.",
        ),
      ],
    },
    {
      id: "reporting-a-security-concern",
      title: "Reporting a security concern",
      blocks: [
        text(
          "If you believe you have found a security vulnerability affecting a website or system operated by Triodec, please report it to:",
        ),
        text("**Security contact:** {securityEmail}"),
        text("Please include:"),
        list(
          "The website address or affected system.",
          "A brief description of the potential issue.",
          "The steps needed to reproduce it, where this can be done safely.",
          "The potential impact you have observed.",
          "Your contact details so we can follow up.",
        ),
        text(
          "Please do not include passwords, private keys, personal data or other sensitive information in your initial report.",
        ),
      ],
    },
    {
      id: "responsible-testing",
      title: "Responsible testing and disclosure",
      blocks: [
        text("When investigating or reporting a potential vulnerability, please:"),
        list(
          "Do not access, copy, modify, delete or disclose data that does not belong to you.",
          "Do not disrupt services or perform tests that could affect other users.",
          "Do not use phishing, social engineering or physical access attempts.",
          "Do not conduct high-volume scanning or testing that could impair system availability.",
          "Do not test customer systems or third-party services unless you have explicit permission from their owner.",
          "Give Triodec a reasonable opportunity to review a reported issue before making technical details public.",
        ),
        text(
          "We welcome reports of problems you notice, but this page does not authorise security testing. Please ask us for written permission before testing any Triodec system.",
        ),
        text(
          "We do not operate a public bug bounty or promise payment for vulnerability reports unless a separate programme is expressly announced.",
        ),
        text("We will review reports sent in good faith and decide the appropriate next steps."),
      ],
    },
    {
      id: "security-incidents",
      title: "Security incidents",
      blocks: [
        text(
          "If we identify a security incident affecting information or systems for which we are responsible, we assess the situation and take appropriate steps to investigate, contain and address it. Where notification is required, we will notify affected people or relevant authorities in accordance with applicable law.",
        ),
      ],
    },
    {
      id: "security-and-privacy-enquiries",
      title: "Security and privacy enquiries",
      blocks: [
        text(
          "For questions about how we handle personal information, please also read our [Privacy Policy](/privacy).",
        ),
        text("For general questions about Triodec, contact:"),
        text(`**Email:** [${site.email}](mailto:${site.email})`),
        text("For vulnerability reports, use the security contact listed above."),
      ],
    },
    {
      id: "updates",
      title: "Updates",
      blocks: [
        text(
          "We may update this page when our practices, services or applicable requirements change.",
        ),
        text("The latest version will be published here with its updated date."),
      ],
    },
  ],
};
