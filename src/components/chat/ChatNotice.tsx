import { Link } from "@tanstack/react-router";

/** Shown above the conversation, before the visitor can send anything. */
export function ChatNotice() {
  return (
    <p className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
      Your messages are processed by Google's Gemini service to prepare replies. This chat is not
      emailed to Triodec, so please use the enquiry form to reach our team. Do not send passwords,
      login details, sensitive personal information or confidential business information. Read our{" "}
      <Link to="/privacy" target="_blank" className="text-[#0466C8] underline">
        Privacy Policy
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      .
    </p>
  );
}
