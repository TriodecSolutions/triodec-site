# Cookie consent and session tracking

**Status:** Implemented and tested locally on 31 December 2026. Preview and production checks are still open.  
**Audience:** The developer who will implement this, the reviewer, and anyone testing it on local, staging, or production.  
**Plan date:** 29 December 2026.  
**Handoff branch:** `cookie-consent-handoff`

This document is the build list and the test list. Implement on a working branch cut from `main`, not on this handoff branch, unless that is how the team wants to work. When the implementation pull request is open, paste the section at the end into the pull request description.

## Which site is which

Checked on 29 December 2026. Re-check before you treat a host as evidence.

| Name | Host | What it served on 29 December 2026 |
| --- | --- | --- |
| Local | `http://localhost:8080` | Whatever this checkout serves. |
| Staging | https://triodec-site.vercel.app/ | This repository. TanStack Start. No Google Analytics script and no Tawk script in the HTML. |
| Preview | The Vercel URL printed on a pull request | This repository, built from that pull request, once Vercel is connected. |
| Production custom domain | https://www.triodec.com/ | An older Create React App build. It loads Vercel Web Analytics. It is not this repository. |

https://triodec.com/ redirects to https://www.triodec.com/. `site.url` in `src/data/site.ts` stays `https://triodec.com`. Do not point canonicals, the sitemap, or JSON-LD at a Vercel host.

Staging in this document means https://triodec-site.vercel.app/. If that name later means a different project or branch, update this table before testing. A Vercel preview URL is also staging for cookie and analytics work, and it is the only staging check that uses the environment variables saved for Preview.

Do not use https://www.triodec.com/ as evidence that this work shipped. Do not "fix" that older site in this pull request.

## Scope

Collect an anonymous visitor journey after explicit consent. The visitor does not create an account.

In scope:

- A cookie banner and a preferences dialog.
- Essential cookies and analytics cookies. Two categories only.
- Anonymous visitor id, session id, landing page, pages visited, referrer, UTM parameters, broad browser and device category.
- A 30-minute inactivity session rule.
- Events `session_started`, `page_viewed`, and `consent_updated`.
- Storage in Neon Postgres, supplied through the Vercel Marketplace as `DATABASE_URL`.

Out of scope:

- A full analytics dashboard.
- User accounts or login.
- Google Analytics as the system of record. It may stay as an optional extra script, and only after analytics consent.
- Fingerprinting, IP addresses, raw user agents, form contents, passwords, and chat transcripts.
- Writing a privacy policy. Launch waits on a real policy. The footer Privacy link currently points at `#`.
- Changing the Create React App site on www.triodec.com.

## Rules the implementation has to keep

- Do not load analytics, Google Analytics, or Tawk before the visitor grants analytics consent.
- Rejecting analytics must be as available as accepting it. Do not preselect analytics.
- The visitor can reopen preferences from the footer, including after a choice. Changing consent takes effect immediately.
- A rejection is stored only in the visitor's consent cookie. Do not write a database row for a visitor who declined.
- The server sets the analytics cookies. Safari limits script-set cookies to about 7 days, which would bring the banner back and inflate returning-visitor counts. The browser may also write the consent cookie at the moment of the click, so the choice applies immediately.
- The server creates visitor and session ids. The database column `last_activity_at` decides the 30-minute expiry. Tabs on the same browser share one session.
- There is no reliable `session_ended` event. The session end is `last_activity_at`. An activity ping when the tab is hidden may update that timestamp. It must not start a session.
- Count a page view when the resolved pathname changes. Hash and query changes are not page views. Send page views one at a time. Give each view a UUID and ignore a repeat.
- Hold the first referrer and UTM values in page memory. Send them only after consent, so accepting on a later page still credits the original source.
- The landing page is the first page recorded after consent.
- Never store an IP address, a raw user agent, a full referrer URL, a query string, or form contents. Drop a UTM value that contains `@`, because it may be an email address.
- `DATABASE_URL` is server-only. Do not prefix it with `VITE_`.
- A missing database or a tracking error must not change the page the visitor sees.
- Essential cookies are limited to what the site needs to function. Today that is the consent choice itself, plus anything the framework needs to serve the page. The sidebar UI cookie in `src/components/ui/sidebar.tsx` is not used by the public site; do not treat it as a reason to add more essential cookies.

## Cookies

