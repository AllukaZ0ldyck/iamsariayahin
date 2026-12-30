# Stage 2.1 — Mount Banahaw visual refinement

Stage 2.1 refines the existing Mount Banahaw landscape. It does not rebuild the terrain system, replace the DEM surface, or begin Stage 3.

The shared `Terrain` mesh remains the only landscape surface. DEM source data, geographic coordinates, world scale, town elevation, coastline, roads, Poblacion layout, hotspot positions, scene navigation, and website routes are unchanged.

## Files

Added:

- `src/components/journey/vegetationGeometry.ts`
- `docs/banahaw-stage2.1.md`
- `docs/stage2.1/` screenshots and measurement files

Modified:

- `src/components/journey/InstancedVegetation.tsx`
- `src/components/journey/Terrain.tsx`
- `src/components/journey/environmentPalette.ts`
- `src/components/journey/journeyMaterials.ts`
- `src/components/journey/EnvironmentLighting.tsx`
- `src/components/journey/JourneyCamera.tsx`
- `src/components/journey/JourneyPerfProbe.tsx`
- `src/data/cameraTargets.ts`
- `src/data/journeyWorld.ts`
- `docs/environment-foundation.md`

Removed: none.

## Vegetation models

Stage 2 trees used one cylindrical trunk and one icosahedron crown. Stage 2.1 keeps instancing and geometry reuse, and replaces that single silhouette with four generic reusable models:

- spreading crown with a medium trunk and offset canopy lobes
- layered crown with a taller trunk and stacked lobes
- tapered crown with a shorter trunk and a narrowing profile
- compact crown with a short trunk and a low, wide canopy

Each model includes a trunk and a few simple branch shafts. Crowns are merged lobe clusters rather than single spheres. Per-instance scale, lean, rotation, and color vary within a narrow range. These remain illustrative landscape trees. No species is assigned.

Canopy clumps use a merged, irregular lobe mass so forest patches read as vegetation rather than repeated spheres. Coconut and town grass placement is unchanged.

Desktop counts: 1,380 mountain trees and 760 canopy clumps. Tablet: 760 / 400. Mobile: 320 / 160.

## Vegetation distribution

Placement still uses elevation, slope, town mask, shoreline, and noise masks. Stage 2.1 adds:

- more cluster centers with variable cluster radius
- a mixed cluster and sparse scatter
- density rejection so cover is uneven
- clearer transitions from foothill groves to mid-slope forest to smaller upper-slope trees
- stronger withholding of trees and clumps on steep faces and exposed high ridges
- larger clearing noise so open patches remain readable

The result is clustered cover with open ground, not a uniform scatter.

## Terrain materials

The DEM-derived elevation profile is unchanged. Vertex colors now separate foothill olive, forest green, montane cover, exposed soil, and rock more clearly. Slope and elevation drive those transitions. Drainages stay slightly darker. Clearings pick up a light soil tint. The terrain shader adds slope shading on the mountain, keeps light mottling, and starts distance haze later so nearby ridges stay readable.

Town, coast, and seabed coloring are unchanged.

## Lighting and atmosphere

The Town overview lighting is unchanged: southwest afternoon sun, intensity 2.5, hemisphere 1.12, ambient 0.1, fog 1900 to 8600. Shadow radius increased from 2 to 2.6 for slightly softer town shadows. Mountain depth comes from slope shading, material separation, and later haze rather than a darker global light.

## Camera

The Town overview camera is unchanged.

The Banahaw camera moved closer and slightly lower so the massif remains the subject, neighboring ridges stay visible, and the story card remains readable. Portrait framing was retuned for the same constraints.

Close-up verification cameras are screenshot-only and are not part of scene navigation.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 29 December 2026. Frame rates remain vsync-limited near 60 fps.

| Viewport | Scene | Stage 2 FPS | Stage 2.1 FPS | Stage 2 draws | Stage 2.1 draws | Stage 2 triangles | Stage 2.1 triangles | Stage 2 heap | Stage 2.1 heap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.4 | 60.2 | 116 | 118 | 390,502 | 582,122 | 54.5 MB | 54.5 MB |
| 1440 × 900 | Banahaw | 60.2 | 58.5 | 44 | 46 | 387,244 | 578,864 | 57.9 MB | 50.1 MB |
| 1920 × 1080 | Town overview | 60.4 | 60.1 | 116 | 118 | 390,502 | 582,122 | 53.9 MB | 54.2 MB |
| 1920 × 1080 | Banahaw | 60.2 | 60.4 | 44 | 46 | 387,244 | 578,864 | 57.2 MB | 49.5 MB |
| 390 × 844 | Town overview | 60.2 | 58.9 | 88 | 90 | 145,466 | 185,926 | 55.1 MB | 43.0 MB |
| 390 × 844 | Banahaw | 60.7 | 59.9 | 18 | 20 | 142,232 | 182,692 | 64.3 MB | 44.9 MB |

A follow-up 3-second sample on 1440 × 900 measured Banahaw at 60.1 fps. Town → Banahaw → Town kept geometry count at 90 and returned to 60.2 fps. Heap after the return was 45.1 MB.

Terrain segment counts were not increased. Repeated vegetation remains instanced. Shared geometries are disposed on unmount. Vegetation does not cast shadows.

## Verification

- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Scene navigation and the eight overview pins remained present
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Town overview, Poblacion, and Tayabas Bay scenes were rechecked after the mountain work

Stage 3 was not started. Poblacion development and heritage buildings were not added.
