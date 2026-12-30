# Stage 3.1.1 — Urban massing and town character refinement

Stage 3.1.1 refines the Stage 3.1 Poblacion massing so the town begins to read as a Philippine municipal center rather than a uniform low-poly planning model. It does not remodel heritage landmarks, change Mount Banahaw or Tayabas Bay, or add cameras, routes, or interaction systems.

The shared terrain, world scale, geographic projection, OSM road alignments, OSM building footprint coordinates, landmark coordinates, hotspot positions, and scene navigation are unchanged.

## Files

Added:

- `docs/stage3.1.1-urban-refinement.md`
- `docs/stage3.1.1/` screenshots and measurement files

Modified:

- `src/data/poblacionLayout.ts`
- `src/components/journey/poblacionMassing.ts`
- `src/components/journey/PoblacionEnvironment.tsx`

Removed: none.

`src/data/poblacionOsm.json`, `src/data/poblacionBarangays.json`, `src/data/journeyWorld.ts`, `src/data/cameraTargets.ts`, and `src/data/heritage.ts` were not changed.

## Geographic foundation

Placement still uses the existing project transform.

1. WGS84 `(lat, lng)` converts to local meters east/north of the church datum `(13.9636, 121.5235)`.
2. Local meters project with `localToWorld`: 1:1 inside the 330 m core, then the documented 650 m transition to regional scale `0.07`.
3. World axes remain `+X` east, `+Y` up, `+Z` south.
4. Buildings and roads remain grounded with `terrainHeight(x, z)`.

OSM footprints keep their Stage 3.1 world rings. Visual variation comes from height, roof form, overhang, color, and derived-lot proportions. Actual OSM outlines were not stretched or rotated to invent variety.

Derived gap-fill volumes remain **approximations**. They are not surveyed footprints and should not be described as geographically accurate building outlines.

## Data sources

| Layer | Source | Role in Stage 3.1.1 |
| --- | --- | --- |
| Coordinate origin and projection | `src/data/journeyWorld.ts`, `src/data/heritage.ts` | Unchanged church datum and `geoToWorld` / `localToWorld` transform |
| Poblacion boundary | `public/geo/sariaya-barangays.geojson`, Barangays 1–6 | Unchanged town extent |
| Town streets | Stage 3.1 OSM extract, ODbL | Same 283 rendered town ways; widths and visual edges refined |
| Building footprints | Same OSM extract | Same 513 desktop OSM volumes; massing attributes refined |
| Landmark positions | `src/data/heritage.ts`, `GEO_REFERENCES.market` | Unmoved church, plaza, Enriquez House, Old Municipal Hall, Gala-Rodriguez House, Villa Sariaya, and market |
| Terrain | Existing DEM field in `journeyWorld.ts` | Unchanged road draping and building grounding |

No new geographic dataset was introduced.

## Building massing

Desktop placement counts are unchanged from Stage 3.1:

| Set | Count |
| --- | --- |
| OSM footprints rendered | 513 |
| OSM footprints reserved or overlapping landmarks | 11 |
| OSM footprints outside the town extent | 39 |
| Derived gap-fill volumes | 380 |
| Total massing volumes | 893 |

Mobile remains 495 OSM volumes and 150 derived volumes.

Desktop category counts after the derived-lot refresh:

| Category | OSM | Derived | Total |
| --- | --- | --- | --- |
| Residential | 370 | 345 | 715 |
| Commercial | 87 | 35 | 122 |
| Institutional / public | 56 | 0 | 56 |

Classification rules are the same as Stage 3.1. The small shift between residential and commercial derived lots comes from shop-house proportions and General Luna frontage, not from new OSM tags.

Each volume now carries controlled variation in:

- Wall height
- Roof height and pitch
- Roof overhang
- Roof form
- Wall and roof color
- Derived width, depth, and street setback

Residential buildings remain one or two storeys, with fewer two-storey volumes toward the fringe. Commercial volumes are taller and cooler in wall color. Institutional volumes stay larger and flatter. Heights near the church are capped so the parish church remains the visual anchor.

No windows, doors, balconies, interiors, or heritage detailing were added. No historical or architectural style was assigned to generic massing.

## Roof silhouettes

Roof forms are visual massing estimates. The OSM extract does not carry usable `roof:shape` tags for this stage.

Desktop roof-form counts:

| Form | Count |
| --- | --- |
| Hip | 284 |
| Low-pitched | 215 |
| Gable | 182 |
| Flat concrete | 179 |
| Simple commercial shed | 33 |

Near-rectangular footprints use oriented hip, gable, low, or shed roofs. Irregular OSM rings use a restrained inset hip or a flat cap. Courtyard footprints with holes stay flat. Gable ends use the wall color. Flat roofs receive a shallow parapet on desktop and tablet.

Roof colors stay muted: terracotta and weathered metal for houses, concrete gray and dull metal for shops, and darker concrete for institutional volumes.

## Street environment

OSM centerlines are unchanged. Visual widths were reduced so town streets no longer dominate the street-level view:

| Class | Stage 3.1 visual width | Stage 3.1.1 visual width |
| --- | --- | --- |
| Maharlika / General Luna in the town mesh | 14 m | 11.4 m |
| Secondary / tertiary / named civic streets | 7–8.2 m | 6.5 m |
| Residential streets | 7 m | 5.6 m |
| Service ways | 3.5 m | 3.3 m |

