import { site } from "@/data/site";

export const legalPlaceholders = {
  legalName: "Full registered legal name",
  privacyEmail: "Approved privacy contact email",
  securityEmail: "Confirmed security reporting email",
  address: "Confirmed business correspondence address",
  domain: "Confirmed website domain",
  jurisdiction: "Jurisdiction to be confirmed by Triodec's legal reviewer",
};

export type LegalDetail = keyof typeof legalPlaceholders;
export type LegalDetails = Record<LegalDetail, string>;

/**
 * Company details used on the legal pages. Leave a value empty until Triodec has confirmed it.
 * Open items are tracked in docs/legal-page-approval-checklist.md.
 */
export const legalDetails: LegalDetails = {
  legalName: "Triodec Solutions",
  privacyEmail: site.email,
  securityEmail: site.email,
  address: "",
  domain: new URL(site.url).host,
  jurisdiction: "Ahmedabad, Gujarat",
};

/**
 * Text supports {detailName}, **bold** and [link text](/path).
 * A "review" block is an internal note. Replace it with approved text, or remove it once settled.
 */
export type LegalBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string; id?: string }
  | { type: "list"; items: string[] }
  | { type: "review"; text: string };

export type LegalSection = { title: string; id?: string; blocks: LegalBlock[] };

/** The part of a page or notice that decides whether it can be published. */
export type LegalContent = {
  /** Publication date approved by Triodec, as it should appear to visitors. */
  lastUpdated: string;
  /** Set to true only after Triodec has approved the complete content. */
  approved: boolean;
  sections: LegalSection[];
};

export type LegalPath = "/privacy" | "/terms" | "/security";

export type LegalDocument = LegalContent & {
  path: LegalPath;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
};

export const text = (value: string): LegalBlock => ({ type: "text", text: value });
export const heading = (value: string, id?: string): LegalBlock => ({
  type: "heading",
  text: value,
  id,
});
export const list = (...items: string[]): LegalBlock => ({ type: "list", items });
export const review = (value: string): LegalBlock => ({ type: "review", text: value });

/** Everything that still has to be settled before the content can be published. */
export function unresolvedItems(content: LegalContent, details = legalDetails): string[] {
  const items: string[] = [];
  if (!content.lastUpdated.trim()) items.push("lastUpdated");

  // Canonical links and the sitemap use site.url, so it has to be the confirmed domain.
  const domain = details.domain.trim().replace(/^https?:\/\//, "");
  if (!domain) items.push("domain");
  else if (domain.replace(/\/$/, "") !== new URL(site.url).host) {
    items.push("domain does not match site.url");
  }

  for (const section of content.sections) {
    for (const block of section.blocks) {
      if (block.type === "review") {
        items.push(`review note in "${section.title}"`);
        continue;
      }
      const value = block.type === "list" ? block.items.join(" ") : block.text;
      for (const [, name] of value.matchAll(/\{(\w+)\}/g)) {
        if (!details[name as LegalDetail]?.trim()) items.push(name);
      }
    }
  }
  return [...new Set(items)];
}

/** The one publication check. Filling in the details is not enough without approval. */
export function isPublished(content: LegalContent, details = legalDetails) {
  return content.approved && unresolvedItems(content, details).length === 0;
}
