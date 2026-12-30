# Content recommendations

Replacement text for the findings in [REVIEW_REPORT.md](./REVIEW_REPORT.md).

- Text in `[SQUARE BRACKETS]` is a placeholder for a fact the company must supply. Never publish one.
- `{legalName}` and `{privacyEmail}` are existing variables filled in from `src/data/legal/shared.ts`. Keep them as written.
- "Legal approval: Yes" means a lawyer should approve the final wording.

## All pages

### G-01: Company name

- **Current text:** `legalName: "Triodec Solutions"`
- **Issue:** Public registry listings show "Triodec Solutions LLP".
- **Suggested replacement:** `legalName: "[EXACT REGISTERED NAME]"`
- **Reason:** The operator must be identified correctly. One change updates every page.
- **Legal approval:** Yes

### G-03: Contact section in Privacy and Terms

- **Current text:** "**{legalName}** Email: {privacyEmail}"
- **Issue:** No registered office or registration details.
- **Suggested replacement:**

  > **{legalName}**
  > Registered with limited liability. Registration number: [REGISTRATION NUMBER]
  > Registered office: [REGISTERED OFFICE ADDRESS]
  > Email: {privacyEmail}

- **Reason:** These are the details section 21 of the LLP Act lists. Use this version only if the entity is an LLP.
- **Legal approval:** Yes, including whether the details must appear on the website

## Privacy Policy

### P-01: Section 5, How long we keep information

- **Current text:** "We keep personal information only for as long as it is reasonably needed for the purposes described in this Policy…"
- **Issue:** No periods are given.
- **Suggested replacement:**

  > We keep information only as long as we need it:
  >
  > - **Enquiries that do not become a project:** [PERIOD] after our last contact with you.
  > - **Enquiries that become a project:** for the length of the project and [PERIOD] afterwards.
  > - **Records we must keep by law:** for the period the law requires.
  >
  > Our service providers may keep technical logs and email records for their own set periods.

- **Reason:** Visitors get a clear answer.
- **Legal approval:** Yes

### P-02: Section 8, Your requests and choices

- **Current text:** "You may contact us to ask about the personal information you have provided to us, request that inaccurate information be corrected, or ask for information to be deleted where appropriate."
- **Issue:** It does not mention a copy or complaints, which the form notice does.
- **Suggested replacement:**

  > You can ask us to:
  >
  > - Give you a copy of the personal information we hold about you.
  > - Correct or update it.
  > - Delete it.
  > - Stop using it for a particular purpose.
  >
  > Where we rely on your consent, you can withdraw it at any time. This does not affect anything we did before you withdrew it.
  >
  > Write to {privacyEmail}. We may ask for information to confirm your identity. We will reply within [RESPONSE TIME]. If we cannot do what you ask, for example because the law requires us to keep a record, we will explain why.
  >
  > **Complaints:** If you are unhappy with how we have handled your information, write to {privacyEmail} with the subject "Privacy complaint". You may also have the right to complain to the data protection authority where you live.

- **Reason:** It is complete, matches the form notice and gives a clear complaints route.
- **Legal approval:** Yes

### P-03: Section 4, provider list

- **Current text:** The list ends with Unsplash.
- **Issue:** The mailbox provider is missing.
- **Suggested addition:**

  > **[EMAIL PROVIDER]**, which hosts the mailbox where we receive enquiries and email.

- **Reason:** The mailbox holds the enquiries.
- **Legal approval:** No, once the provider is confirmed

### P-04: Section 7, Processing and transfers

- **Current text:** "Where that happens, we handle the processing in accordance with applicable legal requirements."
- **Issue:** An unsupported promise with no locations.
- **Suggested replacement:**

  > Some of our service providers process information outside India, including in [CONFIRMED COUNTRIES]. Data protection laws in those countries may differ from the laws where you live. Contact us at {privacyEmail} if you would like more information about these transfers.

- **Reason:** It gives facts instead of a general assurance.
- **Legal approval:** Yes. GDPR and UK GDPR need more detail on safeguards if they apply.

### P-05: New section, legal basis (only if GDPR or UK GDPR applies)