All first-party, `SameSite=Lax`, and `Secure` on HTTPS.

| Cookie | Category | Set by | Lifetime | Contents |
| --- | --- | --- | --- | --- |
| `td_consent` | Essential | Browser, and server if needed | 180 days, then ask again | Choice, policy version, date |
| `td_vid` | Analytics | Server | 180 days | Random visitor UUID. HttpOnly |
| `td_sid` | Analytics | Server | Rolling 30 minutes | Random session UUID. HttpOnly |

## Storage

The site has no database today. Neon Postgres through the Vercel Marketplace is the storage choice. One new dependency: `@neondatabase/serverless`, queried over HTTP. Supabase would work, but this site would not use its auth, storage, or realtime features. Vercel Web Analytics is already on the older www.triodec.com build, and it does not give this site its own session and journey records.

Three tables, defined in `db/schema.sql`:

- `visitors`: `id`, `first_seen_at`
- `sessions`: `id`, `visitor_id`, `started_at`, `last_activity_at`, `landing_path`, `source`, `referrer_host`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `browser`, `device`
- `events`: `id`, `visitor_id`, `session_id` (nullable), `type`, `path`, `analytics_consent`, `consent_version`, `occurred_at`

`type` is `session_started`, `page_viewed`, or `consent_updated`.

Use a separate Neon database or branch for local, Preview, and Production. Test visits must not land in the production tables.

Retention default: 13 months. Put a cleanup query in `db/schema.sql` and run it by hand. A Vercel Cron job can come later. After a visitor withdraws consent, past anonymous rows stay until retention removes them, unless the team decides immediate deletion is required. Say which choice shipped in the pull request.

## How a visit is recorded

```mermaid
flowchart TD
  visit[Page load] --> check{Consent cookie?}
  check -->|None| banner[Show banner, send nothing]
  check -->|Rejected| idle[Send nothing]
  check -->|Granted| track[trackPageView]
  banner -->|Accept| save[saveConsent]
  banner -->|Reject| idle
  save --> track
  track --> verify{Server rechecks consent cookie}
  verify -->|Active session| view[Add page view]
  verify -->|None or expired| start[New session, then page view]
  view --> db[(Neon)]
  start --> db
```

Server functions, following `src/lib/submit-contact.ts`: `saveConsent`, `trackPageView`, `trackActivity`. Validate with zod. Reuse `createSlidingWindowLimiter` and `clientAddressFrom` from `src/lib/request-guard.ts`. The limiter counts per function instance, so it is a soft limit. CSRF middleware in `src/start.ts` already covers server functions.

Page views are triggered by the router. Count a resolved pathname change. Subscribe on the client only. `onResolved` fires after the client navigation commits; confirm on the first local run that the first paint is counted once and a client navigation is counted once.

## Interface

- Banner: compact card, bottom left on desktop. On mobile it sits above the chat button in `src/components/chat/SiteChat.tsx` (`z-[70]`). It does not block the page. Accept All and Reject Non-Essential have equal visual weight. Manage Preferences sits with them.
- Preferences: the existing `Dialog` and `Switch`. Essential is locked on. Analytics starts off. Each cookie is listed with its purpose and its duration.
- Footer: a "Cookie Preferences" button in `src/components/layout/Footer.tsx`, beside Privacy. Add the button even though Privacy still points at `#`. Do not invent a privacy page in this pull request.
- Match the current light-first tokens in `src/styles.css`: navy `#02124E`, primary `#0466C8`, `footer-link`, and the existing button styles. Support keyboard use and a visible focus state.

## Files

New:

- `src/lib/consent.ts`: consent cookie parsing and shared client state
- `src/lib/consent-client.ts`: applies a consent choice, queues analytics requests, and loads or disables Google Analytics
- `src/lib/analytics.ts`: server functions
- `src/lib/analytics-store.server.ts`: database reads and writes for visitors, sessions, and events
- `src/lib/analytics-rules.ts`: source, UTM, and device helpers
- `src/lib/db.server.ts`: Neon client. The existing import rule already blocks `*.server.*` from the browser bundle
- `src/components/consent/CookieConsent.tsx`
- `src/components/consent/AnalyticsTracker.tsx`
- `db/schema.sql`
- `tests/analytics.test.ts`

