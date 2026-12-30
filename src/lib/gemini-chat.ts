import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders, getRequestIP, getRequestUrl } from "@tanstack/react-start/server";
import { z } from "zod";
import { scheduleChatTranscript } from "@/lib/chat-mail";
import {
  approachReply,
  approachSketchInstruction,
  chatSystemInstruction,
  codeReply,
  personReply,
  teamReply,
  timelineReply,
} from "@/lib/chat-instructions";
import { geminiModelName } from "@/lib/gemini-model";
import { sameSiteHttpUrl } from "@/lib/public-url";
import {
  UNKNOWN_CLIENT_ADDRESS,
  clientAddressFrom,
  createSlidingWindowLimiter,
} from "@/lib/request-guard";

const messageSchema = z.object({
  role: z.enum(["user", "model"]),
  text: z.string().trim().min(1).max(2000),
});

const inputSchema = z.object({
  messages: z.array(messageSchema).min(1).max(40),
  sessionId: z.string().trim().min(8).max(80).optional(),
  page: z.string().trim().max(500).optional(),
});

const HISTORY_LIMIT = 10;

type GeminiPayload = { error?: { status?: string; message?: string } } | null;

function asksForTimeline(text: string) {
  return /\b(how long|how much time|timeline|how soon|when can you (start|begin)|how many (days|weeks|months)|time (would|will|does|do) (your|the) team)\b/i.test(
    text,
  );
}

function wantsAPerson(text: string) {
  return /\b(talk to a person|talk to someone|speak (to|with) (a |someone)|contact (a |the )?(person|team|someone)|get in touch|human)\b/i.test(
    text,
  );
}

function asksAboutTeam(text: string) {
  return /\b(how many (people|engineers|developers)|team size|who (will|would) (work|stay|be on)|named lead|how big (is|would) the team|who stays on)\b/i.test(
    text,
  );
}

function looksLikeCode(text: string) {
  return /<\s*\/?\s*script\b|<\s*\/?\s*[a-z][^>]*>|javascript\s*:/i.test(text);
}

function describesWork(text: string) {
  if (text.trim().length < 40) return false;
  return /\b(i (need|want)|we (need|want)|build|website|app|upload|order|requirement|how would you|can you (build|make)|product)\b/i.test(
    text,
  );
}

function mentionsTeamSize(text: string) {
  return /\b(named lead|two to five|2 to 5|team of \d+)\b/i.test(text);
}

function cleanApproach(raw: string) {
  const first =
    raw
      .replace(/\s+/g, " ")
      .trim()
      .split(/(?<=[.!?])\s/)[0] ?? "";
  const sketch = first
    .replace(/^(we can do something like|we can build|we would build|we will build)\s+/i, "")
    .replace(/[.]+$/, "")
    .trim();
  const words = sketch.split(/\s+/).filter(Boolean);
  if (words.length < 4 || sketch.length > 220) return "";
  if (mentionsTeamSize(sketch)) return "";
  if (/^(this|that)\b/i.test(sketch)) return "";
  if (/\bthis\b/i.test(sketch) && words.length < 8) return "";
  return sketch;
}

export type ChatReply =
  | { ok: true; text: string }
  | { ok: false; error: string; code?: "limit" | "unavailable" };

const WINDOW_MS = 10 * 60 * 1000;
const chatsFromKnownAddress = createSlidingWindowLimiter({
  windowMs: WINDOW_MS,
  maxEvents: 20,
  maxKeys: 5_000,
});
const chatsFromUnknownAddress = createSlidingWindowLimiter({
  windowMs: WINDOW_MS,
  maxEvents: 60,
  maxKeys: 8,
});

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

function isChatRateLimited(address: string) {
  const addressLimiter =
    address === UNKNOWN_CLIENT_ADDRESS ? chatsFromUnknownAddress : chatsFromKnownAddress;
  return addressLimiter.isLimited(address);
}

function enquiryUrl() {
  try {
    return new URL("/contact", getRequestUrl()).toString();
  } catch {
    return "http://localhost:8080/contact";
  }
}

function replyText(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const candidates = (
    payload as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
    }
  ).candidates;
  const parts = candidates?.[0]?.content?.parts ?? [];
  return parts
    .filter((part) => part.text && !part.thought)
    .map((part) => part.text)
    .join("\n")
    .trim();
}

async function askGemini(
  apiKey: string,
  model: string,
  system: string,
  contents: Array<{ role: "user" | "model"; text: string }>,
) {
  let response: Response | null = null;
  let payload: GeminiPayload = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: contents.map((message) => ({
            role: message.role,
            parts: [{ text: message.text }],
          })),
          generationConfig: { temperature: 0.4, maxOutputTokens: 512 },
        }),
        signal: AbortSignal.timeout(20_000),
      },
    );
    payload = (await response.json().catch(() => null)) as GeminiPayload;
    const busy =
      response.status === 503 ||
      response.status === 500 ||
      payload?.error?.status === "UNAVAILABLE";
    const empty = response.ok && !replyText(payload);
    if ((!busy && !empty) || attempt === 2) break;
    await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
  }
  return { response, payload };
}

