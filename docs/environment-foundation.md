# Sariaya 3D environment foundation

Stage 1.1 geographical refinement of the interactive Town Journey on the homepage.

## Coordinate system

| Axis | Meaning |
| --- | --- |
| +X | East |
| +Y | Up |
| +Z | South (toward Tayabas Bay) |

- Origin `(0, *, 0)` is the church datum used by the heritage map (`churchCenter`, 13.9636° N, 121.5235° E).
- `y = 0` is sea level (`SEA_LEVEL`).

## Scale

Built content is authored in meters: **1 world unit = 1 meter** (`src/data/worldScale.ts`).
Use `meters(n)` and the `SCALE` table for new buildings, vehicles, vegetation, and roads.

Geography uses the same 1:1 scale inside a 330 m core. That core is centered 200 m east and 40 m south of the church.
Beyond the core, a smooth 650 m transition reduces the scale to 0.07 units per geographic meter.
Elevation is `meters × 0.07 × 2.3`.

The adjustable values remain in `LAYOUT` (`src/data/journeyWorld.ts`). Stage 1.1 did not change `coreRadiusM`, `transitionM`, `regionalScale`, or `verticalExaggeration`.

### Transformation

Let `C` be the core center, `R = 330`, `T = 650`, and `S = 0.07`.
For a geographic point `P`, `r = |P − C|`.

```
s(r) = 1                                          if r ≤ R
s(r) = exp(u(r) · ln S)                           if R < r < R+T
s(r) = S                                          if r ≥ R+T

u(r) = t² (3 − 2t),   t = (r − R) / T
w(r) = ∫₀ʳ s(ρ) dρ
world(P) = C + (P − C) · (w(r) / r)
```

`s(r)` is continuous, and `w(r)` is C¹, so the scale does not jump.
Bearings from the core center stay true.
Inside the core, `w(r) = r`.
Outside the core, radial scale is `s(r)` while tangential scale is `w(r)/r`.
Because the core itself is uncompressed, `w(r)/r` stays above `S` for finite `r`.
Distant features therefore keep a slightly larger sideways scale than radial scale.
That is a documented compression effect. Landmark order around the core is preserved.

Audit results:

- No discontinuity in `s(r)` or `w(r)`.
- No landmark swaps: Banahaw stays north, the Poblacion stays inland, Castañas stays on the bay.
- The 1:1 core does not cover the whole Poblacion. Streets that leave the core now continue, with width following the local scale.

Geographic placement is always done through `geoToWorld(lat, lng)` or `localToWorld(east, north)`.
Ground objects with `terrainHeight(x, z)`.

Existing landmark and vehicle meshes use the single `LEGACY_MODEL_SCALE` (2×).

### Reference dimensions (world units = meters)

- Residence: 8 × 7 footprint, 3.2 per storey
- Storey: 3
- Market / commerce: 24 × 16 × 6
- Heritage house: about 18 × 14 × 12
- Church nave: about 18 × 30 × 18
- Highway width: 14; regional road: 10; street: 7; lane: 3.5
- Coconut palm: 11 tall; tree: 9 tall
- Jeepney: 6.6 long; boat: 6 long

Outside the core, roads narrow with the local scale down to 60–65% of their width so they remain readable.

## Terrain

- One continuous `Terrain` mesh covers mountain, town, and coast.
- Detailed region: x and z from −1800 to 1800.
- Full mesh: −7000 to 7000, with sparse outer rings that fade into fog.
- The cached field now extends 900 units beyond the detailed region so water tint and placements stay aligned farther out.
- Mesh vertices sample the exact terrain function, so the field boundary cannot draw a seam.
- Height range: −12 (seabed) to about 350 (Banahaw rim).
- Town ground: about y = 32, from the DEM / PhilAtlas town elevation, not from the Wikipedia 139 m figure.
- Desktop 340 grid segments, tablet 240, mobile 220. Segment counts were not increased.

| Zone | Center (x, z) | Approx. extent |
| --- | --- | --- |
| Mountain | (−200, −1260) | 1544 × 1269 |
| Town | (250, 50) | 1074 × 910 |
| Coastal | (479, 1264) | 1706 × 880 |

