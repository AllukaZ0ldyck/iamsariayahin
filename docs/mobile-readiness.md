# iamSariayahin — Mobile-first production readiness

This audit treats the 390 × 844 viewport as the primary design reference. The site identity, content, information architecture, and Town Journey remain in place. Heritage 3D modeling was not continued. Only clear P0 mobile issues were corrected. The site was not deployed.

Screenshots live in `docs/mobile-readiness/before/` and `docs/mobile-readiness/after/`.

Testing used Chrome mobile emulation at 360 × 800, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 1440 × 900, and 1920 × 1080. A physical Android or iOS handset was not available in this environment.

## What a mobile visitor can do now

The first homepage viewport states what iamSariayahin is, that Sariaya runs from Mount Banahaw to Tayabas Bay, and how to look closer or open the heritage map. The hamburger menu reaches every main section. Town Journey scene chips, numbered pins, and story cards work on portrait screens, including the Coast scene. Heritage profiles, barangay profiles, maps, search, language, and visit-planning links are reachable. Body text is readable without zooming. Form fields now use 16px type so iOS does not zoom the page on focus.

## P0 corrections

| Issue | Why it blocked launch | Fix | Files |
| --- | --- | --- | --- |
| Homepage header scrolled away | After leaving the hero, menu, search, and language disappeared | Homepage header is `fixed`. After scroll, or while the menu is open, it uses the same solid bar as inner pages | `src/components/SiteHeader.tsx` |
| Coast hotspot missing on portrait | Pin 7 projected off the left edge at 360–768 widths, including tablet portrait | Portrait Tayabas Bay camera now frames Castañas, the shoreline, and the water | `src/data/cameraTargets.ts` |
| Pins under the story card or controls | On 360 × 800, Banahaw sat under the story card and Castañas sat under the control bar | Portrait and narrow screens clamp pins into the open band between those overlays | `src/components/journey/JourneyHotspots.tsx`, `src/components/journey/TownJourney.tsx` |
| Form fields at 14px | iOS Safari zooms the page when a focused field is under 16px | Search, catalog, barangay, legislation, itinerary, fare, and resort fields use 16px type | `src/app/globals.css`, `src/components/SiteSearch.tsx`, `src/components/BarangayExplorer.tsx`, `src/components/HeritageCatalog.tsx`, `src/components/LegislativeExplorer.tsx`, `src/components/BarangayCompare.tsx`, `src/components/FareEstimator.tsx`, `src/components/ItineraryBuilder.tsx`, `src/components/ResortDirectory.tsx` |

After these corrections:

- Homepage overflow-x is 0 at every test viewport.
- All eight overview pins stay clear of the story card and controls from 360 through 1920.
- Coast pin 7 is visible at 390 × 844.
- Menu, search, and language remain on screen after scrolling the homepage.
- Catalog, barangay, legislation, explore, and community fields compute to 16px.
- Desktop 1440 × 900 pin layout matches the pre-audit composition.

## Remaining P1 issues

These affect comfort or completeness. They do not currently block the acceptance paths above.

1. **Mobile menu behavior.** The menu opens and closes, and labels are readable. It does not mark the current page, close on Escape, lock background scroll, or trap focus. Homepage menu glass still lets the hero show through. Menu rows are 36px tall. Files: `src/components/SiteHeader.tsx`.
2. **Touch targets under 44px.** Language is 39 × 30, search 42 × 30, hamburger 40 × 40, journey play 36 × 36, scene chips 36px tall. Files: `src/components/SiteHeader.tsx`, `src/components/SiteSearch.tsx`, `src/components/journey/JourneyControls.tsx`, `src/app/globals.css`.
3. **Map hit targets.** Barangay pins are 18 × 18. Heritage markers are 26 × 26. Polygon taps and the barangay explorer still work. Files: `src/components/BarangayAtlasMap.tsx`, `src/components/HeritageMap.tsx`, `src/app/globals.css`.
4. **Fare table.** The community fare matrix is 401px wide in a 356px wrapper and uses horizontal scroll. File: `src/components/FareMatrix.tsx`.
5. **Map instructions.** Barangay atlas copy still says “Hover or click.” Files: `src/components/BarangayAtlasMap.tsx`.
6. **Homepage main-thread cost.** Static-export Lighthouse mobile simulation: performance 60, LCP 1.4s, CLS 0, TBT 13.2s. One Three.js chunk accounts for most boot time. The story card is HTML and appears before the canvas finishes. Files: `src/components/journey/TownJourney.tsx`, `src/components/journey/JourneyCanvas.tsx`.
7. **Inner-page simulated load.** Heritage, barangays, and community score 43–44 on simulated mobile performance. Observed LCP on the local static server is about 0.2–2.0s with CLS 0. Simulated TTI remains above 21s because of long tasks.
8. **Scene chips.** Coast and Community sit off the right edge on phones and need a horizontal swipe. File: `src/components/journey/JourneySceneNavigation.tsx`.

