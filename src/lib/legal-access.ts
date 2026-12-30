import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { legalDocuments, onlyIfViewable, viewableLegalPaths } from "@/data/legal";
import { contactNotice } from "@/data/legal/contact-notice";
import type { LegalPath } from "@/data/legal/shared";
import { isChatAllowed } from "@/lib/chat-access";

// These run on the server only, so draft text never reaches the browser in a production build.

const readLegalDocument = createServerFn({ method: "GET" })
  .validator((path: LegalPath) => z.enum(["/privacy", "/terms", "/security"]).parse(path))
  .handler(async ({ data: path }) => {
    const document = legalDocuments.find((candidate) => candidate.path === path);
    return document ? onlyIfViewable(document, import.meta.env.DEV) : null;
  });

export async function loadLegalDocument(path: LegalPath) {
  const document = await readLegalDocument({ data: path });
  if (!document) throw notFound();
  return document;
}

export const readContactNotice = createServerFn({ method: "GET" }).handler(async () =>
  onlyIfViewable(contactNotice, import.meta.env.DEV),
);

/** What every page needs to know: which legal pages it may link to, and whether chat is on. */
export const readSiteStatus = createServerFn({ method: "GET" }).handler(async () => {
  const legalPaths = viewableLegalPaths(import.meta.env.DEV);
  return {
    legalPaths,
    chatEnabled: isChatAllowed(process.env.GEMINI_CHAT_APPROVED, legalPaths.includes("/privacy")),
  };
});