The previous detail elevation grid started at north = 0, which left the church on the southern edge and forced the town and coast onto the 500 m regional grid.
The detail grid now covers east −12500 to 8500 and north −14000 to 17000 at about 175–258 m spacing.
Town grading is weaker and wider, so the Poblacion shelf meets the surrounding DEM more gradually.
The outer rim fade now starts near the mesh edge, so the visible mountain and coastal plain stay geographic.

## Elevation verification

The website still lists **139 m**. That value was not replaced.

| Source | Value | Reference point | Notes |
| --- | --- | --- | --- |
| Wikipedia / Wikidata | 139 m | Municipality; Wikidata coordinates 13°58′ N, 121°32′ E | Wikidata elevation statement has no reference. Those coordinates sample at about 226 m in SRTM, so 139 m is not the elevation of the published point. |
| PhilAtlas municipal center | 201.3 m | 13.9629° N, 121.5243° E | Estimated elevation at the municipal center. |
| PhilAtlas Poblacion barangays 1–6 | 187.2–214.4 m | Barangay reference points | Matches the DEM. |
| Project church datum | 13.9636° N, 121.5235° E | SRTM / Mapzen / Open-Elevation ≈ 205–207 m | Same order as PhilAtlas. |
| Project sampled grid | ≈ 203 m | Church / town center | AWS Terrain Tiles, primarily SRTM. |
| GeoNames | ≈ 171 m SRTM3 | 13.95° N, 121.50° E | Different reference point, southwest of the Poblacion. |
| Municipal website | “reaching elevations of 200 meters” | Town / rolling interior | Qualitative; coastal areas near sea level. |
| SRTM transect south of the church | 138 m | 13.9486° N, 121.5235° E | About 1.7 km south of the church. Close to 139 m, but not the town center. |

Verified town-center elevation for the 3D ground: **about 200–207 m**.
The 139 m figure remains the published website / Wikipedia value and is treated as a different, unverified municipal statistic.

## Coastline

The shoreline is OpenStreetMap `natural=coastline` geometry.
Stage 1.1 replaced the 53-point simplified span with 446 mapped points from about 13.731° N, 121.441° E to 13.932° N, 121.698° E.
The east end stops before the Lucena harbour turn so the land polygon stays valid.
Ends continue 12 km along the last mapped heading. No extra bends were invented.

`LAYOUT.beachWidthM = 300` geographic meters.
Outside the core that width compresses with the regional scale, to about 21 world units.
The beach band remains a readability exaggeration and stays adjustable.

## Roads

Mapped alignments:

- Maharlika Highway / General Luna Street: denser OSM path, still covering the previous east and west ends.
- Quezon Eco-Tourism Road: denser OSM path, with the previous southern and northern ends retained.
- Coastal access: OpenStreetMap tertiary alignment from Mabini Extension south through the Castañas approach to the Quezon Eco-Tourism Road. The previous path ended on the western shore and did not reach Castañas.
- Castañas local roads: mapped residential and depot-service ways from the Eco-Tourism Road to the fish landing and oil depot.
- Lutucan–Guisguis road: existing OSM path.
- Poblacion streets: existing OSM street network, including Mabini Extension.

Roads are no longer clipped at the 1:1 core or at the detailed-terrain edge.
Each ribbon is draped on the terrain with extra clearance outside the core so segments do not float or bury.

## Landmarks

Recorded coordinates in `heritage.ts` were not moved for composition.
Enriquez House and Villa Sariaya keep the existing few-meter street setbacks.

Orientation now uses each landmark’s geographic relationship:

- Church façade toward the plaza.
- Enriquez House toward Maharlika / General Luna.
- Old municipal hall, Gala-Rodriguez House, and Villa Sariaya toward the nearest mapped street.
- Plaza remains aligned with the town grid.

OSM footprints used as orientation evidence:

- Saint Francis of Assisi Parish Church, long axis 167.4° from north.
- Natalio Enriquez House, long axis 75.6°.
- Sariaya Municipal Hall, long axis 80.4°.
- Unnamed 16-node house 2.6 m from the Gala-Rodriguez coordinate, long axis 254.2°. Treated as the Gala footprint, not independently named in OSM.
- Nearest named OSM house to Villa Sariaya is “Arguelles Ancestral House”, 5.6 m away. That identity is unverified, so Villa orientation uses the nearest street rather than that name.

## Pins