Edit: `src/routes/__root.tsx`, `src/components/ui/dialog.tsx`, `src/components/chat/TawkWidget.tsx`, `src/components/layout/Footer.tsx`, `package.json`, `bun.lock`, `.env.example`, `README.md`.

Today Google Analytics is injected from the root route head when `VITE_GA_MEASUREMENT_ID` is set, and Tawk loads from `TawkWidget` when its ids are set. Both have to wait for analytics consent, or the banner is untrue. The built-in site chat does not depend on Tawk and stays available without analytics consent. If Tawk is meant to run, say so in the preferences dialog. A separate "Live chat" category is more accurate if Tawk will be used; decide that before implementation and record the decision in the pull request.

## What the team has to supply

- A Neon database in Vercel for Preview and a separate one for Production. Run `db/schema.sql` on each. Local development can use the Preview database or another Neon branch. Do not point local development at Production.
- `DATABASE_URL` in the Vercel Preview environment and in the Production environment. Locally it goes in `.env`, which is gitignored.
- A privacy policy, and a real Privacy link, before this is treated as launched.
- A decision on Google Analytics and on Tawk. The default in this plan is: keep both possible, and load either one only after analytics consent. Leave `VITE_GA_MEASUREMENT_ID` and the Tawk ids blank until those properties exist. Vite reads `VITE_` variables at build time, so changing them requires a rebuild.

## Setup used while testing

Node 22 or newer. Bun runs the tests.

```bash
cp .env.example .env
npm install
npm run dev
```

The dev server is `http://localhost:8080`.

```bash
bun test
npm run lint
VERCEL=1 npm run build
```

`VERCEL=1` is the build Vercel uses. A normal `npm run build` on this machine emits a Cloudflare worker bundle, which Vercel cannot route. Do not judge a Vercel deploy from that bundle.

Use a clean browser profile for consent tests. An extension that blocks cookies will look like a failed banner.

## Test checklist

Run this list locally first, then on the Vercel preview for the pull request, then on https://triodec-site.vercel.app/ after that deployment is updated. Run it again on the production custom domain only after that domain serves this repository.

For each environment, record the host, the commit, the date, and pass or fail. Attach that record to the pull request.

### Before any consent choice

- First visit shows the banner.
- The page can still be read and navigated.
- No request to the analytics server functions.
- No `td_vid` or `td_sid` cookie.
- No Google Analytics script and no Tawk script, even if those ids are configured.
- No row appears in `visitors`, `sessions`, or `events`.

### Reject

- Reject Non-Essential closes the banner.
- `td_consent` records the rejection.
- Navigating to another page still sends no analytics request and sets no analytics cookie.
- The database is unchanged.
- Reloading the site does not show the banner again, and still sends nothing.

### Accept

- Accept All closes the banner and starts tracking.
- `td_consent`, `td_vid`, and `td_sid` are present. `td_vid` and `td_sid` are HttpOnly.
- The database has one visitor, one session, one `session_started` event, and one `page_viewed` event for the current path.
- Open the site as `/?utm_source=test&utm_medium=handoff&utm_campaign=consent`, accept, and confirm those three values on the session. Also open with a referrer from another site and confirm `source` and `referrer_host`. A direct visit records `direct`.
- The stored path has no query string.

### Navigate

- Click through two or three routes with client-side navigation. Each new pathname adds one `page_viewed`. The session id stays the same.
- A hash change, such as an in-page anchor, does not add a page view.
- Click several links quickly. You should not get two sessions for one visit.
- Open a second tab on the same accepted profile. Both tabs share the same session id.
- Reload. The banner stays away. A page view is recorded for the reload, still on the same session if the last activity is within 30 minutes.

### Change consent

- Footer Cookie Preferences reopens the dialog.
- Turning analytics off stops further analytics requests.
- `td_vid` and `td_sid` are removed. Any `_ga` cookie is removed if Google Analytics was loaded.
- A later page view does not create a new analytics session.
- Turning analytics back on starts a new session on the next page view. The previous session is not reused after the cookies were cleared.
- The banner does not come back on every visit after a saved choice. It does come back if `td_consent` is deleted, and it comes back after 180 days. For the expiry check, set the consent date in the cookie or shorten the lifetime in a local build. Do not wait 180 days.

### Session expiry

Do this against the database for the environment you are testing. Do not wait 30 minutes if you can set the timestamp.

