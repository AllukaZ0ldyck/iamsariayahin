# Project Kastanyas

Community & heritage website for the Municipality of **Sariaya, Quezon**, Philippines.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Lucide Icons, Framer Motion, Leaflet (OpenStreetMap)
- Static export (`output: "export"`)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static files land in `out/`. Serve with any static host.

## Content

Typed modules live in `src/data/`:

- `heritage.ts` — history, walking tour stops
- `barangays.ts` — all 43 barangays
- `festivals.ts` — Agawan, calendar, delicacies
- `directory.ts` — hotlines, fares, businesses, bulletin
- `tourism.ts` — resorts, Banahaw guidelines, itineraries

Figures were researched as of November 2026. Contacts and fares carry confidence labels where sources vary.