The eight hotspot coordinates are unchanged.
Overview labels are camera-facing DOM buttons.
When projected pins overlap, the buttons offset in screen space and a leader line returns to a small anchor at the true geographic projection.
The 3D markers stay on the original world positions.

## Geographic references

- Barangay coordinates and elevations: `src/data/barangayFacts.json`
- Heritage sites: `src/data/heritage.ts`
- Poblacion footprint (six barangays): `public/geo/sariaya-barangays.geojson`
- Mount Banahaw summit 14.0675° N, 121.4925° E and San Cristobal: Wikipedia
- Banahaw de Lucban, coastline, roads, streets, and public market: © OpenStreetMap contributors (ODbL)
- Elevation: AWS Open Data Terrain Tiles (Mapzen Terrarium, primarily SRTM), checked against OpenTopoData SRTM/ASTER/Mapzen and Open-Elevation
- Town elevation comparison: PhilAtlas, Wikipedia, Wikidata, GeoNames, municipal About page

`src/data/sariayaGeo.json` stores the sampled elevation, coastline, and road alignments.

### Assumptions and unresolved uncertainties

- Regional distances are compressed. The layout is a visualization, not a survey.
- Wikipedia / Wikidata 139 m remains unverified as a town-center elevation.
- Fine gullies and rolling contours are procedural noise over the elevation reference.
- Stage 2 adds a Banahaw massif elevation grid sampled from the same Terrarium source at zoom 12. Town and coast stay on the Stage 1.1 grids. Mountain gullies and ridge accents follow the DEM gradient; they are visual resolution, not a survey.
- The Poblacion is graded into a gentle shelf.
- The beach band is widened for readability.
- Coastline outside the mapped span continues a short distance along its last heading.
- Villa Sariaya’s OSM neighbour name is unverified.
- Gala-Rodriguez House is not named on the nearest OSM footprint.
- Generic houses and vegetation are illustrative placements.
- Banahaw summit elevation 2,167 m is the project / Wikipedia figure; the sampled DEM peak is lower because the grid is averaged.
- Generic mountain trees and canopy clumps are illustrative. They are not a species or elevation-band survey.
- Stage 2.1 replaces the single spherical mountain-tree crown with four generic reusable silhouettes. Placement still uses elevation, slope, and noise masks. No species or elevation-band survey is implied.
- Stage 2.2 refines those four silhouettes, forest zoning, and mountain material blending. DEM sampling, world scale, and the shared terrain mesh are unchanged. No species or elevation-band survey is implied.
- Stage 2.2.1 polishes those silhouettes: canopy clumps gain stems, trunk and crown scale stay aligned, and mountain soil and rock receive restrained variation. Placement coordinates, DEM sampling, and cameras are unchanged.
- Mountain tree height is exaggerated for readability on the compressed regional scale.

## Cameras

`src/data/cameraTargets.ts` defines `overview`, `banahaw`, `poblacion`, and `tayabasBay`.
Each has an anchor, camera offset, look-at offset, field of view, a wide-screen shift, and a portrait framing.
Near and far planes are 2 and 16000.

Stage 1.1 framing:

- Overview keeps the mountain–town–coast relationship.
- Banahaw keeps the massif, neighboring ridges, and foothills in frame, with portrait clearance for the story card.
- Stage 2.1 moved the Banahaw camera closer so vegetation and slope detail read more clearly, while keeping neighboring ridges and the story card in frame. The Town overview camera is unchanged.
- Stage 2.2 keeps the Town overview camera and the Banahaw scene camera. Close-up verification cameras are screenshot-only.
- Stage 2.2.1 keeps the Town overview camera and the Banahaw scene camera. Close-up verification cameras remain screenshot-only.
- Poblacion is pulled back so the street grid remains visible.
- Tayabas Bay is higher and farther offshore so the mapped shoreline reads as a coast.
- Portrait offsets were added for Banahaw, Poblacion, and Tayabas Bay.

## Lighting and materials

`LIGHTING` in `src/components/journey/EnvironmentLighting.tsx`:

- Directional sun from the southwest, intensity 2.5
- Hemisphere light 1.12 and ambient 0.1
- Shadows are limited to the town zone; the terrain only receives them
- Linear fog from 1900 to 8600 units, matched to the sky horizon
- Terrain shading adds light elevation cooling, mountain slope shading, and distance haze on the mountain

Base colors live in `src/components/journey/environmentPalette.ts`.