1. Accept analytics and view two pages.
2. Note the session id.
3. Set that session's `last_activity_at` to 31 minutes ago.
4. Load another page.
5. Confirm a new session id, a new `session_started`, and a landing path equal to that new page.
6. Repeat with `last_activity_at` 10 minutes ago. The session id stays the same.

Also confirm that a hidden-tab activity ping updates `last_activity_at` and does not insert a new session.

### Returning visitor

- Accept, close the browser, and come back within 180 days on the same profile.
- The visitor id is the same. A new session starts if the previous one expired. The banner does not return while `td_consent` is still valid.

### Abuse and failure

- A page view request without a consent cookie is rejected and writes nothing.
- A payload with an oversized path, an unknown event type, or a UTM value containing `@` is rejected or stripped. The page still works.
- Remove `DATABASE_URL` locally and load the site. The banner still works, and the page does not error.
- Confirm `DATABASE_URL` is absent from the browser bundle. Search the built client assets for the variable name and for the database host.

### Mobile and accessibility

- Check the banner at a phone width and at a desktop width. It must not cover the chat button.
- Tab to each banner button and to the preferences controls. Focus is visible. The dialog can be closed from the keyboard.
- Accept and Reject are both reachable without opening Manage Preferences.

## Local testing

1. Put a non-production `DATABASE_URL` in `.env`. For a local Postgres, also set `NEON_FETCH_ENDPOINT` to the local Neon HTTP proxy, for example `http://127.0.0.1:4444/sql`.
2. Run `db/schema.sql` against that database.
3. `npm run dev`, then work through the checklist on `http://localhost:8080`.
4. `bun test` and `npm run lint`.
5. Build with `VERCEL=1 npm run build` only as a compile check. Cookie `Secure` behaviour on `http://localhost` differs from HTTPS. Re-check cookies on the preview deployment.

Local notes:

- After changing `DATABASE_URL` in `.env`, stop the dev server with Ctrl+C and start it again. The automatic restart keeps the old value.
- Do not use the production database.
- If contact mail or chat keys are unset, those features can fail. That is unrelated to consent. Do not block the consent test on them.
- After a code change to cookie names or lifetimes, delete the site's cookies before the next pass.

## Staging testing

Staging for this repository is https://triodec-site.vercel.app/, and the pull request preview URL when Vercel creates one.

1. Confirm the Preview environment has its own `DATABASE_URL`, not the Production value.
2. Run `db/schema.sql` on the Preview database before the first preview deploy that contains this work.
3. Open the preview in a clean profile. The preview host is HTTPS, so `Secure` cookies must be present after accept.
4. Work through the checklist.
5. After the pull request is merged, repeat the checklist on https://triodec-site.vercel.app/.
6. If Google Analytics or Tawk ids are set on Preview, confirm they stay absent until Accept All, and that they load after it.

Preview deployments can be password-protected or limited to the Vercel team. If the preview will not open, say so in the pull request rather than skipping the check.

## Production testing

There are two production questions, and they are not the same.

1. Has this repository been deployed to the Vercel Production environment?
2. Does https://www.triodec.com/ serve that deployment?

On 29 December 2026 the answer to the second question was no. www.triodec.com still served the Create React App site. Cookie consent for this repository cannot be signed off on that host until the custom domain serves this deployment.

When Production does serve this work:

1. Confirm the Production `DATABASE_URL` is set and is not the Preview database.
2. Run `db/schema.sql` on the Production database before the deploy goes live.
3. Use a clean profile and a visit you are willing to see in the production tables. Prefer a marked UTM, for example `utm_source=launch-check`, so the test session can be found and removed.
4. Work through the checklist once. Do not run the abuse cases that write junk at volume against Production.
5. Confirm https://www.triodec.com/ no longer loads the old bundle `main.154d59b0.js` or `/_vercel/insights/script.js`, unless the team has separately decided to keep Vercel Web Analytics. If that script stays, it has to obey the same consent choice. It is not part of this plan.
6. Delete the launch-check rows if the team does not want them in the first reports.
7. Re-check the footer Cookie Preferences control on a phone and on a desktop.

Until the custom domain serves this repository, the production sign-off is the Vercel Production deployment of this repository, and the pull request should say that the custom domain was still the older site.

## Privacy notes for the reviewer

This is engineering guidance. It is not legal advice. Have the policy text checked before launch.

