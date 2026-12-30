# Legal page approval checklist

Internal document. Do not link to it from the website.

It covers the Privacy Policy (`/privacy`), Terms of Use (`/terms`), Security page (`/security`) and the data notice on the Contact form.

On 30 December 2026 the company asked for public pages using **Triodec Solutions** as the name and `solutions@triodec.com` as the contact email. The pages were rewritten in that form. A lawyer has still not reviewed them. Remaining open items are listed below.

Audit date: 30 December 2026, against the local `legal-pages` branch after `main` was merged. The public site still runs older code.

How evidence is labelled:

- **Code**: read directly in this repository.
- **Observed**: seen from outside on a public address or in a test browser. It can change.
- **Not verified**: needs a provider account, a company record or a decision.

## Approval table

| Item | What must be confirmed | Status | Evidence so far |
|---|---|---|---|
| Legal entity | Exact company name operating the website | Company directed | The pages now say **Triodec Solutions**, as requested on 30 December 2026. Confirm this is the registered name. |
| Registered office | Correct registered address | Street address removed from public pages | On 30 December 2026 the company asked for the Chinar Bungalows street address to be taken off public pages. The legal pages no longer show it. |
| Correspondence address | Address approved for privacy/legal requests | Street address removed from public pages | Privacy and Terms now give the email only. |
| Privacy contact | Monitored contact email and request-handling process | Uses the public email | The pages use `solutions@triodec.com`, the same address as the rest of the site. |
| Security contact | Monitored vulnerability-reporting channel | Uses the public email | The Security page uses `solutions@triodec.com`. Confirm who monitors security reports sent there. |
| Data collection | Exact form and automatic data collected | Code audited, needs confirmation | See [Data collection](#data-collection). |
| Data storage | Where enquiries, emails and logs are stored | Code audited, needs confirmation | **Code:** no database. Enquiries leave the site as emails. Chat messages are not saved or emailed. **Not verified:** copies kept by Resend, the mailbox and Vercel logs. |
| Providers | Hosting, email, spam, analytics and other processors | Code audited, needs confirmation | See [Providers](#providers). |
| International processing | Locations and applicable transfer arrangements | Needs confirmation | **Observed:** response headers from `triodec-site.vercel.app` showed Vercel region `iad1`, in the eastern United States. **Code:** `vercel.json` sets no region. A header does not prove where all data is processed. **Not verified:** the region in the Vercel settings, and every other provider's locations. |
| Retention | Actual retention schedule for each data category | Needs confirmation | See [Retention](#retention). |
| Cookies | Actual cookies and tracking technologies | Audited, confirm before launch | See [Cookies and tracking](#cookies-and-tracking). |
| Terms jurisdiction | Appropriate governing jurisdiction | Company directed | The Terms name Indian law and the courts at Ahmedabad, Gujarat, matching the published office. A lawyer should still confirm this. |
| Security controls | Which public claims can be substantiated | Needs confirmation | See [Claims that need support](#claims-that-need-support). |
| Incident process | Who handles privacy and security incidents | Needs confirmation | **Not verified.** No incident process was found in the repository. |
| Production domain | Final address, with or without `www` | Needs confirmation | See [Website address](#website-address). |
| Gemini billing | Whether the production project uses Paid Services | **Unverified, chat off in the code** | See [Gemini](#gemini-settle-this-first). |
| Form data notice | Final wording and lawful basis | Published in the code, legal review still useful | `src/data/legal/contact-notice.ts` has `approved: true`. |
| Policy approval | Final review and publication approval | Company directed | All three pages have `approved: true`. They have not been reviewed by a lawyer. |

## Data collection

### Contact form

**Code** (`ContactForm.tsx`, `submit-contact.ts`):

- Required: first name, last name, email address, message, at least one area of interest.
- Optional: company name, company website.
- Budget option: always sent. "Not sure yet" is selected unless the visitor picks a range, and it is sent as that text. The policy says "The budget option you select, including 'Not sure yet'."
- The hidden `website` field is a spam trap. If it is filled in, the submission is dropped and no email is sent.
- Submissions are emailed through Resend. The visitor's address is set as the reply-to address.
- The code uses submissions only to send that email and limit repeats. **Not verified:** what the team does with an enquiry after it arrives.
- The form links to `/privacy#contact-form-data`, and a separate data notice sits below the button. In production, the link appears only once the Privacy Policy is published, and the notice only once it is approved. Until then, visitors see just the short line about how the information is used.

### Website chat

The chat is **off** unless both of these are true:

1. `GEMINI_CHAT_APPROVED=true` is set in the hosting environment.
2. The Privacy Policy is published.

When it is off, the chat button is not shown and the server refuses chat messages.

**The public site still has the old chat.** **Observed** on `triodec-site.vercel.app` on 29 December 2026: the chat button was on every page checked. That continues until this code is deployed or the chat is switched off in Vercel.

**Code** (`SiteChat.tsx`, `gemini-chat.ts`), when the chat is on:

- Each request sends up to the last 10 messages to the server. It no longer sends a session ID or page address.
- Most messages go to Google's Gemini API for a reply. Some questions, such as timelines and team size, get a fixed reply without calling Gemini.
- A notice above the conversation names Gemini, says the chat is not emailed to Triodec, says what not to send, and links to `/privacy`.
- **Transcripts are no longer emailed.** The old version used a 3-minute timer in server memory, which may never run on serverless hosting. It was removed because the project has no database or queue to make delivery reliable. The team will not see chat conversations. Visitors who want a reply are sent to the enquiry form.

### Technical information

- **Code:** the visitor's IP address is used to limit repeated enquiries and chat messages. Enquiries are also limited by email address. The limit covers 10 minutes. The records are held in server memory and are not actively deleted at 10 minutes, so do not publish "deleted after 10 minutes".
- **Code:** the logging written for the form and chat records error types and status codes, not names, emails or messages. Unexpected errors are logged in full, so personal information in one cannot be ruled out.
- **Not verified:** what Vercel records in its own request logs.

## Providers

"Terms to check" covers the data agreement, retention and overseas transfers. None of the locations is confirmed.

| Provider | Receives | Why | Personal data | Evidence | Still to confirm |
|---|---|---|---|---|---|
| Vercel | Requests, IP addresses, server logs | Hosts the site | Yes | **Code:** `vercel.json`. **Observed:** response headers on both public addresses. | Plan, log retention, function region, terms to check |
| Resend | Full enquiry | Delivers the form by email | Yes | **Code:** `submit-contact.ts`. **Not verified** in production. | Production key and sender, how long emails are kept, region, terms to check |
| Google Gemini | Chat messages, when the chat is on | Writes chat replies | Yes, if a visitor types any | **Code:** `gemini-chat.ts`. **Not verified** in production. | Paid or unpaid. See below. |
| Unsplash | IP address, browser information | Supplies some images | Yes, IP address | **Code:** image addresses in the blog data. **Observed:** requests from `/blog`. | Whether to host these images on the site instead, terms to check |
| Mailbox provider | Enquiries, direct email | Receives business email | Yes | **Observed:** mail records for `triodec.com` and `triodecsolutions.com` point to Microsoft 365. This does not prove which mailbox receives enquiries. | Production recipient, provider, who has access, region, retention |
| Google Analytics | Usage data, if switched on | Site statistics | Possibly | **Code:** loads only when `VITE_GA_MEASUREMENT_ID` is set. **Observed:** not loaded on `triodec-site.vercel.app`. | Whether it will be used |
| Tawk.to | Chat and visitor data, if switched on | Live chat | Yes | **Code:** loads only when its IDs are set and it is not disabled. **Observed:** not loaded on `triodec-site.vercel.app`. | Whether it will be used |

**Not verified:** the production recipient of enquiries. The local settings deliver to `triodecsolutions.com` and send from a Resend test address (`resend.dev`). Check `CONTACT_TO_EMAIL` and the sender in Vercel.

No separate spam-prevention service was found. The hidden field and repeat limits run on the site's own server.

### Gemini: settle this first

**Status on 29 December 2026: unverified.** The Google Cloud project behind the production key could not be checked from this repository. A key, setting or error message is not proof of billing. The code mentions a "free daily allowance", which is a hint only.

From Google's [Gemini API terms](https://ai.google.dev/gemini-api/terms), effective 23 March 2026 and checked on the audit date:

- Paid Services need a Cloud project with an active billing account.
- With unpaid use, Google may use the content to improve its products and human reviewers may read it. Personal, sensitive or confidential information must not be submitted.
- Only Paid Services may be used for apps offered to people in the EEA, Switzerland or the UK.
- The API may not be used in sites directed at, or likely to be used by, under-18s. The legal reviewer needs to assess this.
- Paid Services still log prompts for a limited time for safety and legal reasons, and may process data in any country where Google or its agents have facilities. Do not say that Google keeps nothing.

Record the check here:

| Google Cloud project | Active billing account | Paid Services confirmed | Checked by | Date |
|---|---|---|---|---|
| | | | | |

If the project is paid, update the policy with the confirmed terms before switching the chat on. If it is unpaid, leave the chat off and remove the chat and Google wording from the policy.

## Retention

No retention period appears in the code, and none was added to the policy. Set a period for each:

- Enquiry emails in the mailbox
- Any chat transcripts already emailed by the older version
- Emails and logs held by Resend
- Chat content held by Google
- Vercel request and function logs
- Records of enquiries that become projects

## Cookies and tracking

Cookies are sent back to the website with later requests. Session storage stays in the browser tab. The policy explains the difference.

**Code after the 30 December 2026 merge of `main`:** cookie consent and session tracking are still a plan in `docs/cookie-consent-session-tracking.md`. No banner, consent cookie or analytics database has been added. Google Analytics and Tawk still load only when their IDs are set.

**Observed** on 30 December 2026: local, `triodec-site.vercel.app` and `www.triodec.com` sent no `Set-Cookie` header on the home page.

**Observed** on 29 December 2026 in a clean test browser, on 6 pages of each address:

| Address | Cookies | Session storage | Tracking and outside requests |
|---|---|---|---|
| `triodec-site.vercel.app` (this project) | None | Scroll position (`tsr-scroll-restoration-v1_3`) | No analytics. Unsplash images on `/blog`. |
| `www.triodec.com` (older site) | None | Not used as evidence for this project | Vercel analytics script, Google Fonts |

These results do not prove that the final site has no tracking. Repeat the check on the final domain before approval.

## Website address

The code uses `https://triodec.com` for canonical links and the sitemap.

**Observed** on 29 December 2026:

- `triodec.com` redirects to `www.triodec.com`, which serves an **older build**. It returns the same page with status 200 for every address, including `/privacy` and `/sitemap.xml`. Its code calls `triodec.pythonanywhere.com`.
- This project was on `triodec-site.vercel.app`, where `/privacy`, `/terms` and `/security` returned 404.

Confirm the final domain, including whether it uses `www`. Then set `site.url` and the `domain` detail to match. A page cannot be published while they differ. If the older site stays online, it needs its own privacy check.

## Claims that need support

These statements were moved into internal review notes. Add them back only if Triodec can support them:

- Privacy, section 3: form information is not used for unrelated marketing.
- Privacy, section 5: information is deleted when no longer required.
- Privacy, section 7: processing abroad follows applicable legal requirements.
- Privacy, section 8: requests are handled under applicable law.
- Privacy, section 9: steps are taken to protect information.
- Security, section 2: specific controls, such as monitoring, backups and incident response, and regular review of them.
- Security, section 5: good-faith vulnerability reports are reviewed.
- Security, section 6: incidents are assessed, contained and notified where required.

These statements are still in the draft text. Confirm each one or remove it:

- Privacy, section 5: information is kept only as long as reasonably needed.
- Privacy, section 8, and the form notice: people can ask for a copy, correction or deletion.
- Security, sections 1 and 2: Triodec aims to apply suitable safeguards and protect information.
- Terms, section 5: site content belongs to Triodec or is used with permission. Check client logos, testimonials and stock images.

Do not add claims about certifications, audits, penetration tests, encryption, monitoring, multi-factor authentication, bug bounties or response times unless Triodec can prove them.

## Questions for the legal reviewer

Published guides checked on 29 December 2026 say the Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025, and that most business obligations start on 13 May 2027. These include notice, security safeguards, breach reporting, retention and individual rights. The same guides say Information Technology Act section 43A and its 2011 privacy rules apply until then. These are secondary sources. Check the Gazette and [MeitY](https://www.meity.gov.in/) again at approval.

- Which obligations apply on the publication date, and which follow later?
- Does the draft form notice meet Rule 3, which starts on 13 May 2027? Does the chat need a similar one?
- Is consent needed, or does another legal basis apply? No consent checkbox has been added, and the Terms are not used as consent.
- How should the notice explain withdrawing consent and complaining to the Data Protection Board?
- Does the site meet the age and use restrictions in the Gemini terms?
- Who should be named for privacy requests and grievances, and what response time applies?
- What agreements are needed with Vercel, Resend, Google and the mailbox provider?
- Are the overseas processing locations acceptable?
- What is the process for a personal-data breach?
- Which courts should the Terms name?
- Are the liability wording and "by using this website, you agree" enforceable?
- Do the [CERT-In directions of April 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) apply to Triodec? They cover incident reporting within 6 hours and keeping system logs for 180 days.

## How to change a published page

1. Keep the company details in `src/data/legal/shared.ts` aligned with `src/data/site.ts`.
2. Edit `privacy.ts`, `terms.ts`, `security.ts` or `contact-notice.ts`. Do not put internal review notes on a published page.
3. Update `lastUpdated`.
4. Run the tests and the build. The build regenerates the sitemap.

If a page is later marked `approved: false`, it exists in local development only. In production it returns "Page not found", and it is left out of the footer and sitemap.

## Sign-off

| Page | Company approval (name, date) | Legal review (name, date) |
|---|---|---|
| Privacy Policy | | |
| Terms of Use | | |
| Security | | |
| Contact form data notice | | |
