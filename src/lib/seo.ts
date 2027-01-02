import { site } from "@/data/site";

export function absoluteUrl(path = "/") {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalLink(path: string) {
  return { rel: "canonical" as const, href: absoluteUrl(path) };
}

/**
 * Serialize JSON for embedding in a <script> tag. Escaping `<`, `>`, and `&`
 * as Unicode escapes keeps a string value such as "</script>" from closing
 * the script element early, while remaining valid JSON that parses back to
 * the original data.
 */
export function jsonLdHtml(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function publishedPhone() {
  // 555 numbers are reserved for fiction. Keep the placeholder off public markup.
  if (/555/.test(site.phone)) return undefined;
  return site.phone;
}

export function organizationJsonLd() {
  const telephone = publishedPhone();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    ...(telephone ? { telephone } : {}),
    foundingDate: String(site.founded),
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
      width: 1080,
      height: 266,
    },
    address: {
      "@type": "PostalAddress",
      ...site.postalAddress,
    },
    sameAs: [site.social.linkedin],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  authorName?: string;
  authorRole?: string;
  section?: string;
  type?: "Article" | "BlogPosting";
}) {
  const published = input.datePublished
    ? (() => {
        const parsed = new Date(input.datePublished);
        return Number.isNaN(parsed.getTime()) ? input.datePublished : parsed.toISOString();
      })()
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.url,
    },
    image: input.image ? [input.image] : undefined,
    datePublished: published,
    inLanguage: "en",
    ...(input.section ? { articleSection: input.section } : {}),
    author: input.authorName
      ? {
          "@type": "Person",
          name: input.authorName,
          ...(input.authorRole ? { jobTitle: input.authorRole } : {}),
        }
      : { "@type": "Organization", name: site.name },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function jobPostingJsonLd(input: {
  title: string;
  description: string;
  location: string;
  employmentType: string;
  datePosted: string;
}) {
  const isRemote = /remote/i.test(input.location);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: input.title,
    description: input.description,
    datePosted: input.datePosted,
    hiringOrganization: {
      "@type": "Organization",
      name: site.name,
      sameAs: site.url,
    },
    employmentType: input.employmentType.toUpperCase().replace("-", "_"),
    ...(isRemote
      ? { jobLocationType: "TELECOMMUTE" }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              ...site.postalAddress,
            },
          },
        }),
    url: absoluteUrl("/careers"),
  };
}

/** Public measurement ID. Empty until the production Analytics property exists. */
export function googleMeasurementId() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? "";
  return /^G-[A-Z0-9]+$/.test(id) ? id : "";
}

/** HTML-tag verification token. Empty when Search Console is verified by DNS. */
export function googleSiteVerification() {
  const token = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim() ?? "";
  return /^[A-Za-z0-9_-]{8,}$/.test(token) ? token : "";
}
