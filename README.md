# Rental Finder — North Idaho

Standalone tool for evaluating and tracking rentals in Kootenai County.
Separate from `ni-homebuyer` by design — buying and renting are different
decisions with different data models.

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel

Push to GitHub, import at vercel.com, same as `ni-homebuyer` and `land-tracker`.

## Three tabs

- **Calculator** — true monthly cost of a rental (rent + insurance + utilities
  + pet fees), compared against your current rent and your buying-budget
  ceiling, so you can see whether a move helps or hurts your land-savings plan
- **Search** — pre-filtered launch links to Zillow Rentals, Apartments.com,
  Rent.com, Craigslist, and Facebook Marketplace by area
- **Tracker** — save specific rentals with a status pipeline (Researching →
  Inquired → Toured → Applied → Approved → Leased), same pattern as
  Land Tracker

## Stack

React 18 + Vite, localStorage persistence, no backend.