Road surfaces are lighter and closer in value to the town ground. A pale edge strip is drawn beside town streets and the town stretch of Maharlika. These edges are **stylized pedestrian margins** for the model. They are not surveyed sidewalks and should not be documented as existing infrastructure.

Service ways have no edge strip. Regional roads outside the town shelf keep their earlier alignments.

## Civic and heritage area

Landmark coordinates and Stage 3.1 reservation radii are unchanged:

| Landmark | Radius |
| --- | --- |
| Saint Francis of Assisi Church | 42 m |
| Town plaza | 24 m |
| Enriquez House | 20 m |
| Old Municipal Hall | 28 m |
| Gala-Rodriguez House | 24 m |
| Villa Sariaya | 22 m |
| Public market | 26 m |

Existing landmark meshes were not remodeled. Generic massing remains outside those clearances.

The plaza now sits on a larger muted paved apron, and a smaller churchyard pad sits around the church. These pads are stylized civic ground so the reserved open space reads as a public center rather than an empty hole. They are not a cadastral survey of plaza or churchyard paving.

Surrounding massing stays lower and quieter than the church. The public market keeps its existing Stage 1 volume.

## Density transitions

OSM buildings remain the primary density source. Derived lots still appear only on mapped street frontages where OSM coverage is sparse, mainly Barangays 1, 5, and 6.

Derived keep-rates now fall more gradually with distance from the town center, and fringe lots are smaller, lower, and more often single-storey. Open fields, roads, and terrain were not filled with arbitrary houses.

The overview still reads as a compact town shelf because the existing terrain `town` mask is oval and was not changed.

## Materials and level of detail

Walls and roofs remain two merged meshes with shared Lambert materials and vertex colors. Town massing still does not cast shadows.

At overview distance the town reads as a mixed roof cluster rather than identical beige boxes. At the closer Poblacion view, footprints and roof silhouettes are distinguishable. At street level, lighter roads, edge strips, varied wall heights, and pitched roofs are visible. The street camera still looks along General Luna, so nearby commercial walls remain large and simple.

Mobile keeps the reduced OSM and derived counts, skips parapets, and shortens overhangs.

## Missing or approximated data

- OSM building coverage remains incomplete, especially in Barangays 1, 5, and 6.
- Derived lots, heights, roof forms, and setbacks are visual estimates.
- Most OSM buildings are tagged only `building=yes`. Category is inferred.
- Roof forms are not taken from surveyed roof evidence.
- Sidewalk-like edges and civic pads are stylized model treatments.
- Building heights are massing estimates, not measured eaves or ridge heights.
- The six barangay polygons remain simplified administrative outlines.
- The public market footprint is still the existing project massing, not an OSM outline.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before figures are the Stage 3.1 Town scene under the same capture conditions.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.4 | 60.4 | 204 | 206 | 1,702,151 | 1,712,117 |
| 1440 × 900 | Poblacion | 60.1 | 60.1 | 101 | 103 | 1,699,121 | 1,709,087 |
| 390 × 844 | Town overview | 60.5 | 60.2 | 172 | 174 | 460,602 | 468,796 |

The two extra draw calls are the merged sidewalk edges and civic pads. Triangle counts rose modestly because of gable, hip, and parapet faces. Frame rate stayed at the display limit.

## Verification

Required views, using the Stage 3.1 camera positions:

1. Town overview: `docs/stage3.1.1/after/after-overview-1440x900.png`
2. Poblacion closer view: `docs/stage3.1.1/after/after-poblacion-1440x900.png`
3. Central landmark area: `docs/stage3.1.1/after/after-landmarks-1440x900.png`
4. Street-level town view: `docs/stage3.1.1/after/after-street-1440x900.png`
5. Mobile Town overview: `docs/stage3.1.1/after/after-overview-390x844.png`

Before comparisons, copied from the Stage 3.1 after shots:

- `docs/stage3.1.1/before/before-overview-1440x900.png`
- `docs/stage3.1.1/before/before-poblacion-1440x900.png`
- `docs/stage3.1.1/before/before-landmarks-1440x900.png`
- `docs/stage3.1.1/before/before-street-1440x900.png`
- `docs/stage3.1.1/before/before-overview-390x844.png`

The street-level camera is screenshot-only: `position [-24, 41.5, 80]`, `target [150, 35, 28]`, `fov 52`. Scene navigation cameras were not changed.

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Heritage pin navigation still worked
- Banahaw and Coast scenes still rendered
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains

## Known limitations

- Derived buildings remain approximate gap-fill, not mapped footprints.
- OSM coverage is still uneven across the six Poblacion barangays.
- Massing is low-poly and untextured beyond flat color. It is not architecture.
- Some commercial frontage along General Luna is still inferred where OSM footprints are missing.
- Landmark models remain the existing Stage 1 meshes, reserved for later detailed work.
- Civic paving and street-edge strips are visual aids, not surveyed surfaces.
- The overview town shelf remains compact because the terrain town mask was preserved.
- No claim is made that every building outline, roof, or street edge is geographically accurate.

Stage 3.2 and detailed heritage architecture were not started.
