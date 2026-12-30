# iamSariayahin

Community & heritage website for the Municipality of **Sariaya, Quezon**, Philippines.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Lucide Icons, Framer Motion, Leaflet (OpenStreetMap)
- Three.js, React Three Fiber, and drei for the homepage Town Journey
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

## 3D environment

The homepage Town Journey uses the terrain foundation described in `docs/environment-foundation.md`.
Road, coastline, and market data © OpenStreetMap contributors. Elevation data from AWS Terrain Tiles.

## Content

Typed modules live in `src/data/`:

- `heritage.ts` — history, walking tour stops
- `barangays.ts` — all 43 barangays
- `festivals.ts` — Agawan, calendar, delicacies
- `directory.ts` — hotlines, fares, businesses, bulletin
- `tourism.ts` — resorts, Banahaw guidelines, itineraries
- `journey.ts` — interactive town-journey scenes and hotspots
- `galleryMeta.json` — licensed photographs with category filters
- `legislation.ts` / `legislationCatalog.json` — ordinances, resolutions, sessions, and SB desk

Figures were researched through December 2026, including Wikipedia, PhilAtlas, Wikivoyage, sariaya.gov.ph, Sariaya PIO / Visit Sariaya Facebook listings, Quezon ELIS, NARO, and 2026 news reports. Contacts and fares carry confidence labels where sources vary. The legislative catalog is a finding aid, not a certified copy.
