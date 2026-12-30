# Stage 3.3 — Enriquez House reference audit and 3D modeling

Stage 3.3 replaces the simplified Governor Natalio Enriquez House landmark with a reference-based architectural visualization. It does not remodel the church, plaza, Mount Banahaw, coast, Gala-Rodriguez House, or the other heritage buildings.

The house remains at the existing landmark origin. Facade yaw still faces Maharlika / General Luna. Landmark coordinates, `localToWorld`, world scale, hotspot behavior, plaza, roads, neighboring landmarks, and scene navigation are unchanged.

Reference evidence is recorded in `docs/stage3.3-enriquez/reference-audit.md`.

## Files

Modified:

- `src/components/journey/HeritageLandmarks.tsx`
- `src/data/journeyAssets.ts`

Added:

- `src/components/journey/EnriquezHouse.tsx`
- `src/components/journey/enriquez/enriquezDimensions.ts`
- `src/components/journey/enriquez/buildEnriquezGeometry.ts`
- `docs/stage3.3-enriquez/reference-audit.md`
- `docs/stage3.3-enriquez/references/` inspection copies of licensed Commons photographs
- `docs/stage3.3/` before and after screenshots and the static-export check
- `docs/stage3.3-enriquez-house.md`

`src/data/heritage.ts`, `src/data/journeyWorld.ts`, `src/data/cameraTargets.ts`, `src/data/journey.ts`, `src/components/journey/JourneyHotspots.tsx`, the church model, and the other landmark meshes were not changed.

## Existing landmark, inspected before remodeling

The previous Enriquez House was a Stage 1 box assembly in `HeritageLandmarks.tsx`:

- Main box `8.6 × 6.2 × 7.2` legacy units, scaled by `LEGACY_MODEL_SCALE` 2
- Two cylinders with dark hemispherical caps
- A shallow porch slab and three flat shutter panels
- Placed at `WORLD.enriquez`, the heritage coordinate with the existing `(-1.5, -5)` street setback
- Faced Maharlika / General Luna with `facingStreet`
- Grounded at `terrainHeight - 0.4`

That mesh has been removed. The new house is authored in meters and placed with scale `1` at the same origin and facing.

The highlight ring radius changed from `6.2` legacy units to `12.4` meters so the ring keeps the same world size after the scale change.

## Placement

| Item | Value |
| --- | --- |
| Heritage coordinate | 13.963395° N, 121.524412° E, unchanged |
| World position | `WORLD.enriquez`, unchanged |
| Terrain height at the landmark | 32.58 |
| Orientation | Facade toward Maharlika / General Luna, unchanged rule |
| Modeled facade yaw | 15.89° |
| Hotspot | Existing Enriquez pin, unchanged |
| Reservation | Existing 20 m clearance, unchanged |

OSM way 315175898 is a 23.77 m by 17.00 m rectangle whose centroid is about 5.3 m from `WORLD.enriquez`. The model was **not** moved onto that centroid.

## Estimated dimensions

All figures below are **estimates**.

| Element | Estimate | Basis |
| --- | --- | --- |
| Facade width | 23.8 m | OSM long side, 23.77 m |
| Modeled depth envelope | 16.8 m | OSM short side, 17.00 m |
| Main body depth | 12.2 m | Recessed behind the projecting turrets and loggia |
| Plinth height | 0.74 m | Low raised base visible in garden photographs |
| Ground storey | 3.82 m | Photo proportion against the colonnade |
| Upper storey | 4.08 m | Photo proportion against the loggia arches |
| Turret plan | 5.9 × 6.15 m | Photo proportion against the facade width |
| Turret upper level | 3.45 m | Third-storey turret stage in facade photographs |
| Turret roof rise | 1.68 m | Tiled turret roof with a wide eave |
| Finial | 1.18 m | Photographed turret finials |
| Main roof rise | 2.08 m | Lower central tiled roof behind the loggia canopy |

No published survey dimensions were found. OSM is used only as footprint evidence.

## Architectural modeling decisions

The model follows the photographed house rather than a generic bahay-na-bato or a generic Art Deco mansion.

