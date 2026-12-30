# Improvement plan

Work from top to bottom. Details are in [REVIEW_REPORT.md](./REVIEW_REPORT.md), and replacement text is in [CONTENT_RECOMMENDATIONS.md](./CONTENT_RECOMMENDATIONS.md).

Status values: **To do**, **Waiting for company**, **Waiting for legal**, **Done**.

## Company answers needed

Send these questions first. They block the tasks shown.

| # | Question | Needed for |
|---|---|---|
| 1 | What is the exact registered name, entity type and registration number? | G-01, G-03 |
| 2 | What is the registered office, and may it be published? | G-03 |
| 3 | Who approves each page, and which lawyer will review Privacy and Terms? | G-02 |
| 4 | Who handles privacy requests, complaints and security reports? | G-04, P-02, S-01 |
| 5 | How long are enquiry emails and client records kept? | P-01 |
| 6 | Which provider hosts the mailbox that receives enquiries? | P-03 |
| 7 | In which countries do Vercel, Resend and the mailbox provider process data? | P-04 |
| 8 | Does Triodec actively seek clients in the EU, UK or California? | P-05 |
| 9 | Are the Google Analytics and Tawk variables blank in Vercel? | P-06 |
| 10 | Will the website chat be on at launch? | P-07 |
| 11 | Are people who enquire ever sent marketing? | P-10 |
| 12 | Is there permission to use the Clutch reviews and client names? | T-03 |
| 13 | Will the final address be `triodec.com` or `www.triodec.com`? | G-06 |

## P0: Critical legal or publication blockers

| ID | Page | Priority | Issue | Recommended Improvement | Expected Result | Status |
|---|---|---|---|---|---|---|
| G-01 | All | P0 | Company name may be missing "LLP" | Confirm the registered name. Update `legalName` in `src/data/legal/shared.ts:20` and the test at `tests/legal-pages.test.ts:91`. | Every page and the form notice show the exact registered name | Waiting for company |
| G-02 | All | P0 | Pages are marked approved with no recorded sign-off | Record approver names and dates. Until then set `approved: false` in the four content files and adjust the tests that expect `true`. | Nothing is published without a recorded approval | Waiting for company |

## P1: Important legal or content corrections

| ID | Page | Priority | Issue | Recommended Improvement | Expected Result | Status |
|---|---|---|---|---|---|---|
| G-03 | Privacy, Terms | P1 | No registered office, registration number or liability statement | After legal advice, fill in `address`, add the registration details to the contact sections and update the test at line 94 | Company identity is complete, or the lawyer's reason for leaving it out is recorded | Waiting for legal |
| G-04 | All | P1 | Privacy and security reports go to a general inbox | Name an internal owner for each. Change the emails in `shared.ts` only if new addresses exist. | Every request has a responsible person | Waiting for company |
| G-05 | Repository | P1 | Internal checklist is publicly readable | Move internal legal notes to a private place, or make the repository private. Decide before committing this folder. | Internal legal notes are not public | Waiting for company |
| P-01 | Privacy | P1 | No retention periods | Replace section 5 with the confirmed periods | Visitors know how long enquiries are kept | Waiting for company |
| P-02 | Privacy, Contact form | P1 | Rights are incomplete and differ from the form notice | Replace section 8 and match the wording in `contact-notice.ts` | Both texts offer the same rights and a complaints route | Done, without a response time |
| P-03 | Privacy | P1 | Email provider not listed | Add the confirmed provider to section 4 | The provider list is complete | Waiting for company |
| P-04 | Privacy | P1 | Unsupported statement about overseas processing | Name the confirmed countries and remove the general compliance promise | The section contains only facts | Waiting for company |
| P-05 | Privacy | P1 | No legal basis given | If the EU or UK is a target market, add the short legal basis section | The policy meets GDPR and UK notice rules where they apply | Waiting for legal |
| P-06 | Privacy | P1 | A hosting setting could make the cookie statement false | Check that `VITE_GA_MEASUREMENT_ID` and the Tawk IDs are blank in Vercel. Leave them blank until consent is live. | The cookie statement is true at launch | Waiting for company |
| S-01 | Security | P1 | Incident and reporting commitments are unconfirmed | Confirm the owner and basic steps, or use the softer wording | The page promises only what the team does | Waiting for company |

