# Legal compliance checklist

Position checked on **30 December 2026**. This helps a developer and a lawyer see what may apply. It is not legal advice and does not certify compliance.

Categories used:

- **Mandatory**: a legal requirement in force now, if the law covers Triodec.
- **Mandatory later**: law already made, starting on a future date.
- **Recommended**: good practice.
- **Optional**: a useful extra.
- **Company**: needs a fact from Triodec.
- **Counsel**: needs a qualified lawyer.

## Which laws are relevant

| Law | Does it apply? |
|---|---|
| IT Act, 2000 and the 2011 privacy rules | Likely, as Triodec is an Indian business. Some rules cover only sensitive data, which the form does not ask for. |
| DPDP Act, 2023 and DPDP Rules, 2025 | Yes, but the main business duties start in **May 2027** |
| LLP Act, 2008 | Yes, if the entity is an LLP |
| Companies Act, 2013 rules | Only if the entity is a company |
| Indian Contract Act, 1872 | Yes, for the Terms |
| Consumer Protection Act, 2019 | Limited. The site sells nothing directly, and services bought for a commercial purpose are generally outside the definition of "consumer". |
| GDPR and UK GDPR | Only if Triodec deliberately offers services to people in the EU or UK, or monitors their behaviour. A website that can merely be opened there is not enough. |
| CCPA/CPRA | Unlikely. See the thresholds below. |
| California Online Privacy Protection Act (CalOPPA) | Possibly. It has no revenue threshold and covers commercial sites that collect personal details from California residents. |

**Evidence on target markets:** The site shows budgets in US dollars, which suggests international clients. No page was found that specifically targets the EU or UK. The company needs to confirm this.

## India

### Dates for the DPDP law

| Date | What starts |
|---|---|
| 13 November 2025 | Definitions and Data Protection Board provisions |
| November 2026 | Consent Manager registration, which is not relevant to this site |
| **13 May 2027** | Notice, consent, individual rights, security, breach reporting, grievances and overseas transfers. Section 43A of the IT Act is removed at the same time. |

The May 2027 date is eighteen months from the November 2025 notifications. The only 2026 change found was a set of small text corrections in October. No official change to these dates was found. Check again before release.

### Checklist

