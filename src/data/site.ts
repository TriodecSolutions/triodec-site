export function yearsSinceFounding(now = new Date()) {
  return now.getFullYear() - site.founded;
}

export const site = {
  name: "Triodec",
  url: "https://triodec.com",
  founded: 2022,
  experienceYears: 25,
  tagline: "Software, cloud, and AI for teams that already have a business.",
  description:
    "Triodec started in 2022. We build software, cloud platforms, and AI for companies that already have customers, staff, and a stack.",
  email: "solutions@triodec.com",
  phone: "+1 (555) 010-2024",
  address: "1500 Broadway, New York, NY 10036",
  hours: "Mon to Fri, 9:00 to 18:00 ET",
  responseTime: "Within one business day",
  social: {
    linkedin: "https://www.linkedin.com/company/triodec",
  },
};

export const mainNav = [
  { label: "AI", to: "/ai" },
  { label: "Solutions", to: "/solutions" },
  { label: "Industries", to: "/industries" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
] as const;

export const footerNav = {
  company: [
    { label: "About", to: "/about" },
    { label: "Case Studies", to: "/case-studies" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ],
} as const;
