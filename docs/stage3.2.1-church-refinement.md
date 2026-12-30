# Stage 3.2.1 — Saint Francis of Assisi Church visual and geographic refinement

Stage 3.2.1 refines the Stage 3.2 church model. It does not remodel the other heritage buildings, the plaza, Mount Banahaw, or Tayabas Bay. The Stage 3.2 reference audit is retained at `docs/stage3.2-church/reference-audit.md`.

The church remains at the existing heritage datum. The shared world scale, `localToWorld` transform, hotspot coordinates, plaza, roads, and neighboring landmark coordinates are unchanged.

## Files

Modified:

- `src/components/journey/church/churchDimensions.ts`
- `src/components/journey/church/buildChurchGeometry.ts`
- `src/components/journey/SaintFrancisChurch.tsx`
- `src/components/journey/HeritageLandmarks.tsx`
- `src/components/journey/JourneyHotspots.tsx`
- `src/app/globals.css`

Added:

- `docs/stage3.2.1/` before and after screenshots and measurement files
- `docs/stage3.2.1-church-refinement.md`

`src/data/heritage.ts`, `src/data/journeyWorld.ts`, `src/data/cameraTargets.ts`, `src/data/journey.ts`, and `src/data/poblacionLayout.ts` were not changed.

## Orientation

The Stage 3.2 mesh faced the heritage plaza coordinate. Because the church mesh sits on the heritage datum at the world origin, that yaw was 66.3° east of south.

The OSM church facade faces the plaza, General Luna / Maharlika, and the coastal approach toward Castañas. Way 315181529 nodes 7–9 give an outward facade normal of `(0.215, 0.977)` in the project frame, a yaw of 12.4° east of south.

Stage 3.2.1 keeps the landmark origin and rotates the existing mesh to that OSM facade heading. The facade now faces the road and the southward coastal direction. The church was not moved onto the OSM centroid.

| Item | Stage 3.2 | Stage 3.2.1 |
| --- | --- | --- |
| Landmark origin | Heritage datum, world `(0, *, 0)` | Unchanged |
| Facade yaw | 66.3° toward the heritage plaza coordinate | 12.4° along the OSM facade / road heading |
| Hotspot position | Existing church pin | Unchanged |

## Hotspots

Close-up church views were obstructed by the white 3D hotspot spheres and by full-size numbered pins, especially the plaza pin projected across the facade.

- 3D spheres now scale with camera distance and hide inside 78 m.
- Numbered HTML pins stay clickable. Inside 150 m they use a smaller screen-space marker.
- Overview pins keep the previous 44 px size and separation behavior.

The church pin still selects the landmark. After a close-up selection the pin remains visible, smaller, and clear of the facade.

## Dimensions

All figures remain estimates. The 2022 and 2024 frontal photographs and the 2014 right-side photograph were compared with the Stage 3.2 mesh. Tower, nave, pediment, convent, and crossing massing were already consistent with those photographs, so those surveyed-looking photo proportions were kept. Changes are limited to site fit, facade opening scale, and convent setback.

| Element | Stage 3.2 | Stage 3.2.1 | Basis |
| --- | --- | --- | --- |
| Facade / nave width | 16.0 m | 16.0 m | OSM south facade edge 15.9 m |
| Modeled nave length | 36.0 m | 36.0 m | Unchanged. Not shortened further, and not stretched to the 76.4 m OSM compound |
| Nave wall height | 10.6 m | 10.6 m | Photo proportion against the main door and two facade storeys |
| Pediment rise | 4.05 m | 4.05 m | Photo proportion of the triangular gable |
| Pediment peak above terrace | 14.65 m | 14.65 m | Wall height plus pediment rise |
| Tower width / depth | 6.35 m | 6.35 m | Photo proportion against the facade |
| Tower shaft | 22.6 m | 22.6 m | Four photographed storeys |
| Tower levels | 6.3 / 5.7 / 5.3 / 5.3 m | Unchanged | Lower square stages, upper octagonal stages |
| Tower to dome springing | 23.75 m above terrace | Unchanged | Shaft plus terrace |
| Convent | 10.6 × 25.5 × 7.35 m | Same size, 0.7 m setback | 2024 three-quarter facade photograph |
| Crossing drum radius | 3.15 m | 3.15 m | Side photograph |
| Crossing position | 3.4 m behind nave center | Unchanged | Side photograph; exact plan is not surveyed |
| Terrace height | 1.15 m | 1.15 m | Raised churchyard and stairs |
| Terrace pad | 1.4 m oversized slab | 0.55 m fitted pads | Side and facade photographs of the church sitting on its own terrace |
| Pediment oculus radius | 0.42 m | 0.62 m | 2022 and 2024 frontal photographs |

The 36 m nave remains a scene-fit estimate. A full OSM-length church centered on the heritage datum would run into the plaza. The building was not shortened or distorted in this pass to chase the landmark coordinate.

## Side elevation, foundation, and terrace

The Stage 3.2 side view read as a nearly black wall on a dark oversized platform.

- Brick albedo was lightened from `#7a6858` to `#9a816c` so the exposed right nave wall stays darker than the plastered facade and remains readable in shade.
- Terrace and stair material was changed from dark `#5c564e` to warm stone `#c3b49f`.
- The single oversized terrace slab was replaced with fitted nave, tower, and convent pads plus a short stair landing.
- Nave, facade, convent, tower, and transept walls now sink 0.04 m into the terrace so the foundation joint is closed.
- Side plinth courses remain dark masonry, distinct from the terrace.