export const sendChat = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<ChatReply> => {
    const incoming =
      data && typeof data === "object" && Array.isArray((data as { messages?: unknown }).messages)
        ? {
            ...data,
            messages: (data as { messages: unknown[] }).messages.slice(-HISTORY_LIMIT),
          }
        : data;
    const parsed = inputSchema.safeParse(incoming);
    if (!parsed.success) {
      const tooLong = z
        .object({ messages: z.array(z.object({ text: z.string() })).min(1) })
        .safeParse(data);
      const latest = tooLong.success ? (tooLong.data.messages.at(-1)?.text.trim() ?? "") : "";
      if (latest.length > 2000) {
        return { ok: false, error: "Send a shorter message and try again." };
      }
      return { ok: false, error: "Send a message to continue." };
    }
    const messages = parsed.data.messages.slice(-HISTORY_LIMIT);
    if (messages[messages.length - 1]?.role !== "user") {
      return { ok: false, error: "Send a message to continue." };
    }

    const latestText = messages[messages.length - 1]?.text ?? "";
    const formUrl = enquiryUrl();
    const sessionId = parsed.data.sessionId || "unknown";
    const page = sameSiteHttpUrl(parsed.data.page ?? "") ?? "";
    function answered(text: string): ChatReply {
      scheduleChatTranscript(sessionId, page, [...messages, { role: "model", text }]);
      return { ok: true, text };
    }
    // Limit every reply path, including the canned shortcuts below. They call
    // answered(), which schedules a transcript email, so leaving them
    // unguarded allowed unlimited transcript mail with rotating sessionIds.
    if (isChatRateLimited(clientAddress())) {
      return { ok: false, error: "Too many messages. Please use the enquiry form.", code: "limit" };
    }
    if (asksForTimeline(latestText)) {
      return answered(timelineReply(formUrl));
    }
    if (asksAboutTeam(latestText)) {
      return answered(teamReply(formUrl));
    }
    if (wantsAPerson(latestText)) {
      return answered(personReply(formUrl));
    }
    if (looksLikeCode(latestText)) {
      return answered(codeReply(formUrl));
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = geminiModelName(process.env.GEMINI_MODEL);
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not set");
      return { ok: false, error: "The chat is not available right now.", code: "unavailable" };
    }

    const system = describesWork(latestText)
      ? approachSketchInstruction()
      : chatSystemInstruction(formUrl);
    const contents = describesWork(latestText)
      ? [{ role: "user" as const, text: latestText }]
      : messages.map((message) => ({
          role: message.role,
          text:
            message.role === "model" && mentionsTeamSize(message.text)
              ? teamReply(formUrl)
              : message.text,
        }));

    let response: Response | null = null;
    let payload: GeminiPayload = null;
    try {
      const result = await askGemini(apiKey, model, system, contents);
      response = result.response;
      payload = result.payload;
    } catch (error) {
      console.error("Gemini request failed", error instanceof Error ? error.name : "unknown");
      return { ok: false, error: "The assistant is busy right now. Send that message again." };
    }

    if (!response) {
      return { ok: false, error: "The assistant is busy right now. Send that message again." };
    }
    if (response.status === 429 || payload?.error?.status === "RESOURCE_EXHAUSTED") {
      console.error("Gemini quota reached", response.status);
      return {
        ok: false,
        error: "The assistant is paused until the free daily allowance returns.",
        code: "limit",
      };
    }
    if (
      response.status === 503 ||
      response.status === 500 ||
      payload?.error?.status === "UNAVAILABLE"
    ) {
      console.error("Gemini was busy", response.status, payload?.error?.status ?? "unknown");
      return { ok: false, error: "The assistant is busy right now. Send that message again." };
    }
    if (!response.ok) {
      console.error(
        "Gemini rejected the chat",
        response.status,
        payload?.error?.status ?? "unknown",
      );
      return { ok: false, error: "The assistant could not reply. Please use the enquiry form." };
    }

    const text = payload ? replyText(payload) : "";
    if (!text) {
      return { ok: false, error: "The assistant is busy right now. Send that message again." };
    }
    if (describesWork(latestText)) {
      const approach = cleanApproach(text);
      if (!approach) {
        return { ok: false, error: "The assistant is busy right now. Send that message again." };
      }
      return answered(approachReply(formUrl, approach));
    }
    if (mentionsTeamSize(text)) {
      return answered(teamReply(formUrl));
    }
    return answered(text);
  });