- **Current text:** None
- **Issue:** No legal basis is given.
- **Suggested text:**

  > **Our legal basis, if you are in the EU or UK**
  >
  > - **Replying to your enquiry:** our legitimate interest in responding to people who contact us, or steps you ask us to take before a contract.
  > - **Keeping the website secure and preventing misuse:** our legitimate interest in protecting the website and our visitors.
  > - **Keeping records required by law:** our legal obligations.
  >
  > You can object to processing based on our legitimate interests by writing to {privacyEmail}.

- **Reason:** It is required where those laws apply. Leave it out if they do not.
- **Legal approval:** Yes

### P-07: Chat text in sections 2 and 4

- **Current text:** "If a chat is available on this website, our server receives your messages and may send them to Google's Gemini service…"
- **Issue:** The chat is off by default.
- **Suggested replacement, chat off:** Remove the chat heading, its two paragraphs and the Google list item.
- **Suggested replacement, chat on:**

  > When you use the website chat, our server receives your messages and may send them to Google's Gemini service to prepare a reply. A request can include up to the last 10 messages. We do not save the conversation or email it to our team. Google may keep messages for a limited time under its own terms.

- **Reason:** The policy should describe the site as it is.
- **Legal approval:** Yes, if the chat is turned on

### P-08: Acceptance wording

- **Current text:** "By using this website, you acknowledge this Policy." (section 1) and "Continued use of the website after an update means you use the website subject to the updated Policy." (section 12)
- **Issue:** It reads like a contract.
- **Suggested replacement:** Delete both. End section 12 with:

  > We will publish the latest version on this page and change the date at the top. If a change significantly affects how we use your information, we will make that clear on this page.

- **Reason:** A policy informs people and should not imply consent.
- **Legal approval:** No

### P-09: Date label

- **Current text:** "Last updated: 30 December 2026"
- **Issue:** No effective date.
- **Suggested replacement:** "Effective and last updated: [RELEASE DATE]"
- **Reason:** One line covers both dates for a first version. Split them if they later differ.
- **Legal approval:** No

### P-10: Section 3, marketing

- **Current text:** "We do not use information submitted through the Contact form for unrelated marketing unless you have asked for that communication or applicable law otherwise permits it."
- **Issue:** The exception is too open.
- **Suggested replacement:**

  > We do not use information from the Contact form to send you unrelated marketing unless you ask us to.

- **Reason:** A clear promise. Use it only if the company confirms it is true.
- **Legal approval:** No

### P-11: Contact form notice

- **Current text:** The notice does not say who receives the information.
- **Issue:** The recipients and the complaint route to the Data Protection Board are missing.
- **Suggested addition now:**

  > **Who receives it:** our team, and the providers that host this website and deliver our email. They are listed in our [Privacy Policy](/privacy).

- **Suggested addition before May 2027:**

  > You may also complain to the Data Protection Board of India. [COMPLAINT METHOD, ONCE CONFIRMED]

- **Reason:** It makes the notice useful on its own.
- **Legal approval:** No for the first addition, Yes for the second

### P-12: Children and updates

- **Current text:** "…is not directed towards children. Please do not submit a child's personal information through this website."
- **Issue:** No age is given.
- **Suggested replacement:**

  > This website is for business and professional enquiries. It is not intended for anyone under 18. Please do not send us a child's personal information.

  Also delete "We update this page from time to time, so please review it regularly." from section 1.

- **Reason:** Clear age, no repetition.
- **Legal approval:** No

## Terms of Use

### T-01: Section 12, Governing law

- **Current text:** "Any disputes relating to these Terms will be subject to the jurisdiction of the courts at Ahmedabad, Gujarat, subject to applicable law."
- **Issue:** It is unclear whether other courts are excluded.
- **Suggested replacement:**

  > The courts at **{jurisdiction}**, India, will have [EXCLUSIVE / NON-EXCLUSIVE] jurisdiction over disputes about these Terms. This does not remove any right you have under the mandatory consumer laws of the place where you live.

- **Reason:** It removes the ambiguity and is fair to visitors abroad.
- **Legal approval:** Yes

### T-02: Section 4, automated collection

