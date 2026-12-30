# Triodec site

Marketing site for [Triodec](https://triodec.com) — software, cloud, and AI.

Built with TanStack Start (React 19), Vite, and Tailwind CSS.

## Requirements

- Node.js 22+ (or Bun)
- Copy `.env.example` to `.env` and fill in values before running contact form or chat features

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
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `bun test` | Test suite (requires [Bun](https://bun.sh); tests import `bun:test`) |
| `npm run format` | Prettier |

CI (`.github/workflows/ci.yml`) runs the test suite, typecheck, and a production build on every push and pull request. Lint also runs in CI but is non-blocking until the pre-existing formatting debt is cleared.

## Environment variables

Copy `.env.example` to `.env`. **Never commit `.env`.**

| Variable | Required for | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | Contact form + chat email | Server-only |
| `CONTACT_TO_EMAIL` | Contact form inbox | Server-only |
| `CONTACT_FROM_EMAIL` | Outgoing mail From address | Prefer a verified domain in production |
| `GEMINI_API_KEY` | Site AI chat | Server-only |
| `GEMINI_MODEL` | Chat model | Defaults to `gemini-3.5-flash-lite` |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics | Public; leave blank to omit |
| `VITE_GOOGLE_SITE_VERIFICATION` | Search Console | Public; leave blank to omit |
| `VITE_TAWK_PROPERTY_ID` | Tawk.to widget | Public; leave blank to omit |
| `VITE_TAWK_WIDGET_ID` | Tawk.to widget | Public; leave blank to omit |
| `VITE_TAWK_ENABLED` | Toggle Tawk bubble | `true` / `false` |

## Project layout

- `src/routes/` — pages (home, about, solutions, industries, case studies, blog, contact, AI)
- `src/data/` — copy and content
- `src/components/` — UI and sections
- `src/lib/` — contact form, chat, SEO helpers

## Notes

- Contact form and chat need Resend (and Gemini for chat) configured in the host environment for production.
- Do not invent prices, timelines, client names, or contact details in content or chat replies beyond what the site already states.
