import { heading, list, text, type LegalContent } from "./shared";

/**
 * Stand-alone data notice for the Contact form, prepared for Rule 3 of India's
 * Digital Personal Data Protection Rules, 2025.
 */
export const contactNotice: LegalContent = {
  lastUpdated: "30 December 2026",
  approved: true,
  sections: [
    {
      title: "Data notice for this form",
      blocks: [
        text(
          "**{legalName}** uses the information in this form to reply to your enquiry and discuss the work you have described.",
        ),
        heading("What we collect, and why"),
        list(
          "**First and last name:** to know who is contacting us and address our reply.",
          "**Email address:** to reply to you, and to limit repeated submissions.",
          "**Company and company website, if you give them:** to understand the organisation your enquiry is about.",
          "**Areas you need help with:** to understand the kind of work involved.",
          "**Budget option, including 'Not sure yet':** to discuss an approach that suits your budget.",
          "**Your message:** to understand your enquiry and answer it.",
          "**IP address:** to limit repeated submissions.",
        ),
        heading("Who receives it"),
        text(
          "Our team, and the providers that host this website and deliver our email. They are listed in our [Privacy Policy](/privacy).",
        ),
        heading("Your choices"),
        text(
          "You can ask us to give you a copy of your information, correct or update it, delete it, or stop using it for a particular purpose, by writing to {privacyEmail}. Where we rely on your consent, you can withdraw it at any time.",
        ),
        heading("Complaints"),
        text(
          'If you are unhappy with how we have handled your information, write to {privacyEmail} with the subject "Privacy complaint".',
        ),
      ],
    },
  ],
};
