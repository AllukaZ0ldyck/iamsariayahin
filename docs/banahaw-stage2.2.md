# Stage 2.2 — Mount Banahaw vegetation and terrain material refinement

Stage 2.2 improves the visual quality of Mount Banahaw on the approved Stage 2 / 2.1 foundation. It does not rebuild the terrain system, replace the DEM surface, or begin Stage 3.

The shared `Terrain` mesh remains the only landscape surface. DEM source data, geographic coordinates, world scale, town elevation, coastline, roads, Poblacion layout, hotspot positions, scene navigation, website routes, and the Town overview camera are unchanged.

## Files

Added:

- `docs/banahaw-stage2.2.md`
- `docs/stage2.2/` screenshots and measurement files

Modified:

- `src/components/journey/vegetationGeometry.ts`
- `src/components/journey/InstancedVegetation.tsx`
- `src/components/journey/Terrain.tsx`
- `src/components/journey/environmentPalette.ts`
- `src/components/journey/journeyMaterials.ts`
- `src/data/journeyWorld.ts`
- `docs/environment-foundation.md`

Removed: none.

## Tree variants

Stage 2.1 used four lobe-cluster crowns that still read as rounded masses on thin trunks. Stage 2.2 keeps instancing and geometry reuse, and replaces those silhouettes with four more distinct reusable models:

- **Irregular broadleaf.** Medium trunk with a root flare, visible branching, and an asymmetrical canopy built from overlapping displaced masses rather than spheres.
- **Layered tropical broadleaf.** Taller trunk with three canopy shelves, gaps that keep the trunk readable, and uneven layer widths.
- **Forest tree.** Taller, narrower profile, longer visible trunk, and a vertical crown with side branching.
- **Multi-crown cluster.** Several trunks and crowns merged into one instance so a grove can read as a group without extra draw calls.

Crown volumes start from low-detail icosahedra, then receive irregular displacement, non-uniform scale, and underside darkening. Trunks are thicker and proportional to the canopy. Per-instance scale, lean, rotation, and foliage color vary. These remain illustrative landscape trees. No species is assigned.

Canopy clumps are irregular understory masses used to fill forest stands. Coconut and town grass placement is unchanged.

Desktop counts: 1,980 mountain trees and 1,240 canopy clumps. Tablet: 1,100 / 680. Mobile: 460 / 280.

## Vegetation density and placement

Placement still uses the shared terrain sampler. Stage 2.2 drives acceptance with elevation, slope, ridge exposure, clearing noise, cover noise, and elongated drainage noise.

Zones:

- **Foothills, about 175–590 m.** Mixed clusters, irregular clearings, and wider height variation. Trees stay off the town shelf and shoreline.
- **Middle slopes, about 455–1340 m.** Denser stands, tighter spacing, and more continuous cover on the south-facing slopes visible from Sariaya. Drainage lines and clearings remain open.
- **Upper slopes, about 1080–1900 m.** Smaller trees, wider spacing, and gradual thinning with elevation.
- **Summit and exposed ridges.** Steep faces and high ridges stay relatively clear so the mountain silhouette remains visible.

Candidates are rejected when they fall too close to an existing tree or clump. Minimum spacing shrinks in denser habitat and opens in thinner cover. Cluster centers are irregular rather than circular stamps. The result is grouped forest with open ground, not a uniform scatter.

Close-up verification cameras are screenshot-only and are not part of scene navigation.

## Terrain materials

The DEM-derived elevation profile is unchanged. Vertex colors now separate foothill olive, darker forest floor, montane cover, leaf litter, exposed soil, and rock more clearly. Slope and elevation drive those transitions. Drainages stay slightly darker. Forest patches darken the ground; clearings pick up a lighter foothill or litter tint.

The terrain shader keeps light mottling, adds slope shading and a restrained rock tint on steep mountain faces, and keeps the existing haze. Town, coast, and seabed coloring are unchanged. Lighting direction and intensities are unchanged.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before measurements are the Stage 2.1 scene under the same capture conditions used for Stage 2.2.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles | Before heap | After heap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.1 | 60.2 | 205 | 205 | 584,380 | 1,558,288 | 65.9 MB | 62.7 MB |
| 1440 × 900 | Banahaw | 60.4 | 60.3 | 46 | 46 | 578,812 | 1,552,720 | 51.7 MB | 67.4 MB |
| 1920 × 1080 | Town overview | 60.2 | 60.3 | 205 | 205 | 584,380 | 1,558,288 | 57.5 MB | 66.5 MB |
| 1920 × 1080 | Banahaw | 60.3 | 60.5 | 46 | 46 | 578,812 | 1,552,720 | 63.8 MB | 51.9 MB |
| 390 × 844 | Town overview | 60.5 | 60.4 | 171 | 171 | 187,888 | 417,820 | 51.5 MB | 52.1 MB |
| 390 × 844 | Banahaw | 60.2 | 60.4 | 20 | 20 | 182,640 | 412,572 | 47.7 MB | 48.2 MB |

A follow-up 3-second sample on 1440 × 900 measured Town at 60.2 fps, Banahaw at 60.2 fps, and Town after return at 60.2 fps. Geometry count stayed at 177. Heap after the return was 58.0 MB.

Draw-call counts for Banahaw are unchanged. The overview call count matches the before baseline of this session. Triangle counts rose because crowns and clumps use more detailed reusable geometry and because instance counts increased within the existing desktop / tablet / mobile tiers. Repeated vegetation remains instanced. Shared geometries are disposed on unmount. Vegetation does not cast shadows.

## Verification

- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Scene navigation and the eight overview pins remained present
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Town overview, Poblacion, and Tayabas Bay scenes were rechecked after the mountain work

## Remaining limitations

- Mountain trees and canopy clumps remain illustrative low-poly forms. They are not botanical models.
- Mid-slope forest reads as clustered stands with clearings. It is not a fully closed canopy at every camera distance.
- Canopy clumps are simplified understory masses and can still look coarse at close range.
- No species, trail, or protected-area survey is implied.

Stage 3 was not started. Poblacion development and heritage buildings were not added.
