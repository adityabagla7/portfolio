# Aditya Bagla — Portfolio

A terminal / trading-desk themed portfolio site built with React, TypeScript, Tailwind CSS v4, and Framer Motion. The hero features a live-simulated limit order book (bids/asks/fills) as a nod to the C++ matching engine project in the Projects section.

## Run it locally

Requires [Node.js](https://nodejs.org) 18+ and npm.

```bash
# 1. unzip and enter the folder
cd aditya-portfolio

# 2. install dependencies
npm install

# 3. start the dev server (hot reload)
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build      # outputs static files to ./dist
npm run preview    # serve the production build locally to sanity-check it
```

`dist/` is a fully static site — no server/backend required.

## Editing your content

Everything resume-related (name, experience, projects, skills, achievements, education, contact info) lives in one file:

```
src/lib/data.ts
```

Edit the values there and the whole site updates — no need to touch components.

## Hosting — pick one

### Vercel (recommended, free tier, zero config)
```bash
npm install -g vercel
vercel          # first deploy, follow prompts
vercel --prod   # subsequent production deploys
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy               # draft preview
netlify deploy --prod        # production
# Build command: npm run build   |   Publish directory: dist
```

### GitHub Pages
```bash
npm install -D gh-pages
# add to package.json "scripts": { "deploy": "gh-pages -d dist" }
npm run build
npm run deploy
```
Then enable Pages on the `gh-pages` branch in your repo settings.

### Cloudflare Pages
```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist
```

### Any static host (S3, Render, Railway, your own server)
Just upload the contents of `dist/` after running `npm run build` — it's plain HTML/CSS/JS.

## Stack
- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (scroll reveals, animated counters, order-book ticks)
- Self-hosted fonts via `@fontsource` (JetBrains Mono + Inter) — no external font CDN
- lucide-react icons + two inline brand SVGs (GitHub/LinkedIn)
