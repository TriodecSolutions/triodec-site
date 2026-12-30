import { isPublished, type LegalDocument } from "@/data/legal/shared";
import { absoluteUrl, canonicalLink } from "@/lib/seo";

const noindex = { name: "robots", content: "noindex" };

/** Page title, description and canonical URL. There is no document when a draft is held back. */
export function legalHead(document: LegalDocument | undefined) {
  if (!document) return { meta: [{ title: "Page not found | Triodec" }, noindex] };
  return {
    meta: [
      { title: document.metaTitle },
      { name: "description", content: document.metaDescription },
      { property: "og:title", content: document.metaTitle },
      { property: "og:description", content: document.metaDescription },
      { property: "og:url", content: absoluteUrl(document.path) },
      { name: "twitter:title", content: document.metaTitle },
      { name: "twitter:description", content: document.metaDescription },
      ...(isPublished(document) ? [] : [noindex]),
    ],
    links: [canonicalLink(document.path)],
  };
}
