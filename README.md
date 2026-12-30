# Triodec site

Marketing site for [Triodec](https://triodec.com) — software, cloud, and AI.

Built with TanStack Start (React 19), Vite, and Tailwind CSS.

## Requirements

- Node.js 22+ (or Bun)
- Copy `.env.example` to `.env` and fill in values before running contact form, chat, or analytics storage

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:8080` by default (see `vite.config.ts` if the port differs).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## Environment variables

Copy `.env.example` to `.env`. **Never commit `.env`.**

| Variable | Required for | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Consent analytics storage | Server-only. Neon in Preview and Production. Local testing needs a non-production database |
| `NEON_FETCH_ENDPOINT` | Local Neon HTTP proxy | Optional. Used only when `DATABASE_URL` points at localhost |
| `RESEND_API_KEY` | Contact form + chat email | Server-only |
| `CONTACT_TO_EMAIL` | Contact form inbox | Server-only |
| `CONTACT_FROM_EMAIL` | Outgoing mail From address | Prefer a verified domain in production |
| `GEMINI_API_KEY` | Site AI chat | Server-only |
| `GEMINI_MODEL` | Chat model | Defaults to `gemini-3.5-flash-lite` |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics | Public; loads only after analytics consent; leave blank to omit |
| `VITE_GOOGLE_SITE_VERIFICATION` | Search Console | Public; leave blank to omit |
| `VITE_TAWK_PROPERTY_ID` | Tawk.to widget | Public; loads only after analytics consent; leave blank to omit |
| `VITE_TAWK_WIDGET_ID` | Tawk.to widget | Public; loads only after analytics consent; leave blank to omit |
| `VITE_TAWK_ENABLED` | Toggle Tawk bubble | `true` / `false` |

## Project layout

- `src/routes/` — pages (home, about, solutions, industries, case studies, blog, contact, AI)
- `src/data/` — copy and content
- `src/components/` — UI and sections
- `src/lib/` — contact form, chat, SEO helpers, consent and analytics
- `db/schema.sql` — visitors, sessions, and events tables

## Cookie consent and analytics

The site asks before analytics. Rejecting is stored only in the visitor's `td_consent` cookie. After analytics consent, anonymous visitor, session, and page-view rows are written through `DATABASE_URL`. Google Analytics and Tawk stay off until that same consent.

Apply the schema once per database:

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

You can also paste `db/schema.sql` into the Neon SQL Editor. Records older than 13 months are removed by the cleanup query at the end of that file, which is run by hand.

Use a separate database for local, Preview, and Production. Do not point local development at Production. After changing `DATABASE_URL` in `.env`, stop the dev server and start it again. Test notes are in `docs/cookie-consent-session-tracking.md`.

## Notes

- Contact form and chat need Resend (and Gemini for chat) configured in the host environment for production.
- A missing `DATABASE_URL` does not break the site. Tracking is skipped until the database is configured.
- Do not invent prices, timelines, client names, or contact details in content or chat replies beyond what the site already states.
