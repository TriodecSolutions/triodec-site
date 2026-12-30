import { privacyPolicy } from "./privacy";
import { securityPage } from "./security";
import {
  isPublished,
  legalDetails,
  type LegalContent,
  type LegalDocument,
  type LegalPath,
} from "./shared";
import { termsOfUse } from "./terms";

export const legalDocuments: LegalDocument[] = [privacyPolicy, termsOfUse, securityPage];

/** Drafts are for local development. Everywhere else, only published content is available. */
export function onlyIfViewable<T extends LegalContent>(
  content: T,
  showDrafts: boolean,
  details = legalDetails,
): T | null {
  return showDrafts || isPublished(content, details) ? content : null;
}

export function viewableLegalPaths(
  showDrafts: boolean,
  documents = legalDocuments,
  details = legalDetails,
): LegalPath[] {
  return documents
    .filter((document) => onlyIfViewable(document, showDrafts, details))
    .map((document) => document.path);
}
