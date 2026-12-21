# SILIOAI — Public Portfolio Showcase

Static public project-showcase website for **SILIOAI**, a locally tested multilingual AI telephone receptionist and business-management platform connecting real BSNL SIP landline calls via Asterisk/PJSIP and AudioSocket to FastAPI, Google Vertex AI Gemini Live, and a Next.js CRM dashboard.

> **Note:** This repository contains **only** the public showcase website and four redacted synthetic screenshots. The backend, Asterisk/SIP configuration, database, and live operator console remain in a separate private repository.

## Tech Stack
- Next.js 15 (App Router, static export via `output: "export"`)
- React 19 & TypeScript 5
- Tailwind CSS 3
- `lucide-react` icons

## Local Preview
```bash
npm install
npm run dev
```

## Static Production Build (Netlify)
```bash
npm run build
```
Publishes the static `out/` directory (preconfigured in `netlify.toml`).
