---
name: Cookie Consent Session Tracking
overview: Add an opt-in consent banner and preferences dialog, then record anonymous visitors, sessions and page views in Neon Postgres through TanStack server functions. One new dependency, no change to hosting.
todos:
  - id: schema-db
    content: Add @neondatabase/serverless, db/schema.sql, src/lib/db.server.ts and the DATABASE_URL entry in .env.example
    status: completed
  - id: consent-state
    content: Build consent cookie parsing and shared client state in src/lib/consent.ts
    status: completed
  - id: server-functions
    content: Implement saveConsent, trackPageView and trackActivity with validation, consent recheck, rate limiting and session expiry
    status: completed
  - id: consent-ui
    content: Build the banner and preferences dialog, and add the footer Cookie Preferences button
    status: completed
  - id: tracker
    content: Add AnalyticsTracker with resolved-path tracking, serialized sends and in-memory attribution
    status: completed
  - id: gate-third-party
    content: Move Google Analytics out of the root head and gate it and Tawk behind consent, including withdrawal cleanup
    status: completed
  - id: tests-docs
    content: Add unit tests and update the README
    status: completed
  - id: verify
    content: Run lint, tests and a Vercel-mode build, then the browser checks locally. Vercel preview checks follow when the pull request is open
    status: completed
isProject: false
---

# Cookie Consent and Session Tracking

## Status: completed on 31 December 2026

Implemented on the `cookie-consent-session-tracking` branch.

- **Decisions:** the defaults below shipped unchanged. Google Analytics and Tawk load only after analytics consent, retention is 13 months with a manual cleanup query, and past anonymous records stay after withdrawal.
- **Added files beyond the list:** `src/lib/consent-client.ts` applies a choice and queues requests, and `src/lib/analytics-store.server.ts` holds the queries. `src/components/ui/dialog.tsx` accepts an overlay class so the dialog sits above the chat button.
- **Local database:** `NEON_FETCH_ENDPOINT` is an optional setting for a local Neon HTTP proxy.
- **Verified:** unit tests, lint on the changed files, a Vercel-mode build, and browser checks against a local database. Recording against a Neon database was also confirmed locally.
- **Still open:** full-repository `npm run lint`, checks on a Vercel preview and on production, and a privacy policy that describes this tracking.

## What the review found

- **Stack:** TanStack Start (React 19, Vite, Tailwind 4), built for Vercel by Nitro as a Node 22 function. File routes live in `src/routes`.
- **Server pattern to follow:** `createServerFn` + zod + rate limiter, as in [src/lib/submit-contact.ts](src/lib/submit-contact.ts). CSRF protection already covers server functions in [src/start.ts](src/start.ts).
- **No database exists**, so there is nothing to reuse.
- **Two trackers bypass consent today:** Google Analytics in [src/routes/__root.tsx](src/routes/__root.tsx) and Tawk in [src/components/chat/TawkWidget.tsx](src/components/chat/TawkWidget.tsx) load whenever their env IDs are set. Both must be gated or the banner would be untrue.
- **This repo is not what triodec.com serves now.** The live domain returns an older Create React App build that loads Vercel Web Analytics. Tracking starts only once this repo is deployed.
- **The footer Privacy link points to `#`.** A consent banner needs a real privacy policy behind it.

## Storage: Neon Postgres via the Vercel Marketplace

- Vercel supplies `DATABASE_URL` as a server-only variable.
- One new dependency: `@neondatabase/serverless`. It has no dependencies of its own and queries over HTTP, so serverless functions need no connection pool.
- Supabase would also work, but its auth, storage and realtime features would go unused. Vercel Web Analytics is simpler still, but does not give you your own session and journey records.

## How it works

```mermaid
flowchart TD
  visit[Page load] --> check{Consent cookie?}
  check -->|None| banner[Show banner, send nothing]
  check -->|Rejected| idle[Send nothing]
  check -->|Granted| track[trackPageView]
  banner -->|Accept| save[saveConsent]
  banner -->|Reject| idle
  save --> track
  track --> verify{"Server rechecks consent cookie"}
  verify -->|Active session| view[Add page view]
  verify -->|None or expired| start[New session, then page view]
  view --> db[(Neon)]
  start --> db
```

**Cookies**, all first-party, `SameSite=Lax`, and `Secure` on HTTPS:

- `td_consent` (essential): choice, policy version and date. Lasts 180 days, then we ask again.
- `td_vid` (analytics): random visitor UUID, HttpOnly, 180 days.
- `td_sid` (analytics): random session UUID, HttpOnly, rolling 30 minutes.

The server sets these cookies because Safari limits script-set cookies to 7 days, which would bring the banner back and inflate visitor counts. The browser also writes `td_consent` at the moment of the click, so the choice applies immediately.

**Sessions**

