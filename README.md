# Dalal Street Radar

A dark-mode, terminal-styled tracker for Indian IPOs — live GMP (Grey Market Premium)
ticker, historical GMP-vs-listing-gain charts, subscription data, an AI sentiment
signal, and a chat assistant, all in one screen.

```
dalal-street-radar/
├── backend/     Express API (IPO/GMP data + chatbot endpoint)
└── frontend/    React + Vite + Tailwind + Recharts UI
```

## Quick start

Open two terminals.

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Runs on `http://localhost:5050`. Health check: `GET /api/health`.

**2. Frontend**
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` and proxies `/api/*` to the backend, so just open
that URL in your browser — no CORS setup needed.

That's it — the site is fully functional out of the box with realistic sample data,
no API keys required.

## What's real vs. mock right now

This ships with a curated **mock dataset** (`backend/data/ipos.json`) so the whole
app works immediately without scraping live sites (which usually require
paid data feeds or fragile scraping against sites that change often, and
should be your own call to build given ToS considerations). To go live:

- **Real GMP data**: replace the contents of `loadIpos()` in
  `backend/routes/ipos.js` with a call to whatever GMP data source/provider you
  choose, or a scheduled scraper job that writes into `ipos.json` on a cron.
- **Real sentiment analysis**: `estimateSentiment()` in `backend/routes/ipos.js`
  is currently a simple rule-based score (GMP momentum + subscription strength).
  Swap it for a real pipeline: scrape/aggregate news headlines per company, then
  either run them through a classifier or pass them to the Claude API
  (`ANTHROPIC_API_KEY`, same pattern as the chatbot below) for a sentiment score.

## AI chatbot

The chatbot works immediately with **zero configuration** using a built-in
rule-based responder (`backend/routes/chat.js`) that answers from the live
IPO dataset — GMP, subscription, listing gains, "what's hot right now", etc.

To upgrade it to full Claude-powered answers:
1. Get an API key at [console.anthropic.com](https://console.anthropic.com).
2. Add it to `backend/.env` as `ANTHROPIC_API_KEY=sk-ant-...`.
3. Restart the backend. The chat route automatically detects the key and
   calls the real Claude API instead of the local fallback — no frontend
   changes needed.

## Pushing to GitHub

```bash
cd dalal-street-radar
git init
git add .
git commit -m "Initial commit: Dalal Street Radar"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

`.env` is already git-ignored so your API key never gets committed.

## Tech stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts — dark terminal theme
  (Space Grotesk / Inter / JetBrains Mono), scrolling GMP ticker, live IPO
  detail panel, floating AI console.
- **Backend**: Node.js, Express — REST API for IPO/GMP data + chat endpoint.
- **Chatbot**: local rule-based fallback + optional Claude API integration.

## Customizing

- Add/edit IPOs: `backend/data/ipos.json`.
- Colors/fonts/animation tokens: `frontend/tailwind.config.js`.
- Deploy: backend to any Node host (Render, Railway, Fly.io), frontend to
  Vercel/Netlify with `VITE`-style env pointing `/api` at your backend URL
  (or keep them on the same domain behind a reverse proxy).
