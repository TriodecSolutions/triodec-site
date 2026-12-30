import { site } from "@/data/site";
import { list, text, type LegalDocument } from "./shared";

export const termsOfUse: LegalDocument = {
  path: "/terms",
  title: "Terms of Use",
  intro: "The terms that apply when you use the public Triodec website.",
  metaTitle: "Terms of Use | Triodec",
  metaDescription:
    "The terms that apply when you use the Triodec website, including enquiries, acceptable use and intellectual property.",
  lastUpdated: "30 December 2026",
  approved: true,
  sections: [
    {
      id: "about-these-terms",
      title: "About these Terms",
      blocks: [
        text(
          "These Terms of Use govern your access to and use of the Triodec website at {domain}.",
        ),
        text(
          'The website is operated by **{legalName}**, which uses the name **Triodec** ("Triodec", "we", "us" or "our").',
        ),
        text(
          "By using this website, you agree to these Terms. If you do not agree, please do not use the website.",
        ),
      ],
    },
    {
      id: "about-the-website",
      title: "About the website",
      blocks: [
        text(
          "This website provides information about Triodec, its software engineering services, areas of work, projects and ways to contact the team.",
        ),
        text(
          "This information is general. It is not a project proposal, quotation, technical assessment, warranty or commitment to deliver a particular service.",
        ),
        text("Details of any proposed work will be confirmed separately."),
      ],
    },
    {
      id: "contacting-triodec",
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
      id: "acceptable-use",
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
          "Use automated tools to copy large parts of the website, or in a way that affects how it works. Normal search engine indexing, and use described in our llms.txt file, are allowed.",
        ),
        text(
          "We may restrict access or take appropriate action where we reasonably believe the website is being misused.",
        ),
      ],
    },
    {
      id: "intellectual-property",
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
      ],
    },
    {
      id: "information-you-submit",
      title: "Information you submit",
      blocks: [
        text("You retain your rights in the information and material you submit to us."),
        text(
          "Information submitted through the website is handled in accordance with our [Privacy Policy](/privacy) and applicable law.",
        ),
        text(
          "You confirm that you have the right to provide any material or information you submit. Do not provide another person's personal or confidential information unless you are authorised to do so.",
        ),
      ],
    },
    {
      id: "third-party-websites",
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
      id: "website-availability",
      title: "Website availability and information",
      blocks: [
        text(
          "We aim to keep the website useful and available, but we do not guarantee that it will always be uninterrupted, error-free, complete or up to date.",
        ),
        text("We may change, update or remove website content and functionality when needed."),
        text(
          'To the extent permitted by applicable law, the website is provided on an "as available" basis.',
        ),
      ],
    },
    {
      id: "services-and-agreements",
      title: "Services and project agreements",
      blocks: [
        text(
          "Any services we provide are covered by a separate written agreement, such as a proposal, statement of work or service agreement. If that agreement conflicts with these Terms, the agreement applies to those services.",
        ),
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of liability",
      blocks: [
        text(
          "This website provides general information. As far as the law allows, Triodec is not liable for loss caused by using this website, being unable to use it, or relying on its general information.",
        ),
        text(
          "Nothing in these Terms limits or excludes liability that the law does not allow us to limit or exclude.",
        ),
        text("Services provided under a separate agreement are covered by that agreement."),
      ],
    },
    {
      id: "changes-to-these-terms",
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
      id: "governing-law",
      title: "Governing law",
      blocks: [
        text("These Terms are governed by the laws of India."),
        text(
          "Any disputes relating to these Terms will be subject to the jurisdiction of the courts at **{jurisdiction}**, subject to applicable law.",
        ),
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      blocks: [
        text("For questions about these Terms, contact:"),
        text(`**{legalName}**\nEmail: [${site.email}](mailto:${site.email})`),
      ],
    },
  ],
};
