import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ChatNotice } from "../src/components/chat/ChatNotice";
import { Footer } from "../src/components/layout/Footer";
import { ContactForm } from "../src/components/sections/ContactForm";
import { LegalPage } from "../src/components/sections/LegalPage";
import { legalDocuments, onlyIfViewable, viewableLegalPaths } from "../src/data/legal";
import { contactNotice } from "../src/data/legal/contact-notice";
import { privacyPolicy } from "../src/data/legal/privacy";
import {
  isPublished,
  legalDetails,
  list,
  review,
  text,
  unresolvedItems,
  type LegalDetails,
  type LegalDocument,
  type LegalPath,
} from "../src/data/legal/shared";
import { site } from "../src/data/site";
import { isChatAllowed } from "../src/lib/chat-access";
import { buildSitemapXml } from "../src/lib/generate-public-seo";
import { legalHead } from "../src/lib/legal-head";

const BANNER = "DRAFT – NOT APPROVED FOR PUBLICATION";
const REVIEW_LABEL = "Internal review – not for publication";
const allPaths: LegalPath[] = ["/privacy", "/terms", "/security"];
const publicCopy = JSON.stringify([...legalDocuments, contactNotice, legalDetails]);

const confirmedDetails: LegalDetails = {
  legalName: "Example Company",
  privacyEmail: "privacy@example.com",
  securityEmail: "security@example.com",
  address: "1 Example Street",
  domain: new URL(site.url).host,
  jurisdiction: "Example City",
};

/** A finished page. Each test breaks one thing to show that the check catches it. */
const finished: LegalDocument = {
  path: "/terms",
  title: "Finished page",
  intro: "Intro",
  metaTitle: "Finished page",
  metaDescription: "Description",
  lastUpdated: "1 January 2030",
  approved: true,
  sections: [{ title: "Who we are", blocks: [text("Run by {legalName}.")] }],
};

async function render(element: ReactElement, legalPaths: LegalPath[]) {
  const rootRoute = createRootRoute({ loader: () => ({ legalPaths, chatEnabled: false }) });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => element,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  return renderToStaticMarkup(createElement(RouterProvider, { router } as never));
}