- The server creates the IDs. The database's `last_activity_at` decides the 30-minute expiry, and all tabs share one session.
- One activity ping when the tab is hidden improves the duration of the last page. It never starts a session.
- There is no `session_ended` event, because browsers do not send one reliably. The end is `last_activity_at`.

**Page views**

- Triggered by a change in the router's resolved pathname, so hash and query changes do not count.
- Requests go one at a time, so fast clicks cannot open two sessions. Each view has a UUID, and the database ignores repeats.

**Attribution**

- The initial referrer and UTM values stay in page memory only and are sent only after consent, so accepting on the second page still credits the right source.
- The landing page is the first page recorded after consent.

**Consent changes**

- **Reject:** saved only in the visitor's cookie. No database row, since that would mean tracking someone who declined.
- **Withdraw:** record `consent_updated`, delete `td_vid`, `td_sid` and any `_ga*` cookies, drop queued events, and disable GA. Reload the page if Tawk was already running.

## Database: three tables in `db/schema.sql`

- `visitors`: `id`, `first_seen_at`
- `sessions`: `id`, `visitor_id`, `started_at`, `last_activity_at`, `landing_path`, `source`, `referrer_host`, five `utm_*` columns, `browser`, `device`
- `events`: `id`, `visitor_id`, `session_id` (nullable), `type`, `path`, `analytics_consent`, `consent_version`, `occurred_at`

`type` is `session_started`, `page_viewed` or `consent_updated`. These tables can answer every dashboard question you listed.

## Privacy and abuse protection

- **Never stored:** IP address, raw user agent, full referrer URL, query strings or form contents. Browser and device are reduced to broad categories on the server.
- zod limits every field, and UTM values containing `@` are dropped because they may be email addresses.
- The existing rate limiter is reused. It counts per function instance, so it is a soft limit. A Vercel Firewall rule can be added if abuse appears.
- Tracking errors, or a missing `DATABASE_URL`, never affect the page.

**Jurisdictions:** opt-in for everyone is the simplest rule and fits the strictest common case (EU/UK: prior consent, rejecting as easy as accepting, easy withdrawal). India's DPDP Act also expects clear notice and withdrawal. California is mainly opt-out, so opt-in goes further than needed there. This is engineering guidance; have the policy wording checked legally.

## Interface

- **Banner:** compact card at bottom left on desktop. On mobile it sits above the chat button. It does not block the page. Accept All and Reject Non-Essential have equal visual weight, with Manage Preferences beside them.
- **Preferences:** the existing `Dialog` and `Switch`. Essential is locked on, Analytics is off by default, and each cookie is listed with its purpose and duration.
- **Footer:** a "Cookie Preferences" button beside Privacy in [src/components/layout/Footer.tsx](src/components/layout/Footer.tsx).

## Files

New:

- `src/lib/consent.ts`: consent cookie parsing and shared client state
- `src/lib/analytics.ts`: server functions `saveConsent`, `trackPageView`, `trackActivity`
- `src/lib/analytics-rules.ts`: pure source, UTM and device helpers
- `src/lib/db.server.ts`: Neon client, blocked from browser bundles by the existing import rule
- `src/components/consent/CookieConsent.tsx`: banner and dialog
- `src/components/consent/AnalyticsTracker.tsx`: page views and the gated GA loader
- `db/schema.sql`, `tests/analytics.test.ts`

Edited: `__root.tsx`, `TawkWidget.tsx`, `Footer.tsx`, `package.json`, `bun.lock`, `.env.example`, `README.md`. `bun.lock` already has uncommitted changes, which I will keep.

## Verification

- **Unit tests:** consent parsing, source classification, UTM cleaning, device categories, session expiry.
- **Browser, against a Neon development branch:** first visit, accept, reject, withdraw, returning visitor, fast navigation and two tabs. Confirm there are no analytics requests or cookies before consent.
- **Expiry:** set `last_activity_at` back 31 minutes and confirm the next page view gets a new session ID.
- **Vercel:** repeat the main checks on a preview deployment, then on production once this repo is live there.

## What I need from you

- Create the Neon database in Vercel and run `db/schema.sql`. Use separate databases or branches for Preview and Production so test visits stay out of your real data.
- Provide a privacy policy before launch. I will not write legal text or invent a page for it.

## Defaults to confirm

- **Google Analytics:** kept, but loads only after analytics consent.
- **Tawk:** loads only after analytics consent, and the dialog says so. If you plan to use Tawk, a separate "Live chat" category would be more accurate. The built-in site chat is unaffected.
- **Retention:** 13 months, using a cleanup query included in `db/schema.sql` that you run manually. It can become a Vercel Cron job later.
- **After withdrawal:** past anonymous records stay until retention removes them. Deleting them immediately is a small change if you prefer it.
