import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { site } from "@/data/site";
import {
  UNKNOWN_CLIENT_ADDRESS,
  clientAddressFrom,
  createSlidingWindowLimiter,
} from "@/lib/request-guard";

const interestIds = [
  "ai-chatbots",
  "ai-agents",
  "ai-integrations",
  "intelligent-automation",
  "ai-consulting",
  "generative-ai",
  "ai-not-sure",
  "automation",
  "cloud",
  "security",
  "engineering",
  "custom-software",
  "web",
  "mobile",
  "existing-systems",
  "integrations",
  "consulting",
  "managed-it",
  "other",
] as const;
const budgetOptions = [
  "< $25K",
  "$25K to $75K",
  "$75K to $250K",
  "$250K+",
  "Not sure yet",
] as const;

const interestLabels: Record<(typeof interestIds)[number], string> = {
  "ai-chatbots": "AI Chatbots",
  "ai-agents": "AI Agents",
  "ai-integrations": "AI Integrations",
  "intelligent-automation": "Intelligent Automation",
  "ai-consulting": "AI Consulting",
  "generative-ai": "Generative AI Development",
  "ai-not-sure": "AI / Not sure yet",
  automation: "Automation",
  cloud: "Cloud",
  security: "Cyber Security",
  engineering: "Engineering",
  "custom-software": "Custom software development",
  web: "Web development",
  mobile: "Mobile app development",
  "existing-systems": "Existing system improvements",
  integrations: "Integrations",
  consulting: "Technology consulting",
  "managed-it": "Managed IT services",
  other: "Not sure yet",
};

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80),
  lastName: z.string().trim().min(1, "Last name is required.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  company: z.string().trim().max(120).optional().default(""),
  companyWebsite: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10, "Add a bit more detail (at least a sentence).").max(4000),
  interests: z
    .array(z.enum(interestIds))
    .min(1, "Choose at least one area, or select Not sure yet.")
    .max(interestIds.length),
  budget: z.enum(budgetOptions),
  website: z.string().max(200).optional().default(""),
});

export type ContactResult = { ok: true } | { ok: false; error: string };

const WINDOW_MS = 10 * 60 * 1000;
const submissionsFromKnownAddress = createSlidingWindowLimiter({
  windowMs: WINDOW_MS,
  maxEvents: 5,
  maxKeys: 5_000,
});
const submissionsFromUnknownAddress = createSlidingWindowLimiter({
  windowMs: WINDOW_MS,
  maxEvents: 40,
  maxKeys: 8,
});
const submissionsFromEmail = createSlidingWindowLimiter({
  windowMs: WINDOW_MS,
  maxEvents: 5,
  maxKeys: 5_000,
});

function singleLine(value: string) {
  const flattened = Array.from(value, (character) => {
    const code = character.charCodeAt(0);
    return code <= 31 || code === 127 || code === 0x2028 || code === 0x2029 ? " " : character;
  }).join("");
  return flattened.replace(/ +/g, " ").trim();
}

function clientAddress() {
  try {
    const headers = getRequestHeaders();
    return clientAddressFrom({
      trustProxyHeaders: process.env.VERCEL === "1",
      realIp: headers.get("x-real-ip"),
      forwardedFor: headers.get("x-forwarded-for"),
      socketAddress: getRequestIP(),
    });
  } catch {
    return UNKNOWN_CLIENT_ADDRESS;
  }
}

function isContactRateLimited(address: string, email: string) {
  const addressLimiter =
    address === UNKNOWN_CLIENT_ADDRESS
      ? submissionsFromUnknownAddress
      : submissionsFromKnownAddress;
  if (addressLimiter.isLimited(address)) return true;
  return submissionsFromEmail.isLimited(email);
}

export const submitContact = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<ContactResult> => {
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Check the form and try again.",
      };
    }

    const input = parsed.data;
    if (input.website.trim() !== "") {
      return { ok: true };
    }

    if (isContactRateLimited(clientAddress(), input.email.toLowerCase())) {
      return { ok: false, error: "Too many messages from this address. Please try again later." };
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const to = process.env.CONTACT_TO_EMAIL?.trim();
    const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Triodec <onboarding@resend.dev>";
    if (!apiKey || !to) {
      console.error("RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
      return {
        ok: false,
        error: `The contact form is not configured yet. Please email ${site.email}.`,
      };
    }

    const name = singleLine(`${input.firstName} ${input.lastName}`);
    const interests = input.interests.map((id) => interestLabels[id]).join(", ");
    const text = [
      `Name: ${name}`,
      `Email: ${singleLine(input.email)}`,
      `Company: ${singleLine(input.company || "Not provided")}`,
      `Website: ${singleLine(input.companyWebsite || "Not provided")}`,
      `Interests: ${interests}`,
      `Budget: ${singleLine(input.budget)}`,
      "",
      input.message,
    ].join("\n");

    let response: Response;
    try {
      response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: input.email,
          subject: `Triodec website inquiry from ${name}`,
          text,
        }),
        signal: AbortSignal.timeout(12_000),
      });
    } catch (error) {
      console.error(
        "Contact provider request failed",
        error instanceof Error ? error.name : "unknown",
      );
      return {
        ok: false,
        error: `We couldn't send your message. Please try again, or email ${site.email}.`,
      };
    }

    if (!response.ok) {
      console.error("Contact provider rejected the submission", response.status);
      return {
        ok: false,
        error: `We couldn't send your message. Please try again, or email ${site.email}.`,
      };
    }

    return { ok: true };
  });