| Regulation | Applicable requirement | Existing disclosure | Gap | Recommended improvement | Category | Official reference | Legal review |
|---|---|---|---|---|---|---|---|
| LLP Act, 2008, s. 15 | An LLP's name ends with "LLP" or "limited liability partnership" | "Triodec Solutions" | "LLP" may be missing | Confirm and correct the name (G-01) | Mandatory, Company | [LLP Act](https://www.indiacode.nic.in/bitstream/123456789/2023/1/A2009-06.pdf) | Yes |
| LLP Act, 2008, s. 21 | Publications show the name, registered office, registration number and limited liability statement | Name only | Other details missing | Ask whether a website counts as a "publication" (G-03) | Mandatory if it applies, Counsel | [LLP Act](https://www.indiacode.nic.in/bitstream/123456789/2023/1/A2009-06.pdf) | Yes |
| Companies (Incorporation) Rules, 2014, r. 26 | A company shows its name, registered office, CIN, phone, email and a contact person on its home page | Not shown | Applies only if the entity is a company | Rule it out by confirming the entity type | Company | [Ministry of Corporate Affairs](https://www.mca.gov.in/), G.S.R. 743(E), 27 July 2016 | Yes |
| IT Act s. 43A and 2011 Rules, r. 4 | Publish a privacy policy covering data collected, purpose, disclosure and security practices | Privacy Policy sections 2, 3, 4 and 9 | Security description is general | Confirm it is sufficient | Mandatory | [2011 Rules](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=GSR313E_10511%281%29_0.pdf&type=rule) | Yes |
| 2011 Rules, r. 5(9) | Publish a Grievance Officer's name and contact details, and resolve grievances within one month | None | No named officer | Ask if this applies. A 2011 government note ties the rules to people who provide *sensitive* data. | Counsel | [2011 Rules](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_45_76_00001_200021_1517807324077&filename=GSR313E_10511%281%29_0.pdf&type=rule), [2011 press note](https://www.pib.gov.in/newsite/erelcontent.aspx?relid=74990) | Yes |
| CERT-In Directions, 2022 | Report listed cyber incidents within 6 hours and keep system logs for 180 days | Security section 6 mentions notification generally | No confirmed internal process | Name an incident owner. This does not need to be on the page. (S-01) | Mandatory, Company | [CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) | Yes |
| DPDP Act s. 5, Rules r. 3 | Where consent is relied on, a standalone notice listing the data, purposes, rights and how to complain to the Board | Contact form notice | Board complaint route missing, and the notice is below the button | Move it now and add Board wording before May 2027 (P-11) | Mandatory later | [Act](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf), [Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) | Yes |
| DPDP Act s. 6 and 7 | Process data with consent or for a listed legitimate use, such as information given voluntarily for a stated purpose | Not stated | The basis for enquiries is undecided | Decide with the lawyer. Do not add a consent checkbox until then. | Mandatory later, Counsel | [Act](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf) | Yes |
| DPDP Act s. 8(9), Rules r. 9 | Prominently publish contact details of someone who can answer data questions | Privacy email | No named person or role | Confirm who answers (G-04) | Mandatory later | [Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) | Yes |
| DPDP Rules r. 14 | Publish how to make requests, and a grievance response period of up to 90 days | Request email only | No period or grievance route in the policy | Add both (P-02) | Mandatory later | [Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) | Yes |
| DPDP Rules r. 15 | Overseas transfers are allowed, subject to government conditions | Privacy section 7 | Countries not named | Name them (P-04) | Mandatory later. Naming countries is Recommended. | [Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) | Yes |
| Contract Act, 1872 | Valid agreement. Under s. 28, terms cannot fully stop someone from using the courts. | Terms sections 1 and 12 | Acceptance by use and court wording are uncertain | Get advice (T-01) | Counsel | [Contract Act](https://www.indiacode.nic.in/handle/123456789/2187) | Yes |
| Consumer Protection Act, 2019, s. 2(46) | Contracts with consumers must not be unfair | Terms preserve rights that cannot be excluded | None confirmed | Include the liability wording in the legal review (T-04) | Counsel | [Consumer Protection Act](https://www.indiacode.nic.in/bitstream/123456789/15256/1/a2019-35.pdf) | Yes |

## EU and UK: only if these laws apply

| Regulation | Applicable requirement | Existing disclosure | Gap | Recommended improvement | Category | Official reference | Legal review |
|---|---|---|---|---|---|---|---|
| GDPR Art. 3(2) | Applies when services are intentionally offered to people in the EU | Not stated | Target markets unknown | Company confirms its markets (P-05) | Company | [EDPB Guidelines 3/2018](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf) | Yes |
| GDPR and UK GDPR Art. 13(1) | Identity, purposes, legal basis, recipients and transfers | Identity, purposes and most recipients | Legal basis, mailbox provider and transfer details | P-03, P-04, P-05 | Mandatory if it applies | [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), [ICO guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/) | Yes |
| GDPR and UK GDPR Art. 13(2) | Retention, rights and the right to complain to a regulator | General retention text and some rights | Periods, a full list of rights and the complaint right | P-01, P-02 | Mandatory if it applies | Same as above | Yes |
| GDPR and UK GDPR Art. 27 | Some organisations outside the EU or UK must appoint a local representative | None | Unknown | Ask the lawyer. Exemptions exist. | Counsel | [EDPB Guidelines 3/2018](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf) | Yes |
| UK Data Protection Act 2018, s. 164A | Since 19 June 2026: provide a complaints route and acknowledge complaints within 30 days | Form notice only | Not in the Privacy Policy | Add the complaints paragraph (P-02) | Mandatory if it applies | [Section 164A](https://www.legislation.gov.uk/ukpga/2018/12/section/164A), [ICO guidance](https://ico.org.uk/for-organisations/how-to-deal-with-data-protection-complaints) | Yes |
| EU and UK cookie rules | Consent before non-essential cookies | Policy says there are none, and testing agreed | Analytics or Tawk could be switched on without consent | Keep them off until consent is live (P-06) | Mandatory if it applies | [ICO cookie guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/) | Yes, before enabling |

## California

| Regulation | Applicable requirement | Existing disclosure | Gap | Recommended improvement | Category | Official reference | Legal review |
|---|---|---|---|---|---|---|---|
| CCPA/CPRA | Applies if a business operating in California meets any one threshold: annual revenue above $26,625,000 ($28,488,750 from 1 January 2027), personal information of 100,000 or more consumers or households bought, sold or shared, or half its revenue from selling or sharing data | "We do not sell, rent or trade your personal information" | None if below every threshold | Company confirms. Do not add CCPA sections unless needed. | Company | [CPPA thresholds](https://cppa.ca.gov/regulations/cpi_adjustment) | Only if a threshold may be met |
| CalOPPA, s. 22575 | A visible policy listing data types, third parties, how changes are announced and an effective date | Mostly covered | Effective date | Add the date (P-09) | Mandatory if it applies | [Section 22575](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22575.) | Optional |

## Google Gemini, only if the chat is turned on

These are contract terms, not law. Google's [Gemini API terms](https://ai.google.dev/gemini-api/terms), effective 23 March 2026, say:

- Only paid services may be used for apps offered to people in the EEA, Switzerland or the UK.
- The API must not be used on a site directed at, or likely to be accessed by, under-18s.
- Human reviewers may read content sent through unpaid services.

Keep the chat off until billing is confirmed. The PR already does this by default.

## Questions for the lawyer

1. What is the correct entity name, and must the website show the registered office and registration number?
2. Do we need to publish a named Grievance Officer now?
3. For enquiries, should we rely on consent or on voluntarily provided information under the DPDP Act?
4. Do GDPR or UK GDPR apply to our actual sales activity? If so, do we need a representative?
5. Are acceptance by use, the liability section and the Ahmedabad court wording suitable?
6. Do the CERT-In reporting and log rules apply to us, and who should be responsible?
7. Is the wording on unauthorised security testing suitable?

## Sources

Official sources were used where they could be opened. These have limits:

- The commencement notification, G.S.R. 843(E) of 13 November 2025, is on the [Gazette website](https://egazette.gov.in/WriteReadData/2025/267647.pdf). Its text was read through a search copy because the site did not respond directly.
- The October 2026 correction order, S.O. 5458(E), was read on a third-party copy.
- The Companies Rule 26 text was read on third-party legal sites because the ministry's website blocked access.
- GDPR Article 13 was read on an unofficial copy. The link above is the official text.
- The ICO cookie guidance page is linked for reference and was not read in this review.
