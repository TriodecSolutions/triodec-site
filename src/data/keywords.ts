export type KeywordGroup = { label: string; keywords: string[] };

export const aiKeywords: string[] = [
  "AI",
  "super intelligent",
  "super intelligent services",
  "AI development",
  "AI consulting",
  "super intelligent chatbots",
  "super intelligent agents",
  "super intelligent automation",
];

const webDevelopment: string[] = [
  "web development",
  "web development services",
  "web development company",
  "web design and development",
  "web application development firm",
  "website development",
  "web design services",
  "responsive web design",
  "e-commerce web development",
  "custom web applications",
  "enterprise web apps",
  "full stack web development",
  "frontend development services",
  "custom web development for small business",
  "affordable web development services",
  "e-commerce website development",
  "SaaS web application development",
  "legacy web application modernisation",
  "cloud-based web development for startups",
  "responsive website design and development",
  "progressive web apps development",
  "custom web apps for enterprises",
];

const mobileDevelopment: string[] = [
  "mobile app development",
  "mobile app development services",
  "mobile app company",
  "iOS app development",
  "Android app developer",
  "Android app development company",
  "hybrid app development",
  "React Native development",
  "Flutter development",
  "cross-platform mobile development",
  "enterprise mobile app development",
  "B2B mobile solutions",
  "mobile app UX/UI design",
  "mobile app consulting services",
];

const itConsulting: string[] = [
  "IT support",
  "IT services",
  "IT company",
  "IT consulting",
  "IT services for small business",
  "IT consulting services",
  "IT consulting company",
  "IT support services",
  "managed IT services",
  "IT helpdesk services",
  "IT strategy consulting",
  "IT project consulting",
  "technology consulting for business",
  "IT outsourcing",
  "IT managed services for small business",
  "IT consulting firm near me",
];

const digitalTransformation: string[] = [
  "digital transformation consulting",
  "digital transformation services",
  "digital transformation strategy",
  "business digital transformation",
  "enterprise transformation consulting",
  "digital modernisation consulting",
  "digital strategy consulting",
  "technology transformation services",
];

const cloudServices: string[] = [
  "cloud service providers",
  "cloud computing services",
  "cloud migration services",
  "cloud consulting",
  "cloud architecture design",
  "cloud infrastructure services",
  "cloud strategy consulting",
  "AWS cloud consulting",
  "Azure cloud services",
  "Google Cloud services",
  "hybrid cloud migration",
  "multi-cloud strategy",
  "cloud cost optimisation",
];

const erpSolutions: string[] = [
  "ERP solutions",
  "ERP software development",
  "ERP implementation services",
  "cloud ERP solutions",
  "custom ERP systems",
  "ERP consulting services",
  "ERP integration services",
  "ERP for small business",
  "manufacturing ERP solutions",
  "ERP software for SMB",
  "enterprise resource planning consulting",
  "business process automation",
];

const cybersecurity: string[] = [
  "cybersecurity services",
  "cybersecurity solutions",
  "cybersecurity consulting",
  "network security services",
  "managed security services (MSSP)",
  "data protection services",
  "cybersecurity for SMB",
  "IT security consulting",
  "cloud security consulting",
  "endpoint security solutions",
  "penetration testing services",
  "cybersecurity solutions for small businesses",
  "next-gen firewall services",
  "ransomware protection for companies",
];

const ecommerce: string[] = [
  "e-commerce development",
  "e-commerce website development",
  "Shopify development",
  "Magento development services",
  "WooCommerce development",
  "custom e-commerce solutions",
  "custom Shopify store development for SMBs",
  "headless e-commerce solutions with React",
  "B2B e-commerce platform development services",
  "multi-vendor marketplace development company",
  "progressive web app development for online stores",
  "subscription-based e-commerce website development",
  "e-commerce payment gateway integration services",
  "mobile-first e-commerce website design",
  "enterprise e-commerce development USA",
  "affordable WooCommerce development agency",
  "e-commerce conversion rate optimisation services",
  "secure PCI-DSS compliant e-commerce development",
  "migration from Magento to Shopify Plus",
  "API-driven e-commerce headless CMS integration",
];

const managedIt: string[] = [
  "IT support",
  "IT services",
  "managed IT services",
  "IT helpdesk services",
  "IT support services",
  "IT managed services for small business",
  "IT outsourcing",
];

const solutionKeywordGroups: Record<string, KeywordGroup[]> = {
  "web-development": [
    { label: "Web development", keywords: webDevelopment },
    { label: "E-commerce", keywords: ecommerce },
  ],
  "mobile-development": [{ label: "Mobile app development", keywords: mobileDevelopment }],
  "it-consulting-advisory": [
    { label: "IT consulting", keywords: itConsulting },
    { label: "Digital transformation", keywords: digitalTransformation },
    { label: "ERP", keywords: erpSolutions },
  ],
  "managed-services": [{ label: "IT support", keywords: managedIt }],
  "cloud-services": [{ label: "Cloud services", keywords: cloudServices }],
  "cyber-security": [{ label: "Cybersecurity", keywords: cybersecurity }],
};

export function keywordsForSolution(slug: string): KeywordGroup[] {
  return solutionKeywordGroups[slug] ?? [];
}

export function aiKeywordGroups(): KeywordGroup[] {
  return [{ label: "AI", keywords: aiKeywords }];
}

export function keywordMetaContent(groups: KeywordGroup[]): string {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const group of groups) {
    for (const keyword of group.keywords) {
      const key = keyword.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(keyword);
    }
  }
  return unique.join(", ");
}