function linksIn(html: string) {
  return [...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
}

describe("publication check", () => {
  test("publishes every current page and the form notice", () => {
    expect(legalDocuments.map((document) => document.path)).toEqual(allPaths);
    for (const content of [...legalDocuments, contactNotice]) {
      expect(content.approved).toBe(true);
      expect(unresolvedItems(content)).toEqual([]);
      expect(isPublished(content)).toBe(true);
    }
  });

  test("uses the same contact email and company name as the rest of the site", () => {
    expect(legalDetails.legalName).toBe("Triodec Solutions");
    expect(legalDetails.privacyEmail).toBe(site.email);
    expect(legalDetails.securityEmail).toBe(site.email);
    expect(legalDetails.address).toBe("");
    expect(legalDetails.domain).toBe(new URL(site.url).host);
  });

  test("keeps draft labels, review notes and placeholders out of the public copy", () => {
    expect(publicCopy).not.toMatch(/review note|Proposed wording|Needs confirmation|DRAFT/i);
    expect(publicCopy).not.toContain('"type":"review"');
    expect(publicCopy).not.toMatch(/Chinar|Prahlad Nagar|380015|Correspondence address/i);
    for (const content of [...legalDocuments, contactNotice]) {
      const filled = JSON.stringify(content.sections).replaceAll(
        /\{(\w+)\}/g,
        (_, name: keyof LegalDetails) => legalDetails[name],
      );
      expect(filled).toContain("Triodec Solutions");
      expect(filled).toContain(site.email);
    }
  });

  test("publishes a page only when it is complete and approved", () => {
    expect(unresolvedItems(finished, confirmedDetails)).toEqual([]);
    expect(isPublished(finished, confirmedDetails)).toBe(true);
    expect(isPublished({ ...finished, approved: false }, confirmedDetails)).toBe(false);
  });

  test("requires a publication date", () => {
    const undated = { ...finished, lastUpdated: " " };
    expect(unresolvedItems(undated, confirmedDetails)).toEqual(["lastUpdated"]);
    expect(isPublished(undated, confirmedDetails)).toBe(false);
  });

  test("detects unfilled company details in text and lists", () => {
    const details = { ...confirmedDetails, legalName: "", address: "" };
    const page = {
      ...finished,
      sections: [{ title: "A", blocks: [text("By {legalName}."), list("At {address}.")] }],
    };
    expect(unresolvedItems(page, details)).toEqual(["legalName", "address"]);
    expect(isPublished(page, details)).toBe(false);
  });

  test("detects review notes", () => {
    const page = { ...finished, sections: [{ title: "Liability", blocks: [review("Check.")] }] };
    expect(unresolvedItems(page, confirmedDetails)).toEqual(['review note in "Liability"']);
    expect(isPublished(page, confirmedDetails)).toBe(false);
  });

  test("requires the confirmed domain to match the one used in canonical links", () => {
    expect(isPublished(finished, { ...confirmedDetails, domain: "" })).toBe(false);
    expect(isPublished(finished, { ...confirmedDetails, domain: "other.example" })).toBe(false);
  });
});

describe("production access", () => {
  test("serves published pages outside local development", () => {
    for (const document of legalDocuments) {
      expect(onlyIfViewable(document, false)).toBe(document);
      expect(onlyIfViewable(document, true)).toBe(document);
    }
    expect(onlyIfViewable(contactNotice, false)).toBe(contactNotice);
    expect(onlyIfViewable({ ...finished, approved: false }, false, confirmedDetails)).toBeNull();
    expect(onlyIfViewable(finished, false, confirmedDetails)).toBe(finished);
  });

  test("loads all three routes through the server check, not from the page bundle", () => {
    for (const path of allPaths) {
      const route = readFileSync(`src/routes${path}.tsx`, "utf8");
      expect(route).toContain(`loader: () => loadLegalDocument("${path}")`);
      expect(route).not.toContain("@/data/legal");
    }
  });

  test("lists published pages in the sitemap", () => {
    const current = buildSitemapXml();
    const committed = readFileSync("public/sitemap.xml", "utf8");
    for (const path of allPaths) {
      expect(current).toContain(`${site.url}${path}</loc>`);
      expect(committed).toContain(`${site.url}${path}</loc>`);
    }
    const mixed = buildSitemapXml(
      [finished, { ...privacyPolicy, approved: false }],
      confirmedDetails,
    );
    expect(mixed).toContain(`${site.url}/terms</loc>`);
    expect(mixed).not.toContain(`${site.url}/privacy</loc>`);
  });

  test("shows published pages in the footer", async () => {
    const inProduction = linksIn(await render(createElement(Footer), viewableLegalPaths(false)));
    for (const path of allPaths) expect(inProduction).toContain(path);
    expect(inProduction).not.toContain("#");
    expect(inProduction).toContain("/contact");

    const published = viewableLegalPaths(
      false,
      [finished, { ...privacyPolicy, approved: false }],
      confirmedDetails,
    );
    const withTerms = linksIn(await render(createElement(Footer), published));
    expect(withTerms).toContain("/terms");
    expect(withTerms).not.toContain("/privacy");
  });
});

describe("page rendering", () => {
  test("renders the published pages without draft banners or review notes", async () => {
    for (const document of legalDocuments) {
      const html = await render(createElement(LegalPage, { document }), allPaths);
      expect(html).not.toContain(BANNER);
      expect(html).not.toContain(REVIEW_LABEL);
      expect(html).not.toContain("<aside");
      expect(html).not.toContain("<mark");
      expect(html).toContain("Triodec Solutions");
      expect(html).toContain(site.email);
      expect(html).toContain(document.lastUpdated);
      expect(html).toContain("Effective and last updated:");
      expect(html).toContain('dateTime="2026-12-30"');
      for (const section of document.sections) {
        expect(section.id).toBeTruthy();
        expect(html).toContain(`id="${section.id}"`);
      }
    }
  });

  test("marks unfinished drafts and their review notes clearly", async () => {
    const page = {
      ...finished,
      approved: false,
      lastUpdated: "",
      sections: [{ title: "A", blocks: [text("By {legalName}."), review("Secret note.")] }],
    };
    const html = await render(createElement(LegalPage, { document: page }), allPaths);
    expect(html).toContain(BANNER);
    expect(html).toContain(REVIEW_LABEL);
    expect(html).toContain("<mark");
  });

  test("never renders a review note as an ordinary paragraph", async () => {
    const page = { ...finished, sections: [{ title: "A", blocks: [review("Secret note.")] }] };
    const html = await render(createElement(LegalPage, { document: page }), allPaths);
    const outsideNotes = html.replace(/<aside[\s\S]*?<\/aside>/g, "");
    expect(html).toContain("Secret note.");
    expect(outsideNotes).not.toContain("Secret note.");
  });

  test("does not ask search engines to skip published pages", () => {
    for (const document of legalDocuments) {
      expect(legalHead(document).meta).not.toContainEqual({ name: "robots", content: "noindex" });
      expect(legalHead(document).meta).toContainEqual({
        name: "twitter:title",
        content: document.metaTitle,
      });
      expect(legalHead(document).meta).toContainEqual({
        name: "twitter:description",
        content: document.metaDescription,
      });
    }
    expect(legalHead(undefined).meta).toContainEqual({ name: "robots", content: "noindex" });
    expect(legalHead({ ...finished, approved: false }).meta).toContainEqual({
      name: "robots",
      content: "noindex",
    });
  });

  test("points internal links at real routes, and drops links to unpublished pages", async () => {
    const targets = [...legalDocuments, contactNotice].flatMap((content) =>
      [...JSON.stringify(content.sections).matchAll(/\]\((\/[\w-]+)\)/g)].map(([, path]) => path),
    );
    expect(targets.length).toBeGreaterThan(0);
    for (const path of targets) expect(existsSync(`src/routes${path}.tsx`)).toBe(true);

    const page = createElement(LegalPage, { document: privacyPolicy });
    expect(linksIn(await render(page, allPaths))).toContain("/security");
    expect(linksIn(await render(page, ["/privacy"]))).not.toContain("/security");
  });
});

