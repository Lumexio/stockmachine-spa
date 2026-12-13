# STOCKMACHINE Marketing Site

[![AI Ready](https://img.shields.io/badge/AI--Ready-yes-brightgreen?style=flat)](https://github.com/johnpapa/ai-ready)

Vue 3 and Vite marketing site for STOCKMACHINE: product pages, pricing and
download links. Production: `https://www.stockmachine.online` (GitHub Pages; keep
the `CNAME` file).

The app itself is at `https://app.stockmachine.online`. The full feature matrix,
plan limits and MVP status are in [`../MVP.md`](../MVP.md) in the StockMachine
workspace folder.

## What the site promises

- Accounts and inventory data are stored by the VPS backend; the site does not
  promise managed-cloud durability or managed backups.
- Windows and Linux installers come from `stockmachine-desktop` GitHub Releases,
  Android APKs from `stockmachine-mobile` GitHub Releases.
- Plan prices and limits on the pricing page (`src/components/PricingView.vue`)
  must match the backend's `src/common/constants/plans.ts` and the Plans table
  in `MVP.md`. Some paid-plan items listed there are not built yet (CSV export on
  web, PDF reports, team member administration); fix the page or the product
  before charging for them.

## Setup

```bash
npm ci
npm run dev
```

## Validation

```bash
npm test
npm run build
```

## Deployment

Pushing to `master` runs `.github/workflows/node.js.yml`, which builds the site
and publishes it to GitHub Pages.

## Contributing

Create a focused branch and keep the site limited to marketing, pricing and
download content. Preserve the responsive layout and the `CNAME`, and change
plan, price or release-link content together with the backend constants, the
apps and `MVP.md`.