- The site asks everyone before analytics. That matches an opt-in expectation for the EU and the UK, and it is stricter than a California opt-out rule.
- India's data-protection rules expect a clear notice and a way to withdraw. The banner, the preferences dialog, and the withdrawal path are the engineering side of that. The notice text still has to exist on a privacy page.
- Reject is a cookie, not a tracking event.
- Withdrawing consent stops future tracking and clears the analytics cookies. It does not, by default, delete rows already stored.
- The consent policy version on `td_consent` should change if the categories or the purposes change, so visitors are asked again.

## What this pull request must not do

- Do not add a dashboard, a login, or a third analytics product.
- Do not start tracking before consent to "make the numbers complete".
- Do not store IP addresses so that rate limiting is easier to debug.
- Do not commit `.env` or a database URL.
- Do not retarget `site.url` at the Vercel host.
- Do not mix homepage copy or design changes into this work.

## Pull request description

Paste from the next heading to the end of this document into the implementation pull request. Fill the blanks. Delete the lines that do not apply.

---

## Summary

This pull request adds an opt-in cookie banner and anonymous session tracking for the TanStack site. Analytics runs only after the visitor accepts analytics cookies. Visitor, session, and page-view records are stored in Neon Postgres through `DATABASE_URL`. There is no dashboard and no login.

Plan and test notes: `docs/cookie-consent-session-tracking.md`.

## Decisions

- Storage: Neon Postgres via the Vercel Marketplace. `DATABASE_URL` is server-only.
- Categories: Essential, always on. Analytics, off until the visitor accepts.
- Session expiry: 30 minutes of inactivity, decided by `sessions.last_activity_at`.
- `session_ended`: not recorded. Session end is the last activity timestamp.
- Google Analytics: kept behind analytics consent / removed / left unset. 
- Tawk: kept behind analytics consent / not used / given its own category.
- Retention: 13 months, cleanup query run by hand / other.
- Withdrawal: future tracking stops and analytics cookies are cleared. Earlier anonymous rows stay until retention / are deleted on withdrawal.
- Privacy policy URL:

## Setup the reviewer needs

- [ ] Preview `DATABASE_URL` is set on Vercel and is not the production database.
- [ ] `db/schema.sql` has been run on that Preview database.
- [ ] Production `DATABASE_URL` is set only if this deploy is going to Production, and the schema has been run there too.
- [ ] No database URL is committed.

## Test plan

Mark each line with the host that was tested.

### Local (`http://localhost:8080`)

- [ ] First visit shows the banner and sends no analytics request, cookie, or database row.
- [ ] Reject stores the choice, writes no database row, and stays quiet after reload and navigation.
- [ ] Accept records one visitor, one session, `session_started`, and `page_viewed`.
- [ ] UTM parameters and an external referrer are stored on the session. The path has no query string.
- [ ] Client navigation adds one page view per pathname. A hash change does not. Fast clicks do not open two sessions. A second tab shares the session.
- [ ] Cookie Preferences can turn analytics off. Analytics cookies are cleared and later pages are not tracked.
- [ ] Turning analytics back on starts a new session.
- [ ] A session whose `last_activity_at` is 31 minutes old gets a new session id. A session 10 minutes old keeps the same id.
- [ ] A request without consent is rejected. A missing `DATABASE_URL` does not break the page.
- [ ] Banner and dialog work with the keyboard, at phone width and at desktop width. The banner does not cover the chat button.
- [ ] `bun test` and `npm run lint` pass. `VERCEL=1 npm run build` passes.

### Staging

Staging host tested:

- [ ] The same consent, navigation, withdrawal, and expiry checks pass on the pull request preview.
- [ ] Cookies are `Secure` on that HTTPS host.
- [ ] Preview rows landed in the Preview database.
- [ ] After merge, the same checks pass on https://triodec-site.vercel.app/.
- [ ] Google Analytics and Tawk, if configured, load only after analytics consent.

### Production

Production host tested:

- [ ] Production `DATABASE_URL` points at the Production database, and the schema is applied.
- [ ] The consent checklist was run once, with a marked UTM, on the host that actually serves this deployment.
- [ ] https://www.triodec.com/ was checked. It serves this deployment / it still serves the older Create React App site, so it was not used as the sign-off host.
- [ ] Launch-check rows were removed, or the team chose to keep them.

## Out of scope

Analytics dashboard, user accounts, privacy-policy wording, and any change to the older site on www.triodec.com.
