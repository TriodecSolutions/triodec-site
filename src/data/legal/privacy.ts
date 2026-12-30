import { heading, list, text, type LegalDocument } from "./shared";

export const privacyPolicy: LegalDocument = {
  path: "/privacy",
  title: "Privacy Policy",
  intro:
    "How Triodec Solutions collects, uses and shares personal information when you visit this website or contact us.",
  metaTitle: "Privacy Policy | Triodec",
  metaDescription:
    "How Triodec Solutions collects, uses and shares personal information from website visits and enquiries, and how to contact us about it.",
  lastUpdated: "30 December 2026",
  approved: true,
  sections: [
    {
      title: "Who we are",
      blocks: [
        text(
          'This website is operated by **{legalName}**, which uses the name **Triodec** ("Triodec", "we", "us" or "our").',
        ),
        text(
          "We are committed to protecting the privacy of people who visit this website and contact us. We do not sell, rent or trade your personal information.",
        ),
        text(
          "This Privacy Policy explains how we collect, use, disclose and protect personal information when you visit our website, submit an enquiry or contact us about our services. By using this website, you acknowledge this Policy. We update this page from time to time, so please review it regularly.",
        ),
        text("**Privacy contact:** {privacyEmail}"),
      ],
    },
    {
      title: "Information we collect",
      blocks: [
        text("The information we collect depends on how you interact with us."),
        heading("Information you provide through the Contact form", "contact-form-data"),
        text("When you submit an enquiry, we collect:"),
        list(
          "Your first and last name.",
          "Your email address.",
          "Your company name, if provided.",
          "Your company or project website, if provided.",
          "The services or areas of work you select.",
          "The budget option you select, including 'Not sure yet'.",
          "The information you include in your message.",
        ),
        text(
          "You do not need to provide a complete project specification. Please share only the information needed for us to understand and respond to your enquiry.",
        ),
        heading("Information you provide through the website chat"),
        text(
          "If a chat is available on this website, our server receives your messages and may send them to Google's Gemini service to prepare a reply. A request can include up to the last 10 messages in the conversation. The website does not save the conversation or email it to our team.",
        ),
        text(
          "Please do not send passwords, login details, sensitive personal information or confidential business information in the chat.",
        ),
        heading("Information you provide through other communications"),
        text(
          "When you contact us by email, phone or another communication channel, we may receive the contact details and information you choose to share with us.",
        ),
        heading("Technical information"),
        text(
          "Our hosting provider processes the technical information needed to deliver the website. This includes your IP address, the page you request and the browser information sent with the request.",
        ),
        text(
          "We use your IP address to limit repeated enquiries and chat messages. For enquiries, we also use your email address. These records are held in our server's temporary memory, not in a database. They are cleared when the server restarts.",
        ),
      ],
    },
    {
      title: "How we use your information",
      blocks: [
        text("We use information for purposes such as:"),
        list(
          "Responding to enquiries and requests.",
          "Understanding the work, problem or project you have described.",
          "Asking follow-up questions and discussing possible next steps.",
          "Communicating about a potential or existing business relationship.",
          "Operating, maintaining and improving the website.",
          "Detecting spam, abuse, suspicious activity and security issues.",
          "Maintaining necessary business records.",
          "Meeting applicable legal and regulatory obligations.",
        ),
        text(
          "We do not use information submitted through the Contact form for unrelated marketing unless you have asked for that communication or applicable law otherwise permits it.",
        ),
      ],
    },
    {
      title: "How information is shared",
      blocks: [
        text(
          "We may make information available to people who need it to handle your enquiry or operate the website, including authorised members of our team.",
        ),
        text(
          "We use third-party providers to run the website and handle enquiries. These include:",
        ),
        list(
          "**Vercel**, which hosts the website and handles the technical information needed to deliver it.",
          "**Resend**, which delivers enquiries from the Contact form to us by email.",
          "**Google**, which processes chat messages through its Gemini service to prepare replies, when the chat is available.",
          "**Unsplash**, which supplies some images, such as those on our blog. Your browser requests these images from Unsplash directly, so Unsplash receives your IP address and browser information.",
        ),
        text(
          "We may also disclose information when required by law or a valid request from an authorised public authority, or when necessary to protect our rights, users or systems.",
        ),
      ],
    },
    {
      title: "How long we keep information",
      blocks: [
        text(
          "We keep personal information only for as long as it is reasonably needed for the purposes described in this Policy, including responding to enquiries, managing business communications, maintaining necessary records, resolving disputes and meeting legal obligations.",
        ),
        text(
          "The period may depend on the nature of the enquiry, whether it becomes a business relationship, and any applicable record-keeping requirements.",
        ),
      ],
    },
    {
      title: "Cookies and similar technologies",
      blocks: [
        text(
          "A cookie is a small file that your browser stores and sends back to a website with later requests. Session storage is different. It stays in your browser tab and is not sent to the website automatically.",
        ),
        text(
          "This website does not currently set cookies for analytics, advertising or tracking. It uses session storage to remember your scroll position, so that a page you return to opens where you left it. Your browser normally clears this when you close the tab.",
        ),
        text(
          "If we add analytics or other optional cookies later, we will update this Policy and, where required, ask for your choice before those tools load.",
        ),
        text(
          "You can manage cookies and website storage through your browser settings. Blocking them may affect parts of the website.",
        ),
      ],
    },
    {
      title: "Processing and transfers by service providers",
      blocks: [
        text(
          "Some providers involved in operating the website or handling enquiries may process information in locations outside India. Where that happens, we handle the processing in accordance with applicable legal requirements.",
        ),
      ],
    },
    {
      title: "Your requests and choices",
      blocks: [
        text(
          "You may contact us to ask about the personal information you have provided to us, request that inaccurate information be corrected, or ask for information to be deleted where appropriate.",
        ),
        text(
          "You may also ask us to stop processing information where applicable law gives you that right, or withdraw consent where the relevant processing is based on consent.",
        ),
        text(
          "We may need to verify your identity before acting on a request. Some information may need to be retained where required by law or necessary for legitimate business records, security or dispute resolution.",
        ),
        text("We will handle requests in accordance with the laws applicable to the request."),
        text("**To make a privacy-related request:** {privacyEmail}"),
      ],
    },
    {
      title: "How we protect information",
      blocks: [
        text(
          "We take steps intended to protect the information we handle against unauthorised access, loss, misuse or disclosure.",
        ),
        text(
          "No method of transmitting or storing information over the internet can be guaranteed to be completely secure.",
        ),
        text(
          "For more information about reporting a security concern, see our [Security page](/security).",
        ),
      ],
    },
    {
      title: "Links to other websites",
      blocks: [
        text(
          "Our website may contain links to websites or services operated by other organisations. Their privacy practices are governed by their own policies. We encourage you to read those policies when visiting external websites.",
        ),
      ],
    },
    {
      title: "Children's information",
      blocks: [
        text(
          "This website is intended for business and professional enquiries and is not directed towards children. Please do not submit a child's personal information through this website.",
        ),
        text(
          "If you believe a child has provided personal information to us, contact us so we can review the matter.",
        ),
      ],
    },
    {
      title: "Changes to this Policy",
      blocks: [
        text(
          "We may update this Privacy Policy when our website, information practices or legal requirements change.",
        ),
        text(
          "The latest version will be published on this page with its updated date. Continued use of the website after an update means you use the website subject to the updated Policy.",
        ),
      ],
    },
    {
      title: "Contact us",
      blocks: [
        text(
          "For questions about this Privacy Policy or how we handle personal information, contact:",
        ),
        text("**{legalName}**\nEmail: {privacyEmail}"),
      ],
    },
  ],
};
