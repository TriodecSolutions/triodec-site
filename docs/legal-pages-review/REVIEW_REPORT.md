# Review report

Branch `legal-pages` at `db2ac78`, reviewed 30 December 2026. Replacement text is in [CONTENT_RECOMMENDATIONS.md](./CONTENT_RECOMMENDATIONS.md).

Each finding is labelled:

- **Confirmed**: seen in the code, the rendered page or a public source.
- **Needs company confirmation**: depends on a fact only Triodec has.
- **Potential legal concern**: needs a qualified lawyer.

IDs: G = all pages, P = Privacy, T = Terms, S = Security, U = interface.

## How the pages work

Content is stored as data in `src/data/legal/`. Three small route files load it, and `src/components/sections/LegalPage.tsx` renders it. A page is public only when `approved` is `true` and no company detail used in it is blank. The footer, sitemap and `llms.txt` list only public pages. All three pages are currently public under this check.

---

## All pages

### G-01: The company name may be incomplete

- **Page:** All, and the Contact form notice
- **File:** `src/data/legal/shared.ts:20`
- **Existing:** `legalName: "Triodec Solutions"`
- **Problem:** Public registry listings ([example](https://www.zaubacorp.com/TRIODEC-SOLUTIONS-LLP-ABC-1229)) show an active Ahmedabad entity called **Triodec Solutions LLP**, incorporated in 2022. That matches the city and founding year on this site. If this is the same entity, the pages leave out "LLP".
- **Why it matters:** These pages say who operates the site, who handles personal data and who the Terms are with. Section 15 of the LLP Act, 2008 makes "LLP" or "limited liability partnership" the last words of an LLP's name.
- **Correction:** Confirm the exact name from the company's registration record, then update `shared.ts` and line 91 of `tests/legal-pages.test.ts`.
- **Label:** Needs company confirmation
- **Priority:** P0

### G-02: Pages are marked approved without a recorded sign-off

- **Page:** All, and the Contact form notice
- **File:** `privacy.ts:12`, `terms.ts:12`, `security.ts:12`, `contact-notice.ts:9`, `docs/legal-page-approval-checklist.md`
- **Existing:** `approved: true` on all four.
- **Problem:** The checklist says the pages "have not been reviewed by a lawyer". Its sign-off table is empty and many items read "Needs confirmation". The code comment says to set `approved` only after Triodec has approved the complete content.
- **Why it matters:** Merging publishes the pages. The safety check exists for this case and is being bypassed.
- **Correction:** Record a named company approval and date for each page, and a legal review for Privacy and Terms. Until then, set `approved: false`. That also hides the footer links, so agree it with the team. The tests that expect `true` would need changing.
- **Label:** Confirmed
- **Priority:** P0

### G-03: Registered office and registration details are missing

- **Page:** Privacy, Terms
- **File:** `src/data/legal/shared.ts:23`, contact sections in `privacy.ts` and `terms.ts`
- **Existing:** `address: ""`. The pages give an email address only.
- **Problem:** No postal address, registration number or liability status is shown. The registered office in public listings also differs from the street address this PR removes from the site.
- **Why it matters:** Section 21 of the LLP Act requires an LLP's "invoices, official correspondence and publications" to show its name, registered office, registration number and a statement that it is registered with limited liability. The penalty is ₹10,000. Whether a website is a "publication" is a legal question. If the entity is a company instead, Rule 26 of the Companies (Incorporation) Rules, 2014 sets similar duties for its home page.
- **Correction:** Ask the lawyer whether section 21 covers the website. The company asked for the street address to be removed, so explain this reason before adding a registered office.
- **Label:** Potential legal concern
- **Priority:** P1

### G-04: One general inbox handles privacy and security reports

- **Page:** All
- **File:** `src/data/legal/shared.ts:21-22`
- **Existing:** Both contacts use `solutions@triodec.com`, the sales and general address.
- **Problem:** Nothing shows who reads these messages or how they are separated from sales enquiries.
- **Why it matters:** Deletion requests and vulnerability reports are time-sensitive. A shared address is acceptable if someone is responsible for it.
- **Correction:** Name an internal owner for each type of request. Separate addresses are optional.
- **Label:** Needs company confirmation
- **Priority:** P1

### G-05: An internal document is in a public repository

- **Page:** Repository
- **File:** `docs/legal-page-approval-checklist.md`
- **Existing:** The file starts with "Internal document. Do not link to it from the website."
- **Problem:** GitHub reports the repository as public, and the file is on the pushed branch. It contains the street address the company wanted removed, unverified compliance items and notes about the older live site.
- **Why it matters:** Anyone can read it now. This review folder would be public too if committed.
- **Correction:** Move internal legal notes somewhere private, or make the repository private. Deleting the file does not remove it from Git history, so ask the repository owner how to handle that.
- **Label:** Confirmed
- **Priority:** P1

### G-06: The published address does not serve this site yet

- **Page:** All
- **File:** `src/data/site.ts` (`url`), `src/data/legal/shared.ts:24`
- **Existing:** Canonical links and the Terms use `https://triodec.com`.
- **Problem:** On 30 December 2026, `https://triodec.com/privacy` redirected to `https://www.triodec.com/privacy`, which served the older site, not this policy.
- **Why it matters:** The canonical link points to an address that redirects. Visitors to the main domain cannot read these pages until it is switched over.
- **Correction:** Decide between `triodec.com` and `www.triodec.com`, and make `site.url` match. Recheck all three pages after the switch.
- **Label:** Confirmed
- **Priority:** P2

### G-07: The PR does not describe its full scope

- **Page:** Pull request
- **File:** [PR #13](https://github.com/TriodecSolutions/triodec-site/pull/13)
- **Existing:** Titled "add legal pages", with no description.
- **Problem:** It also turns the website chat off by default, stops emailing chat transcripts, removes the street address from structured data and `llms.txt`, and changes the Contact form.
- **Why it matters:** Reviewers could approve business changes without noticing them.
- **Correction:** List these changes in the PR description. No code change is needed.
- **Label:** Confirmed
- **Priority:** P2

---

## Privacy Policy

The policy suits a marketing website. It lists the real form fields, explains cookies in plain English and names providers.

### P-01: Retention is not specific

- **Page:** Privacy, section 5
- **File:** `src/data/legal/privacy.ts:110-113`
- **Existing:** "We keep personal information only for as long as it is reasonably needed…"
- **Problem:** No period is given for any type of information. The internal checklist confirms that none has been decided.
- **Why it matters:** Visitors cannot tell whether an enquiry is kept for months or indefinitely. GDPR and UK GDPR, where they apply, require a period or the criteria used to set it.
- **Correction:** Decide a period for enquiries that do not become projects, and one for client records. Publish only periods the team will follow.
- **Label:** Needs company confirmation
- **Priority:** P1

### P-02: Visitor rights are incomplete and inconsistent

- **Page:** Privacy, section 8
- **File:** `src/data/legal/privacy.ts:146-154`, `src/data/legal/contact-notice.ts:29-33`
- **Existing:** "You may contact us to ask about the personal information you have provided…"
- **Problem:** The form notice offers "a copy of your information" and a way to complain. The policy mentions neither. It also gives no response time.
- **Why it matters:** The two texts should promise the same things. UK law has required organisations it covers to offer a complaints route since 19 June 2026. Indian rules on requests and grievances start in May 2027.
- **Correction:** Use one list of rights in both places and add a complaints route. Add a response time only if the company can meet it.
- **Label:** Confirmed inconsistency. The response time needs company confirmation.
- **Priority:** P1

### P-03: The email provider is not listed

- **Page:** Privacy, section 4
- **File:** `src/data/legal/privacy.ts:93-99`
- **Existing:** Lists Vercel, Resend, Google and Unsplash.
- **Problem:** Enquiries end up in a business mailbox, but its provider is not named. The internal checklist says mail records point to Microsoft 365 and that this is unconfirmed.
- **Why it matters:** The mailbox probably holds enquiry data for longer than any other service.
- **Correction:** Confirm the provider and add it to the list.
- **Label:** Needs company confirmation
- **Priority:** P1

### P-04: The overseas processing statement is not supported

- **Page:** Privacy, section 7
- **File:** `src/data/legal/privacy.ts:138`
- **Existing:** "Where that happens, we handle the processing in accordance with applicable legal requirements."
- **Problem:** This promises compliance without saying where data goes. The PR's own checklist lists it as a claim that needs support. Response headers from the staging site included `iad1`, a Vercel region in the United States.
- **Why it matters:** It reassures visitors about something the company has not verified.
- **Correction:** Name the countries once confirmed, and remove the general compliance promise.
- **Label:** Needs company confirmation
- **Priority:** P1

### P-05: No legal basis is given

- **Page:** Privacy, section 3
- **File:** `src/data/legal/privacy.ts:68-82`
- **Existing:** Lists purposes only.
- **Problem:** The policy does not say why the law permits each use.
- **Why it matters:** This is mandatory only if GDPR or UK GDPR applies. That depends on whether Triodec deliberately offers services to people in the EU or UK. Being reachable from there is not enough.
- **Correction:** Confirm target markets. If the EU or UK is included, add a short legal basis section.
- **Label:** Potential legal concern
- **Priority:** P1

### P-06: The cookie statement can become false without a code change

- **Page:** Privacy, section 6
- **File:** `src/data/legal/privacy.ts:124`, `src/routes/__root.tsx`, `src/components/chat/TawkWidget.tsx`
- **Existing:** "This website does not currently set cookies for analytics, advertising or tracking."
- **Problem:** The statement was true when tested. However, setting `VITE_GA_MEASUREMENT_ID` or the Tawk IDs in Vercel loads those tools straight away, with no consent step.
- **Why it matters:** One hosting setting would make the policy untrue.
- **Correction:** Before release, confirm these variables are blank in Vercel. Do not set them until the consent work in `docs/cookie-consent-session-tracking.md` is live and the policy is updated.
- **Label:** Confirmed risk. The Vercel values need company confirmation.
- **Priority:** P1

### P-07: The policy describes a chat that is off

- **Page:** Privacy, sections 2 and 4
- **File:** `src/data/legal/privacy.ts:47-52`, `:98`
- **Existing:** "If a chat is available on this website…"
- **Problem:** The chat is off by default in this PR. Visitors read about a feature they cannot see.
- **Why it matters:** It adds uncertainty and names Google as a recipient when it may receive nothing.
- **Correction:** If the chat will stay off at launch, remove both passages and restore them when it is enabled. If it will be on, remove "If a chat is available". A test checks that chat stays off without a published policy, and that behaviour should remain.
- **Label:** Needs company confirmation
- **Priority:** P2

### P-08: Using the site is treated as accepting the policy

- **Page:** Privacy, sections 1 and 12
- **File:** `src/data/legal/privacy.ts:24`, `:198`
- **Existing:** "By using this website, you acknowledge this Policy." and "Continued use of the website after an update means you use the website subject to the updated Policy."
- **Problem:** A privacy policy informs people. It should not read like a contract.
- **Why it matters:** It can suggest consent that was never given. The Terms correctly say they do not ask for consent, so the two pages pull in different directions.
- **Correction:** Delete both sentences.
- **Label:** Confirmed
- **Priority:** P2

### P-09: No effective date

- **Page:** Privacy and Terms
- **File:** `src/components/sections/LegalPage.tsx:145`, `lastUpdated` in each file
- **Existing:** "Last updated: 30 December 2026"
- **Problem:** Visitors cannot see when the document took effect. The date must also match the day it is really published.
- **Why it matters:** California's online privacy law asks for an effective date where it applies. It is good practice elsewhere.
- **Correction:** Show "Effective and last updated: [DATE]" for the first version. Set the date on release day.
- **Label:** Confirmed
- **Priority:** P2

### P-10: The marketing promise has an open exception

- **Page:** Privacy, section 3
- **File:** `src/data/legal/privacy.ts:82`
- **Existing:** "…unless you have asked for that communication or applicable law otherwise permits it."
- **Problem:** The last phrase weakens the promise so much that it is hard to rely on.
- **Why it matters:** It can look evasive on a page meant to build trust.
- **Correction:** Remove the exception if the company does not send marketing to people who enquire.
- **Label:** Needs company confirmation
- **Priority:** P2

### P-11: The form notice is easy to miss and incomplete

- **Page:** Contact form
- **File:** `src/components/sections/ContactForm.tsx:452`, `src/data/legal/contact-notice.ts`
- **Existing:** A collapsed notice below the "Send enquiry" button.
- **Problem:** Visitors can submit before reaching it. It does not say who receives the data, or how to complain to the Data Protection Board of India.
- **Why it matters:** From May 2027, where consent is relied on, Indian law requires a notice with or before the request, including how to complain to the Board. The short line and policy link beside the button already help today.
- **Correction:** Move the notice above the button and add one line on recipients. Add the Board wording after legal review, before May 2027.
- **Label:** Confirmed placement. The wording is a potential legal concern.
- **Priority:** P2

### P-12: Small wording issues

- **Page:** Privacy, sections 1, 11 and 12
- **File:** `src/data/legal/privacy.ts:24`, `:184`, `:195`
- **Existing:** "We update this page from time to time" and later "We may update this Privacy Policy…". Also "not directed towards children".
- **Problem:** The update message appears twice, and "children" has no age.
- **Why it matters:** Indian data protection law treats anyone under 18 as a child, while other countries use different ages.
- **Correction:** Keep the update text in section 12 only. Say "anyone under 18".
- **Label:** Confirmed
- **Priority:** P3

---

## Terms of Use

The scope is right for a marketing website. There are no invented refund, account or subscription clauses, and rights that cannot be excluded are preserved. "Terms of Use" is a suitable title and is used consistently.

### T-01: Court wording and acceptance need a lawyer's view

- **Page:** Terms, sections 1 and 12
- **File:** `src/data/legal/terms.ts:24`, `:180`
- **Existing:** "By using this website, you agree to these Terms." and "…subject to the jurisdiction of the courts at Ahmedabad, Gujarat, subject to applicable law."
- **Problem:** It is unclear whether Ahmedabad is the only place for disputes. Agreement through use alone may also be hard to enforce.
- **Why it matters:** Unclear court wording can itself cause a dispute. Consumers abroad may keep local rights.
- **Correction:** Ask the lawyer whether the courts should be exclusive, and whether acceptance through use is enough here. Do not add a consent pop-up unless advised.
- **Label:** Potential legal concern
- **Priority:** P2

### T-02: The scraping rule is circular and conflicts with `llms.txt`

- **Page:** Terms, section 4
- **File:** `src/data/legal/terms.ts:71`, `public/llms.txt:7`
- **Existing:** "Copy, scrape or collect website content through automated means in a way that violates applicable law or these Terms."
- **Problem:** The rule bans what breaks the rules, so it does not explain what is allowed. Meanwhile `llms.txt` lists "Facts an answer engine can cite".
- **Why it matters:** The site both invites and appears to restrict automated reading.
- **Correction:** State the restriction plainly and allow normal search indexing and use described in `llms.txt`.
- **Label:** Confirmed
- **Priority:** P2

### T-03: The content ownership claim needs checking

- **Page:** Terms, section 5
- **File:** `src/data/legal/terms.ts:82`
- **Existing:** Content belongs "to Triodec or [is] used with permission".
- **Problem:** The site uses Unsplash photographs and quotes client reviews from Clutch. Nothing in the repository records permission for the reviews.
- **Why it matters:** The statement should be true for everything on the site.
- **Correction:** Confirm rights for reviews, client names and images. Use "used under licence or with permission".
- **Label:** Needs company confirmation
- **Priority:** P2

### T-04: The liability text is unclear and partly repeated

- **Page:** Terms, sections 8 and 10
- **File:** `src/data/legal/terms.ts:129`, `:154-157`
- **Existing:** "…will not be responsible for losses arising solely from your use of, or inability to use, the public website…"
- **Problem:** "Solely" makes the limit hard to interpret. The statement about liability that cannot be excluded appears in both sections.
- **Why it matters:** Unclear limits are harder to rely on and harder to read.
- **Correction:** Use one plain liability section and keep the protective sentence once.
- **Label:** Potential legal concern
- **Priority:** P2

### T-05: Repeated and internal-sounding wording

- **Page:** Terms, sections 2, 6 and 9
- **File:** `src/data/legal/terms.ts:35`, `:100`, `:134-146`
- **Existing:** "The information is provided for general information." and "they do not ask for your consent to the processing of personal information."
- **Problem:** The first repeats itself. The second reads like a note to a reviewer. Section 9 repeats points from section 3.
- **Why it matters:** Shorter text is easier to trust.
- **Correction:** Tighten as suggested in the content recommendations.
- **Label:** Confirmed
- **Priority:** P3

---

## Security

This page is careful. It makes **no** certification, audit or encryption claims, and it exposes no sensitive internal detail. Its reporting instructions are useful.

### S-01: The incident and reporting commitments are unconfirmed

- **Page:** Security, sections 5 and 6
- **File:** `src/data/legal/security.ts:94`, `:101`
- **Existing:** "We will review reports sent in good faith…" and "…we assess the situation and take appropriate steps to investigate, contain and address it."
- **Problem:** The internal checklist says no incident process was found and lists both as claims needing support.
- **Why it matters:** These are public promises. Indian organisations may also have to report certain incidents to CERT-In within 6 hours, which needs an internal owner.
- **Correction:** Confirm who handles reports and incidents. A short internal procedure is enough. If nobody is responsible yet, soften the text.
- **Label:** Needs company confirmation
- **Priority:** P1

### S-02: Defensive statements weaken the page

- **Page:** Security, sections 1 and 3
- **File:** `src/data/legal/security.ts:26`, `:52`
- **Existing:** "We do not claim that every project uses the same security controls…" and "We do not imply that every project is certified…"
- **Problem:** The same denial appears twice and answers a question visitors have not asked.
- **Why it matters:** The honesty is right, but the wording can create doubt.
- **Correction:** Replace both with one positive, accurate statement.
- **Label:** Confirmed
- **Priority:** P2

### S-03: The testing rules give a mixed message

- **Page:** Security, section 5
- **File:** `src/data/legal/security.ts:89`
- **Existing:** "Testing described on this page is not permission to access or test any system without authorisation."
- **Problem:** The page explains how to investigate responsibly, then says testing is not permitted.
- **Why it matters:** A well-meaning researcher cannot tell what is allowed. Unauthorised access can be an offence under the IT Act.
- **Correction:** Say clearly that the page invites reports and does not authorise testing.
- **Label:** Confirmed. Legal approval is advised.
- **Priority:** P2

### S-04: The page is very general

- **Page:** Security, section 2
- **File:** `src/data/legal/security.ts:34-37`
- **Existing:** "The controls used for a particular system depend on that system."
- **Problem:** A visitor learns little about what Triodec does.
- **Why it matters:** One or two true facts build more trust than general aims.
- **Correction:** Optional. HTTPS can be mentioned, because it was observed on the staging site and is configured in `vercel.json`. Add nothing else without evidence.
- **Label:** Confirmed
- **Priority:** P3

---

## Interface

Full detail is in [UI_REVIEW.md](./UI_REVIEW.md).

| ID | Page | File | Existing | Problem and why it matters | Correction | Priority |
|---|---|---|---|---|---|---|
| U-01 | Footer | `src/components/layout/Footer.tsx:143` | 12px text at 55% opacity | Measured contrast is 4.45:1. WCAG AA needs 4.5:1. | Use `text-ink-deep/70` on this row | P2 |
| U-02 | All | `src/lib/legal-head.ts` | No Twitter tags | Shared links on X show the homepage title and description | Add `twitter:title` and `twitter:description` | P3 |
| U-03 | All | `src/components/sections/LegalPage.tsx:160` | Main headings have no `id` | Sections cannot be linked, and Privacy is long on phones | Add IDs. A short contents list is optional. | P3 |
| U-04 | All | `src/components/sections/LegalPage.tsx:156` | Text is 768px wide | Lines run to about 90 characters, slightly long for legal text | Use `max-w-2xl` for the body | P3 |
| U-05 | All | `src/components/sections/LegalPage.tsx:144-149` | Date is plain text | Software cannot read the date reliably | Wrap it in `<time dateTime="…">` | P3 |

## Consistency across the three pages

| Check | Result |
|---|---|
| Company name | Consistent, but possibly incomplete (G-01) |
| Email address | Consistent |
| Dates | Consistent. Confirm on release day (P-09). |
| Links between pages | Work. Privacy and Security link to each other, and Terms links to Privacy. |
| Terminology | Mostly consistent. Rights differ between the policy and the form notice (P-02). |
| Spelling | Consistent British/Indian English. No spelling errors found. |
| Overpromising | Limited to P-04 and S-01 |
| Contradictions | T-02 and S-03 |

## Checks run

| Check | Result |
|---|---|
| `bun test` | 49 passed |
| Build with `VERCEL=1` | Succeeded |
| ESLint on the PR's main files | 10 formatting errors in `Footer.tsx`, on lines this PR did not change |
| TypeScript | Errors in `gemini-chat.ts` and `__root.tsx` already exist on `main` |
| Cookies on the legal pages | None |
| Session storage | Scroll position only, as the policy says |
| Requests to other sites from the legal and contact pages | None |
