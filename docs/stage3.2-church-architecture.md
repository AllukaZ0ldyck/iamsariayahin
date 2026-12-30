# Stage 3.2 — Saint Francis of Assisi Church architecture

Stage 3.2 replaces the simplified Saint Francis of Assisi Parish Church landmark with a reference-based 3D architectural model. It does not remodel the other heritage buildings, the plaza, Mount Banahaw, or Tayabas Bay.

The church remains at the existing heritage datum. The shared world scale, `localToWorld` transform, hotspot position, plaza, roads, and neighboring landmark coordinates are unchanged.

Reference evidence is recorded in `docs/stage3.2-church/reference-audit.md`.

## Files

Added:

- `src/components/journey/SaintFrancisChurch.tsx`
- `src/components/journey/church/churchDimensions.ts`
- `src/components/journey/church/buildChurchGeometry.ts`
- `docs/stage3.2-church/reference-audit.md`
- `docs/stage3.2-church/references/` inspection copies of licensed Commons photographs
- `docs/stage3.2/` before and after screenshots and measurement files
- `docs/stage3.2-church-architecture.md`

Modified:

- `src/components/journey/HeritageLandmarks.tsx`
- `src/components/journey/JourneyEnvironment.tsx`
- `src/data/journeyAssets.ts`

`src/data/heritage.ts`, `src/data/journeyWorld.ts`, `src/data/cameraTargets.ts`, `src/data/poblacionLayout.ts`, and the other landmark meshes were not changed.

## Existing landmark, inspected before remodeling

The previous church was a Stage 1 box assembly in `HeritageLandmarks.tsx`:

- Nave `9.2 × 8.8 × 14.5` legacy units, scaled by `LEGACY_MODEL_SCALE` 2
- Flat roof slab, two facade windows, one circular opening, a left annex, and a right tower with a sphere and cross
- Placed at `WORLD.church`, which is the origin
- Faced the plaza with `yawToward(WORLD.church, WORLD.plaza)`
- Grounded at `terrainHeight - 0.4`

That mesh has been removed. The new church is authored in meters and placed with scale `1` at the same origin, facing the plaza.

## Placement

| Item | Value |
| --- | --- |
| Heritage coordinate | 13.9636° N, 121.5235° E, unchanged |
| World position | `(0, terrainHeight + 0.02, 0)` |
| Orientation | Facade toward the plaza, unchanged rule |
| Hotspot | Existing church pin, unchanged |
| Churchyard pad | Existing 17.5 m civic disc, unchanged |
| Reservation | Existing 42 m church clearance, unchanged |

The OSM church way 315181529 is offset from the heritage datum. Its facade midpoint is about 50 m from the origin and about 10 m from the plaza coordinate. The model was **not** moved onto that OSM centroid. Moving it would change the established landmark position and the plaza relationship already used by the scene.

## Estimated dimensions

All figures below are **estimates**.

| Element | Estimate | Basis |
| --- | --- | --- |
| Facade / nave width | 16.0 m | OSM south facade edge measures 15.9 m |
| Modeled nave length | 36.0 m | Shortened from the 76.4 m OSM compound so the landmark stays at the heritage datum and the stairs clear the plaza disk |
| OSM compound length | 76.4 m | Oriented OSM footprint, including stepped rear and side volumes |
| OSM compound width | 29.9 m | Oriented OSM footprint |
| Nave wall height | 10.6 m | Photo proportion against the main door and two facade storeys |
| Pediment peak above terrace | 14.7 m | Photo proportion of the triangular gable |
| Tower width | 6.35 m | Photo proportion against the facade |
| Tower shaft | 22.6 m | Four photographed storeys plus cornices |
| Tower dome and cross | about 27.5 m to the cross | Photo proportion; dome and cross are verified, exact height is not surveyed |
| Convent mass | 10.6 × 25.5 × 7.35 m | Left two-storey wing visible in facade photographs; Wikipedia 1922 convent |
| Terrace height | 1.15 m | Raised churchyard and stairs visible in facade photographs |

