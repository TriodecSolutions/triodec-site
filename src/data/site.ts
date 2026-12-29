export const site = {
  name: "Triodec",
  url: "https://triodec.com",
  founded: 2022,
  tagline: "Custom software, web and mobile apps, and practical AI.",
  description:
    "Triodec designs, builds and improves custom software, web and mobile apps, and practical AI, along with the cloud and integrations behind them.",
  email: "solutions@triodec.com",
  phone: "+91 87350 69548",
  address: "Chinar Bungalows, Prahlad Nagar, Ahmedabad, Gujarat 380015",
  postalAddress: {
    streetAddress: "Chinar Bungalows, Prahlad Nagar",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380015",
    addressCountry: "IN",
  },
  hours: "Mon to Fri, 9:00 to 18:00 IST",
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
