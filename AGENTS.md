# STOCKMACHINE Marketing SPA Agent Guide

## Project overview

This Vue 3/Vite application is the public STOCKMACHINE marketing, pricing, and download site deployed to GitHub Pages. Inventory workflows belong in the desktop, mobile, or web clients.

## Structure

- `src/pages/`: home (with the stock board demo), pricing, download, and the privacy and terms pages (`LegalPage.vue`, text in `src/locales/legal/`). Keep the legal text aligned with what the backend stores and which services it calls.
- `src/components/`: top bar, footer, `Window` panel and the `StockBoard` demo.
- `src/i18n.js` and `src/locales/`: `en`, `es`, `fr`, `ja` and `ru`; `locales.spec.js` checks parity.
- `src/router/index.js`: public route registration.
- `src/assets/main.css`: the CPM tokens and components (same family as merchantgo.store).
- `public/`: root-served static assets.
- `CNAME`: custom GitHub Pages domain; do not remove.

## Commands

```bash
npm ci
npm run dev
npm run build
npm run lint
npm run format
```

The deployment workflow currently uses Node 20.

## Conventions

- Keep the bundle lightweight and do not add inventory or authenticated application logic.
- Add pages as lazy-loaded routes in `src/router/index.js`.
- Use the CSS custom properties in `src/assets/main.css`; the site has one paper theme, like the other CPM sites.
- Every visible string goes through `src/locales/` in all five languages.
- Maintain responsive layouts and accessible controls.
- Keep pricing and plan descriptions aligned with `stockmachine-backend/src/common/constants/plans.ts` and all clients (`PricingPage.spec.js` pins them).
- Verify download links against desktop/mobile release outputs.

## CI/CD and documentation

PR validation builds the Vite application. `.github/workflows/node.js.yml` deploys `dist/` to GitHub Pages on default-branch pushes. `README.md` is sufficient project documentation; no separate docs site is needed.

## Pitfalls

- `CNAME` and clean-history routing are deployment boundaries.
- Marketing plan claims must not drift from backend limits and billing.
- A release-link change should be checked against the producing repository.
