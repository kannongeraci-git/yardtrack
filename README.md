# Yardtrack

**Status: work in progress.** A web app for tracking rental assets (pallets, crates, drums) across storage containers and yards, timing how long each one is checked out, and turning that time into invoices.

React 18 · React Router · Vite · plain CSS variables (no UI framework)

<!-- Add a screenshot here: save one as docs/screenshot.png and uncomment the next line -->
<!-- ![Yardtrack](docs/screenshot.png) -->

## Features

- **Containers and yards:** each container has a code, a yard location and a colour tag, and lists the assets inside it.
- **Asset check-in and check-out with live timers:** flip an asset between *in* and *out* and a running timer tracks its time out, which adds up across trips.
- **Rate-based billing:** each asset has a price per minute, hour or day. The app converts the time out into billable units.
- **Invoices:** generate an invoice for a container from its assets' time and rates, then edit, number (INV-0001, …) and delete invoices.
- **Reference lists:** asset types, customers, companies and payment terms, all editable.
- **Settings:** language, length units (ft/m, in/mm), currency (USD, EUR, GBP, CAD, MXN, JPY) and colour themes, including a dark "Midnight" theme.
- **Saves in the browser:** a small `usePersistentState` hook keeps all data in local storage, so nothing is lost on reload. There is no server yet.

The app ships with sample data only.

## Run it

Needs Node.js 18 or later.

```bash
npm install
npm run dev        # open the local URL it prints (usually http://localhost:5173)
npm run build      # static build in dist/, deployable to any static host
```

## Project structure

```
src/
├── App.jsx                  routes, app state and the actions (check in/out, create invoices)
├── data.js                  sample data and the time/rate helpers
├── themes.js                colour themes as CSS-variable sets
├── hooks/usePersistentState.js   state that saves itself to local storage
├── components/              asset rows, container cards, stat cards, form fields
└── pages/                   Home, Containers, Container detail, Assets, Invoices, Invoice detail, Lists, Settings
```

## What's next

- A backend and database (multi-user, data shared across devices)
- Sign-in and roles
- PDF export for invoices
- Barcode or QR scanning to check assets in and out
- Tests for the billing calculations
