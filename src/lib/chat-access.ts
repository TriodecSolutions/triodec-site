/**
 * The chat sends visitor messages to Google Gemini, so it stays off until Triodec has confirmed
 * that the production Google Cloud project uses Paid Services. Visitors must also be able to
 * open the Privacy Policy that the chat notice links to.
 */
export function isChatAllowed(approval: string | undefined, privacyPolicyViewable: boolean) {
  return approval?.trim() === "true" && privacyPolicyViewable;
}