The existing 17.5 m civic churchyard disc is unchanged.

## Facade

Checked against the 2022 and 2024 frontal photographs:

- Main arched entrance, paired columns, upper arched windows, central niches, cornices, and the plain historical-marker plaque were retained.
- Pediment oculi were enlarged to the photographed scale and given ring surrounds so the openings read as dark circles.
- The convent front was set back 0.7 m, matching the 2024 three-quarter view.
- A simple tower-dome balustrade was added. No figures, inscriptions, or carved ornament were invented.

## Geographic discrepancy

The project church coordinate is `churchCenter` in `src/data/heritage.ts`: 13.9636° N, 121.5235° E. That value was introduced in the initial site commit `74b1e8c` on 23 November 2026 and is repeated as the church heritage-stop coordinate and in `heritageCatalog.json`. The 3D world origin is this same datum. `sariayaGeo.json` elevation tiles also use it as `originLat` / `originLng`.

It is a rounded heritage-map point. It is not the OSM footprint centroid, the facade midpoint, or the entrance.

| Reference | Coordinate | Relationship |
| --- | --- | --- |
| Project `churchCenter` | 13.9636, 121.5235 | World origin; outside the OSM polygon |
| OSM way 315181529 centroid | 13.96382, 121.52385 | About 45 m from the origin |
| OSM facade midpoint, nodes 7–9 | about 13.96346, 121.52394 | 50.1 m from the heritage datum |
| Heritage plaza coordinate | 13.96345, 121.52385 | 9.7 m from the OSM facade midpoint |
| Commons / Wikipedia marker | 13°57′49″ N, 121°31′26″ E = 13.96361, 121.52389 | Near the OSM church, not the project longitude |

The existing datum therefore behaves as a rounded church reference west of the mapped building. The plaza coordinate sits near the real OSM facade, which is why a church placed at the origin and aimed at the plaza coordinate faced 66° instead of the road.

The mesh origin is the landmark group at the heritage datum. Local `+Z` is the facade. After this pass that facade faces the OSM / road heading, still at the origin.

**Recommendation for a later geographic correction, not done here:** move the landmark, and only with explicit approval the world origin, onto the OSM centroid or facade midpoint. Keep the current 12.4° facade heading. Do not change `churchCenter` in isolation, because it is the projection origin for the whole journey.

The church was not moved in this pass.

## Screenshots

Before, Stage 3.2 church:

- `docs/stage3.2.1/before/church-overview-1440x900.png`
- `docs/stage3.2.1/before/church-poblacion-1440x900.png`
- `docs/stage3.2.1/before/church-facade-1440x900.png`
- `docs/stage3.2.1/before/church-side-1440x900.png`
- `docs/stage3.2.1/before/church-mobile-390x844.png`

After:

- `docs/stage3.2.1/after/church-overview-1440x900.png`
- `docs/stage3.2.1/after/church-poblacion-1440x900.png`
- `docs/stage3.2.1/after/church-facade-1440x900.png`
- `docs/stage3.2.1/after/church-side-1440x900.png`
- `docs/stage3.2.1/after/church-closeup-1440x900.png`
- `docs/stage3.2.1/after/church-mobile-390x844.png`
- `docs/stage3.2.1/after/church-mobile-closeup-390x844.png`

Overview, Poblacion, and mobile shots use the existing scene cameras. Facade, side, and close-up shots are screenshot-only or pin close-ups. Scene navigation cameras were not changed.

Corrected areas to compare:

- Facade obstruction: before facade pin 2 covers the pediment; after facade and close-up pins stay small and clear of the facade.
- Side elevation: before walls and platform read nearly black; after the masonry is readable and the terrace is a fitted stone pad.
- Orientation: after facade shot looks squarely at the entrance toward the road / south.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before figures are the Stage 3.2 scene.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.1 | 60.4 | 203 | 203 | 1,724,321 | 1,725,465 |
| 1440 × 900 | Poblacion | 60.3 | 60.6 | 100 | 100 | 1,721,291 | 1,722,435 |
| 390 × 844 | Poblacion mobile | 60.2 | 60.3 | 65 | 65 | 467,624 | 467,684 |

Desktop triangle count rose by about 1,100 because of the fitted terrace pads, oculus rings, and tower balustrade. Draw calls are unchanged.

## Verification

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/` with 427 pages
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Church pin navigation still worked and the close-up pin stayed clickable
- Banahaw and Coast scenes still rendered
- Existing routes `/`, `/heritage.html`, `/history.html`, `/barangays.html`, `/culture.html`, `/explore.html`, `/community.html`, `/legislation.html`, and `/discover.html` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains
- Church remains on the heritage datum and now faces the OSM facade / road heading

## Known limitations

- The model is a reference-based visualization, not a measured reconstruction.
- The heritage datum and the OSM church footprint remain offset. The landmark stays on the datum.
- Modeled nave length is still shorter than the OSM compound.
- The existing 17.5 m civic churchyard disc remains visible around the tighter terrace.
- Facade sculpture, inscriptions, and courtyard figures are omitted.
- Left-side and rear elevations are incompletely photographed.
- Tower octagonal stages, crossing drum, and convent remain simplified.
- No claim is made that every opening, cornice, or dimension is surveyed.

Stage 3.3 and the other heritage buildings were not started.