describe("Contact form and chat notices", () => {
  test("links the form to a section that exists in the Privacy Policy", async () => {
    const form = linksIn(await render(createElement(ContactForm, {}), ["/privacy"]));
    expect(form).toContain("/privacy#contact-form-data");
    const policy = await render(createElement(LegalPage, { document: privacyPolicy }), allPaths);
    expect(policy.match(/id="contact-form-data"/g)?.length).toBe(1);
  });

  test("shows the form notice before the submit button, including who receives the data", async () => {
    const html = await render(createElement(ContactForm, { notice: contactNotice }), ["/privacy"]);
    const noticeAt = html.indexOf("How we use the information in this form");
    const submitAt = html.indexOf("Send enquiry");
    expect(noticeAt).toBeGreaterThan(-1);
    expect(submitAt).toBeGreaterThan(noticeAt);
    expect(html).toContain("Who receives it");
    expect(html).toContain("providers that host this website and deliver our email");
  });

  test("does not link the form to a policy that visitors cannot open", async () => {
    const html = await render(createElement(ContactForm, {}), []);
    expect(html).toContain("When you submit this form, Triodec uses the information you provide");
    expect(html).not.toContain("/privacy");
  });

  test("describes the budget exactly as the form sends it", async () => {
    const html = await render(createElement(ContactForm, {}), []);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Not sure yet</);
    const policy = JSON.stringify(privacyPolicy.sections);
    expect(policy).toContain("The budget option you select, including 'Not sure yet'.");
    expect(policy).not.toContain("budget range you select, if provided");
    expect(JSON.stringify(contactNotice.sections)).toContain("including 'Not sure yet'");
  });

  test("offers the same privacy rights in the policy and the form notice", () => {
    const policy = JSON.stringify(privacyPolicy.sections);
    const notice = JSON.stringify(contactNotice.sections);
    for (const phrase of [
      "Give you a copy of the personal information we hold about you.",
      "Correct or update it.",
      "Delete it.",
      "Stop using it for a particular purpose.",
      "Privacy complaint",
    ]) {
      expect(policy).toContain(phrase);
    }
    expect(notice).toContain("give you a copy of your information");
    expect(notice).toContain("Privacy complaint");
    expect(policy).not.toContain("By using this website, you acknowledge this Policy.");
    expect(policy).not.toContain("Continued use of the website after an update");
    expect(policy).toContain("anyone under 18");
    expect(publicCopy).not.toMatch(/\[[A-Z][A-Z ]+\]/);
  });

  test("keeps the street address out of the public llms.txt file", () => {
    const llms = readFileSync("public/llms.txt", "utf8");
    expect(llms).not.toMatch(/Chinar|Prahlad Nagar|380015/);
    expect(llms).toContain("Location: Ahmedabad, Gujarat");
  });

  test("describes the cookies and session storage the site actually uses", () => {
    const policy = JSON.stringify(privacyPolicy.sections);
    expect(policy).toContain(
      "does not currently set cookies for analytics, advertising or tracking",
    );
    expect(policy).toContain("session storage to remember your scroll position");
    expect(policy).not.toContain("Google Analytics");
    expect(policy).not.toContain("td_consent");
  });

  test("keeps the chat off without approval and a published Privacy Policy", () => {
    expect(isChatAllowed(undefined, true)).toBe(false);
    expect(isChatAllowed("", true)).toBe(false);
    expect(isChatAllowed("yes", true)).toBe(false);
    expect(isChatAllowed("true", false)).toBe(false);
    expect(isChatAllowed("true", true)).toBe(true);
    expect(isChatAllowed("true", viewableLegalPaths(false).includes("/privacy"))).toBe(true);
    expect(isChatAllowed(undefined, viewableLegalPaths(false).includes("/privacy"))).toBe(false);
  });

  test("tells visitors how the chat handles messages", async () => {
    const html = await render(createElement(ChatNotice), ["/privacy"]);
    expect(html).toContain("Google&#x27;s Gemini service");
    expect(html).toContain("not emailed to Triodec");
    expect(html).toContain("passwords");
    expect(linksIn(html)).toContain("/privacy");
  });
});
