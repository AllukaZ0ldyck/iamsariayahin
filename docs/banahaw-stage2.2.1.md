# Stage 2.2.1 — Final vegetation polish

Stage 2.2.1 is a refinement pass on the Stage 2.2 Mount Banahaw landscape. It does not rebuild the terrain system, replace the DEM surface, change vegetation placement, or begin Stage 3.

The shared `Terrain` mesh remains the only landscape surface. DEM source data, geographic coordinates, world scale, town elevation, coastline, roads, Poblacion layout, hotspot positions, scene navigation, website routes, vegetation placement coordinates, distribution masks, and the Town overview camera are unchanged.

## Files

Added:

- `docs/banahaw-stage2.2.1.md`
- `docs/stage2.2.1/` screenshots and measurement files

Modified:

- `src/components/journey/vegetationGeometry.ts`
- `src/components/journey/InstancedVegetation.tsx`
- `src/components/journey/Terrain.tsx`
- `src/components/journey/environmentPalette.ts`
- `docs/environment-foundation.md`

Removed: none.

## What changed

### Canopy clumps

Stage 2.2 canopy clumps were lifted foliage masses with no stems, so many of them read as green boulders. Stage 2.2.1 keeps the same clump coordinates and adds a reusable stem-and-branch mesh under each clump. Foliage now sits on those stems. Crown height and silhouette still vary, but the lobes stay connected to the supporting structure. Clumps remain smaller and lower than trees, so shrubs and forest trees stay distinct.

### Tree proportions

Trunk and crown instances now share the same vertical scale. Stage 2.2 scaled those parts independently, which left some crowns sitting apart from their trunks. Crowns were lowered onto the branch structure, forest trunks were shortened slightly, and trunks were thickened so the canopy is visibly supported. Per-instance height and width still vary, but within a narrower range tied to each tree kind.

Foreground foothill trees and crowns were reduced modestly so close-up shots are less dominated by oversized canopies. Placement, counts, and distribution masks are unchanged.

### Visual hierarchy

Forest coverage still follows the Stage 2.2 foothill, middle-slope, and upper-slope zones. Close-up foreground mass is lighter, middle-slope stands remain the densest band, and upper slopes stay thinner so the mountain silhouette remains visible. Foliage color is slightly more separated by zone to help foreground, middle-distance forest, and upper slopes read as different depths.

### Terrain surface

Exposed soil and rock now carry restrained patch variation. Forest floor, litter, soil, and rock transitions follow slope more gradually. The terrain shader adds light soil and rock grain on mountain faces without strong color patches. Town, coast, and seabed coloring are unchanged. DEM sampling and terrain geometry are unchanged.

## Performance

Measured on Apple M1 Pro, ANGLE Metal, headless Chrome, 30 December 2026. Frame rates remain vsync-limited near 60 fps. Before measurements are the Stage 2.2 scene under the same capture conditions.

| Viewport | Scene | Before FPS | After FPS | Before draws | After draws | Before triangles | After triangles | Before heap | After heap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | Town overview | 60.2 | 60.3 | 205 | 206 | 1,558,288 | 1,693,128 | 62.7 MB | 60.2 MB |
| 1440 × 900 | Banahaw | 60.3 | 60.3 | 46 | 47 | 1,552,720 | 1,687,560 | 67.4 MB | 67.1 MB |
| 1920 × 1080 | Town overview | 60.3 | 60.3 | 205 | 206 | 1,558,288 | 1,693,128 | 66.5 MB | 61.1 MB |
| 1920 × 1080 | Banahaw | 60.5 | 60.5 | 46 | 47 | 1,552,720 | 1,687,560 | 51.9 MB | 67.4 MB |
| 390 × 844 | Town overview | 60.4 | 60.2 | 171 | 172 | 417,820 | 447,860 | 52.1 MB | 52.0 MB |
| 390 × 844 | Banahaw | 60.4 | 60.3 | 20 | 21 | 412,572 | 442,612 | 48.2 MB | 48.3 MB |

A follow-up 3-second sample on 1440 × 900 measured Town at 60.3 fps, Banahaw at 60.2 fps, and Town after return at 60.3 fps. Geometry count stayed at 178. Heap after the return was 56.3 MB.

The extra draw call and geometry are the shared clump-stem mesh. Repeated vegetation remains instanced. Shared geometries are disposed on unmount. Vegetation does not cast shadows.

## Verification

Required after views:

1. Close-up tree silhouettes: `docs/stage2.2.1/after/after-banahaw-closeup-1440x900.png`
2. Dense middle-slope forest: `docs/stage2.2.1/after/after-forested-slope-1440x900.png`
3. Foothill vegetation: `docs/stage2.2.1/after/after-foothill-vegetation-1440x900.png`
4. Full Banahaw scene: `docs/stage2.2.1/after/after-banahaw-1440x900.png`
5. Town overview: `docs/stage2.2.1/after/after-overview-1440x900.png`
6. Mobile Banahaw scene: `docs/stage2.2.1/after/after-banahaw-390x844.png`

Close-up verification cameras are screenshot-only and are not part of scene navigation.

- Production build succeeded
- Static export wrote `out/`
- Static export rendered WebGL on the homepage
- Scene navigation and the eight overview pins remained present
- Existing routes `/`, `/heritage`, `/history`, `/barangays`, `/culture`, `/explore`, `/community`, `/legislation`, and `/discover` returned 200
- Town overview, Poblacion, and Tayabas Bay scenes were rechecked after the mountain work

## Remaining limitations

- Mountain trees and canopy clumps remain illustrative low-poly forms. They are not botanical models.
- Mid-slope forest reads as clustered stands with clearings. It is not a fully closed canopy at every camera distance.
- Canopy clumps are simplified understory shrubs and can still look coarse at close range.
- No species, trail, or protected-area survey is implied.

Stage 3 was not started. Poblacion development and heritage buildings were not added.
