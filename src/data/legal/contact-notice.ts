import { heading, list, review, text, type LegalContent } from "./shared";

/**
 * Stand-alone data notice for the Contact form, prepared for Rule 3 of India's
 * Digital Personal Data Protection Rules, 2025. The legal reviewer settles the final wording.
 */
export const contactNotice: LegalContent = {
  lastUpdated: "",
  approved: false,
  sections: [
    {
      title: "Data notice for this form",
      blocks: [
        text(
          "**{legalName}**, trading as **Triodec**, uses the information in this form to reply to your enquiry and discuss the work you have described.",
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
        heading("Your choices"),
        text(
          "You can ask for a copy of your information, or ask us to correct or delete it, by writing to {privacyEmail}. Where we rely on your consent, you can withdraw it in the same way.",
        ),
        heading("Complaints"),
        text(
          "If you are unhappy with how we have handled your information, write to {privacyEmail}.",
        ),
        review(
          "The legal reviewer needs to settle the lawful basis, whether consent is needed, how consent is withdrawn, and how a visitor complains to the Data Protection Board of India. Rule 3 is scheduled to start on 13 May 2027.",
        ),
      ],
    },
  ],
};
