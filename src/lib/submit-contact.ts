import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { site } from "@/data/site";

const interestIds = ["ai-agents", "automation", "cloud", "security", "engineering"] as const;
const budgetOptions = ["< $25K", "$25K to $75K", "$75K to $250K", "$250K+"] as const;

const interestLabels: Record<(typeof interestIds)[number], string> = {
  "ai-agents": "AI Agents",
  automation: "Automation",
  cloud: "Cloud",
  security: "Cyber Security",
  engineering: "Engineering",
};

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80),
  lastName: z.string().trim().min(1, "Last name is required.").max(80),
  email: z.string().trim().email("Enter a valid work email.").max(160),
  company: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(10, "Add a bit more detail (at least a sentence).").max(4000),
  interests: z.array(z.enum(interestIds)).min(1, "Pick at least one topic.").max(interestIds.length),
  budget: z.enum(budgetOptions),
  website: z.string().max(200).optional().default(""),
});

export type ContactResult = { ok: true } | { ok: false; error: string };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (recentSubmissions.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) {
    recentSubmissions.set(key, recent);
    return true;
  }
  recent.push(now);
  recentSubmissions.set(key, recent);
  return false;
}

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }): Promise<ContactResult> => {
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form and try again." };
    }

    const input = parsed.data;
    if (input.website.trim() !== "") {
      return { ok: true };
    }

    let ip = "unknown";
    try {
      ip = getRequestIP() || "unknown";
    } catch {
      ip = "unknown";
    }
    if (isRateLimited(`${ip}:${input.email.toLowerCase()}`)) {
      return { ok: false, error: "Too many messages from this address. Please try again later." };
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const to = process.env.CONTACT_TO_EMAIL?.trim();
    const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Triodec <onboarding@resend.dev>";
    if (!apiKey || !to) {
      console.error("RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
      return { ok: false, error: `The contact form is not configured yet. Please email ${site.email}.` };
    }

    const name = `${input.firstName} ${input.lastName}`;
    const interests = input.interests.map((id) => interestLabels[id]).join(", ");
    const text = [
      `Name: ${name}`,
      `Email: ${input.email}`,
      `Company: ${input.company || "Not provided"}`,
      `Interests: ${interests}`,
      `Budget: ${input.budget}`,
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
      console.error("Contact provider request failed", error instanceof Error ? error.name : "unknown");
      return { ok: false, error: `We couldn't send your message. Please try again, or email ${site.email}.` };
    }

    if (!response.ok) {
      console.error("Contact provider rejected the submission", response.status);
      return { ok: false, error: `We couldn't send your message. Please try again, or email ${site.email}.` };
    }

    return { ok: true };
  });
