# AssetTracker

Container / asset tracking app: sidebar nav, container list, per-container asset lists with in/out status and running timers.

## Setup

1. Install [Node.js](https://nodejs.org) 18 or later.
2. Unzip this project and open a terminal in the `assettracker` folder.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Build for production

```
npm run build
```

This outputs a static site to `dist/`, which you can deploy to any static host (Vercel, Netlify, GitHub Pages, S3, etc.).

## Project structure

- `src/App.jsx` — all pages and components (Home/Containers, Container detail, Assets, Invoices)
- `src/index.css` — color and spacing variables (light/dark mode via `prefers-color-scheme`)
- `src/main.jsx` — React entry point
- `index.html` — HTML shell, loads Tabler icon font from a CDN

## Current data

Containers and assets are sample in-memory data defined at the top of `src/App.jsx` (`initialContainers`, `initialAssets`) — nothing persists on reload yet. Natural next steps:

- Replace the in-memory arrays with calls to a real API or database
- Add forms to create/edit containers and assets
- Persist timer state (`since` timestamps) server-side so it survives refreshes
- Build out the Invoices page once you decide what should generate an invoice (e.g. asset out-time billing)
