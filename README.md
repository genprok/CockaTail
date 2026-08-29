# CockaTail

A full cocktail spec book — 32 recipes, browsable by base spirit and method,
each opening into a detail card with exact pours, a build-ratio bar, and
numbered method steps.

Built with Next.js 16 (App Router). © NoJuo, LLC.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

**Option A — CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js — no config needed.

**Option B — Git**

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to https://vercel.com/new and import the repo.
3. Leave all settings at their defaults and click Deploy.

## Project structure

```
app/
  layout.js       — root layout, fonts, page metadata
  page.js          — main page, wires state together
  globals.css      — design tokens and all styling
components/
  Header.jsx
  Controls.jsx     — search box + filter pills
  RecipeGrid.jsx
  RecipeCard.jsx
  RecipeModal.jsx  — the recipe detail "ticket"
  Footer.jsx
lib/
  drinks.js        — all recipe data
```

To add a recipe, add an entry to the array in `lib/drinks.js` — the UI
picks it up automatically, including in the base/method filters.