## Remaining P2 issues

- Journey helper text still mentions arrow keys.
- Language switching translates header and some homepage labels; Town Journey story copy stays English.
- Desktop navigation stays hidden until the `xl` breakpoint, so 768 and 1024 still use the hamburger.
- Page-rail chips scroll horizontally on inner pages.
- History year chips use a horizontal scroller.
- Close-up journey pins can shrink below 44px.
- Actual mid-range phone GPU numbers were not collected.

## Page findings at 390px

| Page | Result |
| --- | --- |
| Home | First viewport explains the town and offers Look closer / Heritage map. 3D scene shows mountain, town, and coast. No horizontal overflow. |
| Heritage | Heading and intro wrap cleanly. Map, passport, and catalog stack. Map is usable with touch. |
| Heritage profile | Church profile is readable; photo keeps its aspect ratio. |
| History | Chronology, chips, and exhibit stack without clipping. |
| Barangays | Atlas, compare selects, and explorer search work. Pins are small. |
| Barangay profile | Castañas copy is readable in a single column. |
| Culture | Festival intro, photo, and countdown fit the viewport. |
| Explore | Visit copy, resort cards, and itinerary controls stack. Selects are 16px. |
| Community | Civic jump cards stack. Hotlines are tappable. Fare table scrolls sideways. |
| Legislation | Catalog search and filters wrap. Long ordinance titles wrap instead of clipping. |
| Discover | Gallery filters wrap. Photos keep their crop. |
| Not found | Recovery links stack and remain tappable. |

## Town Journey and WebGL

Mobile quality already lowers DPR, shadows, and instance counts. Portrait cameras exist for overview, Banahaw, Poblacion, and Tayabas Bay. WebGL fallback photography remains in place. Canvas size matches the 390 × 844 viewport. Vertical swipe on the scene still scrolls the page.

On this Mac, static-export mobile emulation held about 60 fps with 474k triangles and 166 draw calls on the overview. That is a desktop GPU result, not a mid-range phone measurement.

## Performance

Lighthouse 13.9.1, mobile form factor, simulated throttling, static export at `http://127.0.0.1:4174`.

| Page | Perf | A11y | Simulated LCP | Simulated CLS | Simulated TBT | Observed LCP |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 60 | 96 | 1.4 s | 0 | 13.2 s | 2.0 s |
| Heritage | 43 | 100 | 24.8 s | 0 | 3.9 s | 2.0 s |
| Barangays | 43 | 94 | 9.7 s | 0 | 5.7 s | 0.2 s |
| Community | 44 | 96 | 21.6 s | 0 | 6.7 s | 0.2 s |

INP was not reported as a scored Lighthouse metric in this run. CLS is 0 on every measured page. Fonts use `display: swap`. Gallery images already ship 800w sources. Homepage LCP is the story card, not the canvas.

## Production build and static export

`npm run build` completed successfully: 427 static pages.

Served from `out/` on port 4174:

- `/` 200
- `/heritage.html` 200
- `/history.html` 200
- `/barangays.html` 200
- `/culture.html` 200
- `/explore.html` 200
- `/community.html` 200
- `/legislation.html` 200
- `/discover.html` 200
- `/heritage/saint-francis-of-assisi-parish-church.html` 200
- `/barangays/castanas.html` 200
- `/legislation/mo-2025-01-6362.html` 200

Static export check: `docs/mobile-readiness/after/static-export-check.json`.
Performance JSON: `docs/mobile-readiness/after/lighthouse-summary.json`, `docs/mobile-readiness/after/mobile-perf.json`.

## Acceptance checklist

| Criterion | Status |
| --- | --- |
| Understand the homepage immediately | Pass |
| Navigate to every main section | Pass |
| Explore Town Journey | Pass, including Coast pin |
| Open heritage information | Pass |
| Access barangay information and maps | Pass, with small pins remaining as P1 |
| Use search and language controls | Pass |
| Follow visit-planning links | Pass |
| Read content without zooming | Pass after 16px fields |
| Use important controls with touch | Pass for primary actions; several controls remain under 44px |

## Review stop

P0 mobile issues from this audit are corrected. P1 and P2 items are listed for a later pass. Do not deploy until that review is complete.