The 36 m nave is a scene-fit estimate, not a claim that the real nave is 36 m long. The OSM compound is longer. A full 76 m church centered on the heritage datum would run into the plaza.

No published survey dimensions for the present 1748 church were found. CCP encyclopedia measurements for other churches were not applied.

## Architectural modeling decisions

The model follows the photographed building rather than a generic Spanish colonial church.

Verified and modeled:

- Long nave with a triangular pediment
- Right-hand four-storey bell tower with arched openings, dome, and cross
- Left convent / parish wing as a restrained two-storey mass
- Central arched entrance and the photographed facade window rhythm
- Paired facade columns, cornices, oculi, and niche recesses without figures
- Raised terrace and central stair
- Red metal nave roof
- Dark masonry side walls, following the right-side photograph
- Cruciform crossing with a simplified drum and red dome
- Separate materials for plaster, trim, brick, roof, openings, wood, plinth, and convent

Intentionally omitted:

- Statues, niche figures, cherubs, escutcheons, and other sculpture
- Marker inscription and other lettering
- Courtyard lamps, railings, and devotional-park structures
- Interior retablo and nave arcade
- Unverified rear hall, museum, and gate architecture

Mobile geometry keeps the nave, pediment, tower, dome, convent, roof, and principal openings. It drops some trim, convent windows, and column segments.

The church is merged by material, about ten draw calls on desktop.

## Screenshots

Before, Stage 3.1.1 church:

- `docs/stage3.2/before/church-overview-1440x900.png`
- `docs/stage3.2/before/church-poblacion-1440x900.png`
- `docs/stage3.2/before/church-facade-1440x900.png`
- `docs/stage3.2/before/church-side-1440x900.png`
- `docs/stage3.2/before/church-mobile-390x844.png`

After:

- `docs/stage3.2/after/church-overview-1440x900.png`
- `docs/stage3.2/after/church-poblacion-1440x900.png`
- `docs/stage3.2/after/church-facade-1440x900.png`
- `docs/stage3.2/after/church-side-1440x900.png`
- `docs/stage3.2/after/church-mobile-390x844.png`

Overview, Poblacion, and mobile shots use the existing scene cameras. Facade and side shots are screenshot-only.

Facade camera, after:

- position `[52.89, 48.79, 18.83]`
- target `[7.22, 46.29, 1.00]`
- fov `42`

This camera was raised and pulled back from the before facade camera so the tower dome and cross stay in frame. Scene navigation cameras were not changed.

Side camera:

- position `[28.66, 50.79, -35.48]`
- target `[2.75, 42.79, 1.20]`
- fov `46`

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before figures are the Stage 3.1.1 scene under the same capture conditions.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.4 | 60.1 | 206 | 203 | 1,712,117 | 1,724,321 |
| 1440 × 900 | Poblacion | 60.1 | 60.3 | 103 | 100 | 1,709,087 | 1,721,291 |
| 390 × 844 | Poblacion mobile | 60.2 | 60.2 | 174 | 65 | 468,796 | 467,624 |

Desktop triangle count rose by about 12,000 because of the church mesh. Draw calls fell slightly because the new church is merged by material. Mobile draw calls are lower because this measurement used the Heritage / Poblacion scene rather than the Town overview used in Stage 3.1.1.

## Verification

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/` with 427 pages
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Church pin navigation still worked
- Banahaw and Coast scenes still rendered
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains
- Church is grounded on the existing terrain and faces the plaza
- Plaza and neighboring simplified landmarks remain in place

## Known limitations

- The model is a reference-based visualization, not a measured reconstruction.
- The heritage datum and the OSM church footprint are offset. The landmark stays on the datum.
- Modeled nave length is shorter than the OSM compound.
- Facade sculpture, inscriptions, and courtyard figures are omitted.
- Left-side and rear elevations are incompletely photographed.
- Tower octagonal stages, crossing drum, and convent are simplified.
- Side-wall brick color is an estimate from one clear right-side photograph.
- No claim is made that every opening, cornice, or dimension is surveyed.

Stage 3.3 and the other heritage buildings were not started.