Verified and modeled:

- Two-storey body with twin front turrets
- Third-storey turret stage with arched openings
- Central five-arch loggia and curved balcony
- Ground-floor colonnade and central entrance recess
- Right-hand porte-cochere with paired columns
- Projecting shuttered oriels on the turret fronts
- Red tiled roofs, turret finials, and simplified central roof urns
- Weathered off-white walls and reddish-brown shutters
- Left ground-floor side colonnade
- Simple rear openings, because no straight-on rear photograph was found

The previous dark hemispheres were removed. Photographs show tiled turret roofs, not domes.

## Screenshots

Before and after shots use the same cameras.

Facade, left, right, three-quarter, and rear cameras are screenshot-only. Overview, Heritage, and mobile shots use the existing scene cameras.

Facade camera:

- position `[107.2785, 48.0840, 64.6484]`
- target `[94.6192, 40.7840, 18.3451]`
- fov `40`

Left-side camera:

- position `[54.1570, 46.7840, 27.7822]`
- target `[96.6131, 40.1840, 16.2180]`
- fov `40`

Right-side camera:

- position `[138.7954, 46.7840, 3.6920]`
- target `[96.6131, 40.1840, 16.2180]`
- fov `40`

Three-quarter camera:

- position `[135.1853, 49.0840, 42.1493]`
- target `[97.0237, 40.5840, 17.6607]`
- fov `38`

Rear camera:

- position `[88.2783, 47.5840, -27.6771]`
- target `[98.9473, 40.3840, 17.1132]`
- fov `40`

Before:

- `docs/stage3.3/before/enriquez-facade-1440x900.png`
- `docs/stage3.3/before/enriquez-left-1440x900.png`
- `docs/stage3.3/before/enriquez-right-1440x900.png`
- `docs/stage3.3/before/enriquez-threequarter-1440x900.png`
- `docs/stage3.3/before/enriquez-rear-1440x900.png`
- `docs/stage3.3/before/enriquez-overview-1440x900.png`
- `docs/stage3.3/before/enriquez-heritage-1440x900.png`
- `docs/stage3.3/before/enriquez-mobile-390x844.png`

After:

- `docs/stage3.3/after/enriquez-facade-1440x900.png`
- `docs/stage3.3/after/enriquez-left-1440x900.png`
- `docs/stage3.3/after/enriquez-right-1440x900.png`
- `docs/stage3.3/after/enriquez-threequarter-1440x900.png`
- `docs/stage3.3/after/enriquez-rear-1440x900.png`
- `docs/stage3.3/after/enriquez-overview-1440x900.png`
- `docs/stage3.3/after/enriquez-heritage-1440x900.png`
- `docs/stage3.3/after/enriquez-mobile-390x844.png`

The Heritage overview now shows the twin-turret silhouette at pin 3. The church at pin 1 is unchanged.

## Verification

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/` with 427 pages
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Heritage scene navigation still showed the five heritage pins
- Church pin navigation still worked
- Enriquez House pin navigation still worked
- Existing routes `/`, `/heritage.html`, `/history.html`, `/barangays.html`, `/culture.html`, `/explore.html`, `/community.html`, `/legislation.html`, and `/discover.html` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains

Desktop and mobile static-export renders were checked. Close review cameras were inspected for floating roofs, detached turrets, and ground contact. The house sits on its plinth. A neighboring OSM house remains close to the left side; the landmark was not moved to increase that clearance.

## Known limitations

- The model is a reference-based visualization, not a measured survey.
- Turret roofs are simplified tiled cones with wide eaves. The photographed roofs have a more curved front eave.
- Loggia carving, turned balusters, wrought-iron rails, and shutter louvers are simplified.
- The rear elevation is intentionally plain. Side photographs do not support a fully detailed rear.
- The original concrete fence, gate, and garden are documented but not modeled in this house-body stage.
- OSM footprint and heritage datum remain offset. The landmark was not moved.
- Style labels in the sources still disagree between Beaux-Arts and Art Deco. The model follows the photographs.

Stage 3.3 stops here. Gala-Rodriguez House and the other heritage landmarks were not started.
