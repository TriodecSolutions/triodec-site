type Turn = { role: "user" | "model"; text: string };

type PendingTranscript = {
  timer: ReturnType<typeof setTimeout>;
  page: string;
  messages: Turn[];
};

const QUIET_MS = 3 * 60 * 1000;
const pendingTranscripts = new Map<string, PendingTranscript>();

function transcriptText(page: string, messages: Turn[]) {
  const lines = messages.map((message) => `${message.role === "user" ? "Visitor" : "Triodec"}: ${message.text}`);
  return [`Page: ${page || "Not recorded"}`, "", ...lines].join("\n\n");
}

export async function deliverChatTranscript(page: string, messages: Turn[]) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Triodec <onboarding@resend.dev>";
  if (!apiKey || !to || messages.length === 0) {
    console.error("Chat transcript email skipped");
    return false;
  }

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
        subject: "Triodec website chat",
        text: transcriptText(page, messages),
      }),
      signal: AbortSignal.timeout(12_000),
    });
  } catch (error) {
    console.error("Chat transcript email failed", error instanceof Error ? error.name : "unknown");
    return false;
  }

  if (!response.ok) {
    console.error("Chat transcript email was rejected", response.status);
    return false;
  }
  return true;
}

export function scheduleChatTranscript(sessionId: string, page: string, messages: Turn[]) {
  const key = sessionId.trim() || "unknown";
  const existing = pendingTranscripts.get(key);
  if (existing) clearTimeout(existing.timer);

  if (pendingTranscripts.size > 100) {
    const oldest = pendingTranscripts.keys().next().value;
    if (oldest) {
      const stale = pendingTranscripts.get(oldest);
      if (stale) clearTimeout(stale.timer);
      pendingTranscripts.delete(oldest);
    }
  }

  const timer = setTimeout(() => {
    pendingTranscripts.delete(key);
    void deliverChatTranscript(page, messages);
  }, QUIET_MS);
  pendingTranscripts.set(key, { timer, page, messages });
}
