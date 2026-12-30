# Stage 3.1 — Sariaya Poblacion urban layout and building massing

Stage 3.1 adds a geographically grounded street network and basic building volumes for Sariaya Poblacion. It does not model detailed heritage architecture, change Mount Banahaw or Tayabas Bay, or add cameras, routes, or interaction systems.

The shared terrain, world scale, geographic projection, landmark coordinates, hotspot positions, and scene navigation are unchanged.

## Files

Added:

- `src/data/poblacionOsm.json`
- `src/data/poblacionBarangays.json`
- `src/data/poblacionLayout.ts`
- `src/components/journey/poblacionMassing.ts`
- `docs/stage3.1-poblacion-layout.md`
- `docs/stage3.1/` screenshots and measurement files

Modified:

- `src/components/journey/PoblacionEnvironment.tsx`
- `src/components/journey/JourneyEnvironment.tsx`

Removed: none.

## Geographic data sources

| Layer | Source | Role in Stage 3.1 |
| --- | --- | --- |
| Coordinate origin and projection | `src/data/journeyWorld.ts`, `src/data/heritage.ts` | Church datum and existing `geoToWorld` / `localToWorld` transform |
| Poblacion boundary | `public/geo/sariaya-barangays.geojson`, Barangays 1–6 | Town extent and density context |
| Regional roads | `src/data/sariayaGeo.json` | Maharlika / General Luna, Eco-Tourism Road, coastal access, Lutucan–Guisguis, Castañas local roads, Mabini Extension |
| Town streets | OpenStreetMap Overpass extract, 30 December 2026, ODbL | Denser alignments for the existing named streets plus other mapped Poblacion streets |
| Building footprints | Same OSM extract | Primary massing source |
| Landmark positions | `src/data/heritage.ts`, `GEO_REFERENCES.market` | Unmoved church, plaza, Enriquez House, Old Municipal Hall, Gala-Rodriguez House, Villa Sariaya, and market |
| Terrain | Existing DEM field in `journeyWorld.ts` | Road draping and building grounding |

The project street table in `sariayaGeo.json` still holds the Stage 1.1 alignments. Those town polylines are coarse: most named streets have only two or three vertices. Stage 3.1 keeps that file unchanged and draws the town street mesh from the denser OSM ways.

## Coordinate transformation

Placement uses the existing project transform. No parallel coordinate system was added.

1. WGS84 `(lat, lng)` is converted to local meters east/north of the church datum `(13.9636, 121.5235)`.
2. Local meters are projected with `localToWorld`: 1:1 inside the 330 m core, then the documented 650 m transition to regional scale `0.07`.
3. World axes remain `+X` east, `+Y` up, `+Z` south.
4. Buildings and roads are grounded with `terrainHeight(x, z)`.

Inside the Poblacion core this remains meter-scale. Outside the core, footprints and street widths follow the existing compression.

## Poblacion boundary

The six urban barangays are Barangay 1 through Barangay 6. Their published polygons are coarse, with 5–8 vertices each. Stage 3.1 treats a point as in-town when it falls inside one of those polygons or within 140 m of the union. That buffer keeps mapped fringe buildings that sit just outside the simplified rings.

The existing terrain `town` mask is still the visual shelf. Buildings and infill also require that mask so volumes stay on the graded Poblacion ground.

## Road coverage

Regional roads outside the town mesh are unchanged:

- Maharlika Highway / General Luna Street
- Quezon Eco-Tourism Road
- Coastal access
- Lutucan–Guisguis
- Castañas local roads
- Mabini Extension

Town streets are rebuilt from OSM ways in the extract. Primary ways named Maharlika Highway or General Luna Street are omitted from the town mesh so they are not drawn twice. Mabini Extension remains on the existing regional ribbon.

The OSM extract contains 295 drivable ways. After skipping primary duplicates and Mabini Extension, 283 town street paths are rendered. Named streets already in the project, including Rizal, Mabini, Quezon Avenue, Bonifacio, Gomez, and the other Stage 1.1 names, are present in OSM and now follow the mapped node geometry.

Additional OSM residential and tertiary streets inside the extract are included because they are mapped, not invented. Footways, steps, and paths are omitted.

Road ribbons still drape on the terrain with the existing lift and scale-aware width rules. Town residential streets use `SCALE.road.street` (7 m). Service ways use `SCALE.road.lane`. Tertiary streets are slightly wider than the residential street width.

## Building footprint coverage

The OSM extract contains 568 building relations/ways in and around the Poblacion bounding box.

Desktop placement:

| Set | Count |
| --- | --- |
| OSM footprints rendered | 513 |
| OSM footprints reserved or overlapping landmarks | 11 |
| OSM footprints outside the town extent | 39 |
| OSM footprints skipped as tiny, small roofs, or shore | 5 |
| Derived gap-fill volumes | 380 |
| Total massing volumes | 893 |

OSM footprints rendered by barangay:

| Area | OSM buildings |
| --- | --- |
| Barangay 1 | 6 |
| Barangay 2 | 130 |
| Barangay 3 | 80 |
| Barangay 4 | 139 |
| Barangay 5 | 12 |
| Barangay 6 | 21 |
| Fringe within 140 m of the six polygons | 125 |

