export type VendorCategory = {
  id: string;
  title: string;
  description: string;
  vendors: string[];
};

export const vendorCategories: VendorCategory[] = [
  {
    id: "cloud",
    title: "Cloud platforms",
    description:
      "Named cloud work we can discuss includes Amazon Web Services and Microsoft Azure. Other clouds are not listed here as delivered work. The choice still depends on the accounts already in use.",
    vendors: ["Amazon Web Services", "Microsoft Azure", "Accounts already in use"],
  },
  {
    id: "web",
    title: "Web applications",
    description:
      "We commonly build websites and web applications in React and TypeScript. Backend work can use Node.js, Python or Ruby on Rails when that fits. The rest of the stack is chosen around the project, including a system the team already runs.",
    vendors: ["React", "TypeScript", "System already in use"],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    description:
      "A mobile project can be native iOS, native Android, or React Native where a shared codebase fits. A phone-friendly website is a separate decision.",
    vendors: ["iOS", "Android", "React Native"],
  },
  {
    id: "workplace",
    title: "Systems already in use",
    description:
      "Support, security and integration work starts from the accounts and applications people already open. Public examples include Azure AD, Gmail and Outlook. We do not replace a working system by default.",
    vendors: ["Azure AD", "Gmail", "Outlook"],
  },
];