- **Current text:** "Copy, scrape or collect website content through automated means in a way that violates applicable law or these Terms."
- **Issue:** Circular, and conflicts with `llms.txt`.
- **Suggested replacement:**

  > Use automated tools to copy large parts of the website, or in a way that affects how it works. Normal search engine indexing, and use described in our llms.txt file, are allowed.

- **Reason:** It says what is and is not allowed.
- **Legal approval:** No, but include it in the legal review

### T-03: Section 5, ownership

- **Current text:** "…belong to Triodec or are used with permission."
- **Issue:** Stock images are used under licence, and permission for reviews is not recorded.
- **Suggested replacement:**

  > Unless we say otherwise, the text, design, graphics, branding and logos on this website belong to Triodec or are used under licence or with permission.

- **Reason:** Accurate for stock images as well.
- **Legal approval:** No, once rights are confirmed

### T-04: Section 10, Limitation of liability

- **Current text:** "…Triodec will not be responsible for losses arising solely from your use of, or inability to use, the public website or your reliance on general website information."
- **Issue:** "Solely" is unclear, and the protective sentence also appears in section 8.
- **Suggested replacement:**

  > This website provides general information. As far as the law allows, Triodec is not liable for loss caused by using this website, being unable to use it, or relying on its general information.
  >
  > Nothing in these Terms limits or excludes liability that the law does not allow us to limit or exclude.
  >
  > Services provided under a separate agreement are covered by that agreement.

  Then remove the second sentence of the "as available" paragraph in section 8.

- **Reason:** Shorter and easier to understand.
- **Legal approval:** Yes

### T-05: Repeated wording

| Section | Current text | Suggested replacement | Legal approval |
|---|---|---|---|
| 2 | "The information is provided for general information. It is not a project proposal…" | "This information is general. It is not a project proposal, quotation, technical assessment, warranty or commitment to deliver a particular service." | No |
| 6 | "These Terms do not replace that policy, and they do not ask for your consent to the processing of personal information." | Delete. The link to the Privacy Policy is enough. | Yes |
| 9 | Four paragraphs, partly repeating section 3 | "Any services we provide are covered by a separate written agreement, such as a proposal, statement of work or service agreement. If that agreement conflicts with these Terms, the agreement applies to those services." | Yes |

- **Issue:** Repetition and internal-sounding language.
- **Reason:** Shorter Terms are easier to read.

## Security

### S-01: Sections 5 and 6, commitments

- **Current text:** "If we identify a security incident… we assess the situation and take appropriate steps to investigate, contain and address it…"
- **Issue:** No incident process has been confirmed.
- **Suggested replacement, process confirmed:** Keep the current text.
- **Suggested replacement, process not confirmed:**

  > If a security incident affects information we are responsible for, we will notify affected people and the relevant authorities where the law requires it.

- **Reason:** The page should promise only what the team can do.
- **Legal approval:** Yes

### S-02: Sections 1 and 3, defensive statements

- **Current text:** "We do not claim that every project uses the same security controls or that a particular certification or independent audit applies to all our work." and "We do not imply that every project is certified…"
- **Issue:** The same denial appears twice.
- **Suggested replacement:** Delete the second statement and replace the first with:

  > Security needs differ between projects. We agree the controls, responsibilities and any required standards with each customer in writing.

- **Reason:** Still accurate, with no certification claim. Use it only if this is how projects are run.
- **Legal approval:** No, but the company must confirm it

### S-03: Section 5, testing

- **Current text:** "Testing described on this page is not permission to access or test any system without authorisation."
- **Issue:** Mixed message.
- **Suggested replacement:**

  > We welcome reports of problems you notice, but this page does not authorise security testing. Please ask us for written permission before testing any Triodec system.

- **Reason:** It clearly separates reporting from testing.
- **Legal approval:** Yes

### S-04: Section 2, optional fact

- **Current text:** "The controls used for a particular system depend on that system."
- **Issue:** Very general.
- **Suggested addition:** "This website is served over HTTPS."
- **Reason:** It can be verified. Recheck it on the final domain first.
- **Legal approval:** No

## Text to keep as it is

- Privacy section 6 on cookies, provided P-06 is checked.
- Privacy section 2 on form fields and IP addresses.
- Terms section 3 on enquiries not creating a contract.
- Security section 4 on what to include in a report.
