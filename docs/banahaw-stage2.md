# Stage 2 — Mount Banahaw environment

Stage 2 develops the existing Mount Banahaw landscape on the approved Stage 1.1 foundation. It does not rebuild the town, coast, roads, or scale system.

## Implementation summary

The shared `Terrain` mesh remains the only landscape surface. A higher-resolution Banahaw elevation grid is blended into the existing DEM sampler. Mountain relief, materials, vegetation, lighting, and the Banahaw camera were refined on that surface.

Town elevation, coastline, roads, landmark coordinates, hotspot coordinates, and the Town overview camera are unchanged.

## Files

Added:

- `src/components/journey/JourneyPerfProbe.tsx`
- `docs/banahaw-stage2.md`
- `docs/stage2/` screenshots

Modified:

- `src/data/sariayaGeo.json`
- `src/data/journeyWorld.ts`
- `src/data/cameraTargets.ts`
- `src/components/journey/Terrain.tsx`
- `src/components/journey/InstancedVegetation.tsx`
- `src/components/journey/JourneyEnvironment.tsx`
- `src/components/journey/JourneyCanvas.tsx`
- `src/components/journey/environmentPalette.ts`
- `src/components/journey/journeyMaterials.ts`
- `src/components/journey/EnvironmentLighting.tsx`
- `src/components/journey/MountainZone.tsx`
- `docs/environment-foundation.md`

Removed: none.

## Terrain methodology and DEM usage

Existing grids remain:

- Region: 137², about 500 m spacing
- Detail: 121², about 175–258 m spacing

Stage 2 adds `elevation.banahaw`:

- Source: AWS Open Data Terrain Tiles, Mapzen Terrarium, primarily SRTM, zoom 12, bilinear sample
- Size 161²
- East −12000 to 2000 m, north 3500 to 17500 m
- About 87.5 m spacing
- Covers Banahaw, San Cristobal, Banahaw de Lucban, and the Sariaya south slopes
- Blended over 1400 m at the grid edge

The church sample remains about 204 m. Town ground remains about y = 32. The published Banahaw coordinate samples at about 2154 m in the new grid. The project still cites 2167 m.

The mountain is not treated as a cone. The DEM already contains a broad massif with neighboring peaks and shoulders, including San Cristobal to the west and Banahaw de Lucban to the northeast.

## Procedural terrain modifications and assumptions

The previous radial sine gullies around the summit were removed. Replacement relief is derived from the DEM gradient and curvature:

- Spur and drainage accents follow the local fall line
- Ridges are lifted slightly and valleys deepened slightly
- Amplitude depends on elevation and slope
- Summit and foothill transitions are calmed so the surface does not spike
- Town grading still suppresses relief on the Poblacion shelf

Documented exaggerations:

- Vertical scale remains `0.07 × 2.3`
- Procedural ridge and gully offsets are a few world units, used only to recover visual resolution lost to grid averaging
- No crater dimensions, lava features, summit structures, trails, or protected-area boundaries were added

## Vegetation distribution and instancing

Mountain vegetation uses instanced meshes only. Placement considers elevation, slope, clearing noise, town mask, and shoreline.

Zones:

- Foothills, about 180–560 m: clustered mixed trees, including the Sariaya south slopes that sit outside the original mountain box
- Middle slopes, about 480–1280 m: denser cover with irregular clearings
- Upper slopes, about 1080–1940 m: smaller trees, withheld from the steepest exposed ridges

Each tree varies height, crown width, trunk height, lean, and rotation. Separate instanced materials distinguish foothill, mid-slope, and montane canopies. Canopy clumps add forest mass without individual draw calls.

These are generic illustrative trees. No species is assigned to an elevation.

Desktop counts: 820 mountain trees and 420 canopy clumps. Tablet: 480 / 240. Mobile: 210 / 100. Coconut and town grass placement is unchanged.

## Materials and lighting

Terrain vertex colors now blend foothill, forest, montane, ridge, soil, and rock from elevation and slope. Steep faces pick up soil and rock. Drainages darken slightly. The mountain is no longer a single green.

The terrain shader keeps light mottling, adds mild elevation cooling above the town, and adds distance haze so ridges separate from the foreground.

Lighting stays afternoon southwest sun. Hemisphere intensity is 1.12. Fog is 1900 to 8600. No weather system or new animation was added.

## Camera

The Town overview camera is unchanged.

The Banahaw camera was pulled back and raised so the massif, neighboring ridges, and foothills stay visible, the summit is not clipped, and the story card remains readable. Portrait framing was retuned for the same constraints.

## Storytelling preparation

`MountainZone` still exposes geographic anchors for the summit, San Cristobal, Banahaw de Lucban, Sampaloc-Bogon, and Concepcion-Banahaw. `MOUNTAIN_STORY_SLOTS` reserves later profile, watershed, landscape, landmark, environment, safety, and protected-area content. No trails, access routes, facilities, or boundaries were invented.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 29 December 2026. Frame rates are vsync-limited at 60 fps, matching the Stage 1.1 Metal baseline.

| Viewport | Scene | FPS | Draw calls | Triangles | JS heap used |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.4 | 116 | 390,502 | 54.5 MB |
| 1440 × 900 | Banahaw | 60.2 | 44 | 387,244 | 57.9 MB |
| 1920 × 1080 | Town overview | 60.4 | 116 | 390,502 | 53.9 MB |
| 1920 × 1080 | Banahaw | 60.2 | 44 | 387,244 | 57.2 MB |
| 390 × 844 | Town overview | 60.2 | 88 | 145,466 | 55.1 MB |
| 390 × 844 | Banahaw | 60.7 | 18 | 142,232 | 64.3 MB |

Terrain segment counts were not increased. Repeated vegetation remains instanced. Shared geometries are disposed on unmount. Vegetation does not cast shadows.

## Verification

- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Scene navigation and the eight overview pins remained present
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Town overview, Poblacion, and Tayabas Bay scenes were rechecked after the mountain work