Barangays 2, 3, and 4 have usable OSM coverage. Barangays 1, 5, and 6 do not. Those gaps are filled with derived street-front lots. Derived volumes are **approximations**. They are not surveyed footprints and should not be described as geographically accurate building outlines.

Mobile reduces tiny OSM footprints and derived infill: 495 OSM volumes and 150 derived volumes.

## Building counts by category

Desktop:

| Category | OSM | Derived | Total |
| --- | --- | --- | --- |
| Residential | 370 | 348 | 718 |
| Commercial | 87 | 32 | 119 |
| Institutional / public | 56 | 0 | 56 |
| Heritage landmarks | reserved existing meshes | — | 6 landmark sites plus plaza and market |

Classification uses OSM tags where present (`school`, `church`, `civic`, `commercial`, `retail`, shop/amenity tags). Untagged buildings near General Luna with a larger footprint are treated as commercial. Large untagged footprints are treated as institutional. Remaining volumes are residential.

Massing is intentionally simple:

- Residential: one or two storeys, varied footprint, low hipped roof
- Commercial: taller street volumes, flat muted roof
- Institutional: larger, taller volumes, flat roof

No windows, doors, balconies, or heritage detailing were added.

## Landmark reservation areas

Existing landmark meshes stay in place. Generic massing is kept out of these world-space radii:

| Landmark | Radius |
| --- | --- |
| Saint Francis of Assisi Church | 42 m |
| Town plaza | 24 m |
| Enriquez House | 20 m |
| Old Municipal Hall | 28 m |
| Gala-Rodriguez House | 24 m |
| Villa Sariaya | 22 m |
| Public market | 26 m |

Named OSM footprints for the church, Enriquez House, and municipal hall are skipped. The Gala-Rodriguez coordinate still sits on an unnamed OSM house; that volume is reserved rather than replaced. The nearest OSM name to Villa Sariaya remains the unverified “Arguelles Ancestral House”; Villa Sariaya keeps its existing mesh and reservation. The market has no OSM footprint at the recorded coordinate, so the existing market massing is retained.

Landmark coordinates in `heritage.ts` were not moved.

## Missing or approximated data

- OSM building coverage is incomplete, especially in Barangays 1, 5, and 6.
- Derived lots are placed on mapped street frontages with setbacks. Their footprints, heights, and roof forms are visual estimates.
- Most OSM buildings are tagged only `building=yes`. Category is inferred.
- Building heights are massing estimates, not measured eaves or ridge heights.
- The six barangay polygons are simplified administrative outlines, not a cadastral town boundary.
- Stage 1.1 street polylines remain in `sariayaGeo.json` but are no longer the town street mesh.
- The public market footprint is still the existing project massing, not an OSM outline.
- Regional compression still applies to fringe streets and buildings outside the 1:1 core.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before figures are the Stage 2.2.1 Town scene under the same capture conditions.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.3 | 60.4 | 206 | 204 | 1,693,128 | 1,702,151 |
| 1440 × 900 | Poblacion | — | 60.1 | — | 101 | — | 1,699,121 |
| 390 × 844 | Town overview | 60.2 | 60.5 | 172 | 172 | 447,860 | 460,602 |

Building walls and roofs are merged into two meshes with shared Lambert materials and vertex colors. Town massing does not cast shadows. Repeated house instances from the previous procedural layout were removed. Draw calls did not increase.

## Verification

Required views:

1. Town overview: `docs/stage3.1/after/after-overview-1440x900.png`
2. Poblacion closer view: `docs/stage3.1/after/after-poblacion-1440x900.png`
3. Central landmark area: `docs/stage3.1/after/after-landmarks-1440x900.png`
4. Street-level town view: `docs/stage3.1/after/after-street-1440x900.png`
5. Mobile Town overview: `docs/stage3.1/after/after-overview-390x844.png`

Before comparisons:

- `docs/stage3.1/before/before-overview-1440x900.png`
- `docs/stage3.1/before/before-poblacion-1440x900.png`
- `docs/stage3.1/before/before-landmarks-1440x900.png`
- `docs/stage3.1/before/before-street-1440x900.png`
- `docs/stage3.1/before/before-overview-390x844.png`

The street-level camera is screenshot-only. Scene navigation cameras were not changed.

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Heritage navigation still worked
- Banahaw and Coast scenes still rendered
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains

## Known limitations

- Derived buildings are approximate gap-fill, not mapped footprints.
- OSM coverage is uneven across the six Poblacion barangays.
- Massing is low-poly and untextured beyond flat color. It is not architecture.
- Some commercial frontage along General Luna is inferred where OSM footprints are missing.
- Landmark models remain the existing Stage 1 meshes, reserved for later detailed work.
- The closer Poblacion camera still shows open civic ground around the church and plaza because those landmark reservations are kept clear.
- No claim is made that every building outline is geographically accurate.

Stage 3.2 and detailed architecture were not started.