## P2: UI, readability and consistency improvements

| ID | Page | Priority | Issue | Recommended Improvement | Expected Result | Status |
|---|---|---|---|---|---|---|
| G-06 | All | P2 | Canonical address redirects to the older site | Set `site.url` to the chosen domain and recheck after the switch | Canonical links open the correct pages directly | Waiting for company |
| G-07 | Pull request | P2 | PR has no description and changes more than its title says | List the chat, address, structured data and form changes in the PR | Reviewers can see the full scope | Drafted. Paste into PR #13 |
| P-07 | Privacy | P2 | Describes a chat that is off | Remove the chat and Google text if chat stays off at launch | The policy matches the site | Waiting for company |
| P-08 | Privacy | P2 | Treats site use as acceptance | Delete the two sentences at lines 24 and 198 | The policy informs and does not imply consent | Done |
| P-09 | Privacy, Terms | P2 | No effective date | Change the label in `LegalPage.tsx:145` and set the real release date | Visitors see when each document took effect | Label done. Release date still to set |
| P-10 | Privacy | P2 | Marketing promise has an open exception | Remove "or applicable law otherwise permits it" once confirmed | The promise is clear | Waiting for company |
| P-11 | Contact form | P2 | Notice sits below the submit button and omits recipients | Render `ContactDataNotice` above the button row and add the recipients line | Visitors can read the notice before sending | Done |
| T-01 | Terms | P2 | Court wording is ambiguous, and acceptance is by use only | Get legal advice, then update sections 1 and 12 | The dispute wording is clear | Waiting for legal |
| T-02 | Terms | P2 | Scraping rule is circular and conflicts with `llms.txt` | Replace the list item at line 71 | Search and answer engines are clearly allowed | Done |
| T-03 | Terms | P2 | Ownership claim not checked | Confirm rights, then update line 82 | The claim is true for all content | Waiting for company |
| T-04 | Terms | P2 | Liability text is unclear and repeated | Use the shorter wording after legal approval | One clear liability section | Draft applied. Waiting for legal |
| S-02 | Security | P2 | Repeated defensive statements | Replace line 26 and delete line 52 | The page is honest and confident | To do |
| S-03 | Security | P2 | Mixed message about testing | Replace line 89 | Researchers know that testing is not authorised | Draft applied. Waiting for legal |
| U-01 | Footer | P2 | Legal links are slightly below the contrast minimum | Change `text-ink-deep/55` to `text-ink-deep/70` in `Footer.tsx:143` | Contrast is above 4.5:1 | Done |

## P3: Minor grammar, styling and SEO improvements

| ID | Page | Priority | Issue | Recommended Improvement | Expected Result | Status |
|---|---|---|---|---|---|---|
| P-12 | Privacy | P3 | Update text repeated, and children's age not stated | Edit lines 24 and 184 | Shorter, clearer text | Done |
| T-05 | Terms | P3 | Repeated and internal-sounding wording | Edit lines 35 and 100, and shorten section 9 | The Terms are easier to read | Draft applied. Waiting for legal |
| S-04 | Security | P3 | Page is very general | Optional: add the verified HTTPS sentence | One concrete, true fact | Not included |
| U-02 | All | P3 | Shared links on X show homepage text | Add the two Twitter tags in `legal-head.ts` | Shared links show the correct page | Done |
| U-03 | All | P3 | Sections cannot be linked | Add an `id` to each main heading. A contents list is optional. | Sections can be linked directly | Done |
| U-04 | All | P3 | Lines are slightly long | Use `max-w-2xl` for the body in `LegalPage.tsx:156` | Easier reading on desktop | Done |
| U-05 | All | P3 | Date is not machine-readable | Wrap it in a `<time>` element | The date is marked up correctly | Done |

## Before merging

- [ ] Both P0 items are Done.
- [ ] Every P1 item is Done, or has a written decision from the company or lawyer.
- [ ] No `[SQUARE BRACKET]` placeholder is in the content files.
- [ ] `lastUpdated` matches the release date.
- [ ] `bun test` and `npm run build` pass.
- [ ] All three pages open from the footer on a phone and a desktop.
- [ ] In a clean browser profile, the released site sets no analytics cookies.
