import { site } from "@/data/site";
import { list, review, text, type LegalDocument } from "./shared";

export const termsOfUse: LegalDocument = {
  path: "/terms",
  title: "Terms of Use",
  intro: "The terms that apply when you use the public Triodec website.",
  metaTitle: "Terms of Use | Triodec",
  metaDescription:
    "The terms that apply when you use the Triodec website, including enquiries, acceptable use and intellectual property.",
  lastUpdated: "",
  approved: false,
  sections: [
    {
      title: "About these Terms",
      blocks: [
        text(
          "These Terms of Use govern your access to and use of the Triodec website at {domain}.",
        ),
        text(
          'The website is operated by **{legalName}**, trading as **Triodec** ("Triodec", "we", "us" or "our").',
        ),
        text(
          "By using this website, you agree to these Terms. If you do not agree, please do not use the website.",
        ),
        review("The legal reviewer needs to confirm that acceptance by browsing is enforceable."),
      ],
    },
    {
      title: "About the website",
      blocks: [
        text(
          "This website provides information about Triodec, its software engineering services, areas of work, projects and ways to contact the team.",
        ),
        text(
          "The information is provided for general information. It is not a project proposal, quotation, technical assessment, warranty or commitment to deliver a particular service.",
        ),
        text("Details of any proposed work will be confirmed separately."),
      ],
    },
    {
      title: "Contacting Triodec",
      blocks: [
        text(
          "You may use the website's Contact form or the published contact details to make an enquiry.",
        ),
        text(
          "Submitting an enquiry does not, by itself, create a client relationship, partnership, agency relationship or contract between you and Triodec.",
        ),
        text(
          "A project begins only after the relevant parties agree to its scope, responsibilities, commercial terms and other applicable conditions in a separate written agreement.",
        ),
        text(
          "Sending information through the website does not automatically make that information confidential. Please do not submit passwords, access credentials, sensitive personal information or confidential third-party information through a general enquiry form.",
        ),
        text(
          "Where a non-disclosure agreement or another confidentiality agreement is needed, it should be agreed separately before confidential material is shared.",
        ),
      ],
    },
    {
      title: "Acceptable use",
      blocks: [
        text("You agree to use this website lawfully and responsibly."),
        text("You must not:"),
        list(
          "Attempt to gain unauthorised access to the website, its systems or connected services.",
          "Interfere with the operation, availability or security of the website.",
          "Introduce malware, malicious code or harmful material.",
          "Use the website to send unlawful, misleading, abusive or fraudulent content.",
          "Attempt to misuse the Contact form or bypass its security measures.",
          "Copy, scrape or collect website content through automated means in a way that violates applicable law or these Terms.",
        ),
        text(
          "We may restrict access or take appropriate action where we reasonably believe the website is being misused.",
        ),
      ],
    },
    {
      title: "Intellectual property",
      blocks: [
        text(
          "Unless otherwise stated, the website's text, design, graphics, branding, logos and other content belong to Triodec or are used with permission.",
        ),
        text(
          "You may view and use the website for your personal or internal business information needs.",
        ),
        text(
          "You may not reproduce, republish, distribute, modify or commercially exploit website content without prior permission from the relevant rights holder, except where permitted by applicable law.",
        ),
        text(
          "Third-party names, logos and trademarks remain the property of their respective owners.",
        ),
        review(
          "Confirm that Triodec owns or has permission to use the client logos, testimonials and stock images on the site. The legal reviewer needs to confirm this section's wording.",
        ),
      ],
    },
    {
      title: "Information you submit",
      blocks: [
        text("You retain your rights in the information and material you submit to us."),
        text(
          "Information submitted through the website is handled in accordance with our [Privacy Policy](/privacy) and applicable law. These Terms do not replace that policy, and they do not ask for your consent to the processing of personal information.",
        ),
        text(
          "You confirm that you have the right to provide any material or information you submit. Do not provide another person's personal or confidential information unless you are authorised to do so.",
        ),
      ],
    },
    {
      title: "Third-party websites and services",
      blocks: [
        text(
          "This website may link to third-party websites or services. These links are provided for convenience or information.",
        ),
        text(
          "Triodec does not control those websites and is not responsible for their content, availability, terms or privacy practices.",
        ),
        text(
          "Your use of a third-party website is subject to that provider's own terms and policies.",
        ),
      ],
    },
    {
      title: "Website availability and information",
      blocks: [
        text(
          "We aim to keep the website useful and available, but we do not guarantee that it will always be uninterrupted, error-free, complete or up to date.",
        ),
        text("We may change, update or remove website content and functionality when needed."),
        text(
          'To the extent permitted by applicable law, the website is provided on an "as available" basis. Nothing in these Terms excludes a right or liability that cannot legally be excluded.',
        ),
      ],
    },
    {
      title: "Services and project agreements",
      blocks: [
        text(
          "Any software development, consulting, cloud, AI, support or other professional services supplied by Triodec will be governed by the relevant proposal, statement of work, service agreement, licence or other written contract.",
        ),
        text(
          "Non-disclosure agreements, software licences and support agreements are also separate from these Terms.",
        ),
        text(
          "If a separate signed agreement conflicts with these website Terms, the separate agreement will govern the relevant services.",
        ),
        text(
          "These Terms do not set project prices, delivery dates, service levels, warranties or support commitments.",
        ),
      ],
    },
    {
      title: "Limitation of liability",
      blocks: [
        text(
          "To the extent permitted by applicable law, Triodec will not be responsible for losses arising solely from your use of, or inability to use, the public website or your reliance on general website information.",
        ),
        text(
          "Nothing in these Terms limits or excludes liability that cannot legally be limited or excluded.",
        ),
        text(
          "Any liability relating to services provided under a separate agreement will be governed by that agreement.",
        ),
        review(
          "This section requires legal review to confirm enforceability and suitable wording under the governing law.",
        ),
      ],
    },
    {
      title: "Changes to these Terms",
      blocks: [
        text(
          "We may update these Terms to reflect changes to the website, our business practices or applicable legal requirements.",
        ),
        text(
          "The latest version will be published on this page with its updated date. Your continued use of the website after an update means you use the website subject to the updated Terms, to the extent permitted by applicable law.",
        ),
      ],
    },
    {
      title: "Governing law",
      blocks: [
        text("These Terms are governed by the laws of India."),
        text(
          "Any disputes relating to these Terms will be subject to the jurisdiction of the courts at **{jurisdiction}**, subject to applicable law.",
        ),
        review("The legal reviewer needs to confirm the governing law and the courts named here."),
      ],
    },
    {
      title: "Contact us",
      blocks: [
        text("For questions about these Terms, contact:"),
        text(
          `**{legalName}**\nTrading as **Triodec**\nEmail: [${site.email}](mailto:${site.email})\nAddress: {address}`,
        ),
      ],
    },
  ],
};
