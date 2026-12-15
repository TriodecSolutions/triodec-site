import { useState } from "react";
import { sendChat, type ChatReply } from "@/lib/gemini-chat";
import { sameSiteHttpUrl } from "@/lib/public-url";

type Turn = { role: "user" | "model"; text: string };

const CHOICES = [
  "AI",
  "Cloud",
  "Cyber security",
  "Web and mobile",
  "Consulting",
  "Talk to a person",
];

function MessageText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, index) => {
        const href =
          part.startsWith("http://") || part.startsWith("https://") ? sameSiteHttpUrl(part) : null;
        if (!href) return <span key={index}>{part}</span>;
        return (
          <a key={index} href={href} className="underline break-all" rel="noopener noreferrer">
            {part}
          </a>
        );
      })}
    </>
  );
}

export function SiteChat() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([]);
  const [error, setError] = useState("");
  const [sessionId] = useState(() => crypto.randomUUID());

  if (hidden) return null;

  async function ask(text: string) {
    const next = [...messages, { role: "user" as const, text }];
    setMessages(next);
    setDraft("");
    setError("");
    setPending(true);
    let reply: ChatReply;
    try {
      reply = await sendChat({
        data: { messages: next.slice(-10), sessionId, page: window.location.href },
      });
    } catch {
      setPending(false);
      setError("The assistant could not reply. Please use the enquiry form.");
      return;
    }
    setPending(false);
    if (!reply.ok) {
      if (reply.code === "limit" || reply.code === "unavailable") setHidden(true);
      setError(reply.error);
      return;
    }
    setMessages((current) => [...current, { role: "model", text: reply.text }]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      {open ? (
        <section
          aria-label="Triodec chat"
          className="flex h-[32rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <header className="flex items-center justify-between bg-[#02124E] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Triodec</p>
              <p className="text-xs text-white/70">Ask about a project</p>
            </div>
            <button
              type="button"
              className="text-sm text-white/80"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              Close
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm text-slate-800">
            <p className="rounded-2xl bg-slate-100 px-3 py-2">Which do you need help with?</p>
            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-2">
                {CHOICES.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    className="rounded-full border border-slate-300 px-3 py-1 text-left hover:border-[#0466C8]"
                    onClick={() => ask(choice)}
                    disabled={pending}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            ) : null}
            {messages.map((message, index) => (
              <p
                key={index}
                className={
                  message.role === "user"
                    ? "ml-8 whitespace-pre-wrap rounded-2xl bg-[#0466C8] px-3 py-2 text-white"
                    : "mr-6 whitespace-pre-wrap rounded-2xl bg-slate-100 px-3 py-2"
                }
              >
                <MessageText text={message.text} />
              </p>
            ))}
            {pending ? <p className="text-slate-500">Writing a reply…</p> : null}
            {error ? <p className="text-red-700">{error}</p> : null}
          </div>
          <form
            className="flex gap-2 border-t border-slate-200 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              const text = draft.trim();
              if (!text || pending) return;
              void ask(text);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type a message"
              className="min-w-0 flex-1 rounded-full border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0466C8]"
              maxLength={2000}
            />
            <button
              type="submit"
              className="rounded-full bg-[#0466C8] px-3 py-2 text-sm text-white disabled:opacity-50"
              disabled={pending}
            >
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="cta-pill shadow-lg"
        style={{ padding: "0.75rem 1.1rem" }}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide chat" : "Chat with us"}
      </button>
    </div>
  );
}
