# Stage 3.2.2 — Churchyard base and side-elevation cleanup

Stage 3.2.2 is a narrow cleanup of the Saint Francis of Assisi Church landmark. It does not remodel the other heritage buildings, the plaza, Mount Banahaw, or Tayabas Bay.

The church remains at the existing heritage datum. Facade yaw stays 12.4° east of south. Landmark coordinates, `localToWorld`, world scale, hotspot behavior, plaza, roads, neighboring landmarks, and scene navigation are unchanged.

## Files

Modified:

- `src/components/journey/PoblacionEnvironment.tsx`
- `src/components/journey/church/buildChurchGeometry.ts`

Added:

- `docs/stage3.2.2/` before and after screenshots and the static-export check
- `docs/stage3.2.2-churchyard-cleanup.md`

`src/data/heritage.ts`, `src/data/journeyWorld.ts`, `src/data/cameraTargets.ts`, `src/data/journey.ts`, `src/components/journey/JourneyHotspots.tsx`, and the other landmark meshes were not changed.

## Circular churchyard base

The circular platform in the Stage 3.2.1 side elevation is `civicDisc(WORLD.church, 17.5)` in `PoblacionEnvironment.tsx`. It is a flat 28-segment circle, radius 17.5 m, placed 0.06 m above the church terrain sample and drawn with the civic paving material.

Stage 3.1.1 introduced that disc as stylized civic ground so the reserved church clearance would not read as an empty hole. The same note records that the pad is not a cadastral survey of churchyard paving. No photographic or documentary source in the Stage 3.2 audit describes a circular churchyard platform.

The plaza disc remains. Only the church disc was removed.

The replacement ground treatment is the existing terrain. No new rectangular churchyard, lawn, or paving layout was added. The church terrace, stairs, height, position, and orientation are unchanged.

Because the transept projects beyond the nave terrace, a fitted terrace pad was added under the crossing at the same 1.15 m terrace height. Terrace boxes now extend 0.08 m below local ground so the foundations meet the terrain without a visible gap.

## Side elevation

The pale rectangular mass in the side screenshot is the modeled transept:

- plaster box, 22.4 m wide, 8.2 m deep
- centered 3.4 m behind the nave origin
- red gable roof and the crossing drum and dome above it

It is not the convent, tower, or apse. The convent is the lower left wing on the facade. The pale cylinder under the red dome is the crossing drum.

The 2014 right-side photograph shows a dark masonry nave, a plastered light crossing or rear wall, a white drum, and a red dome. The transept is a legitimate cruciform element and was kept.

Two reference mismatches were corrected:

- The transept previously sat on the civic disc rather than on the church terrace. It now sits on the fitted crossing terrace, with a dark masonry plinth matching the nave side walls.
- The audit records at least one round window on the plastered rear or transept wall visible from the right courtyard. A single round opening was added on the right transept face.

The nave wall remains exposed masonry. The facade, tower, and transept remain plastered. The side wall is still readable under the existing lighting.

## Screenshots

Before and after shots use the same cameras.

Facade and side cameras, unchanged from Stage 3.2.1:

- Facade position `[15.0585, 46.2872, 68.3611]`, target `[1.5625, 44.9872, -0.3442]`, fov `40`
- Side position `[50.5503, 46.2872, -2.9434]`, target `[1.4649, 41.9872, -1.8227]`, fov `44`

Before:

- `docs/stage3.2.2/before/church-facade-1440x900.png`
- `docs/stage3.2.2/before/church-side-1440x900.png`
- `docs/stage3.2.2/before/church-overview-1440x900.png`
- `docs/stage3.2.2/before/church-closeup-1440x900.png`
- `docs/stage3.2.2/before/church-mobile-390x844.png`

After:

- `docs/stage3.2.2/after/church-facade-1440x900.png`
- `docs/stage3.2.2/after/church-side-1440x900.png`
- `docs/stage3.2.2/after/church-overview-1440x900.png`
- `docs/stage3.2.2/after/church-closeup-1440x900.png`
- `docs/stage3.2.2/after/church-mobile-390x844.png`

Overview, close-up, and mobile shots use the existing scene or pin cameras. Facade and side shots remain screenshot-only.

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

## Remaining approximations

- The churchyard is terrain plus the fitted church terrace. No surveyed paving, planting, or courtyard layout is claimed.
- The transept remains a simplified plastered crossing volume.
- The heritage datum and OSM church footprint are still offset. The landmark was not moved.
- The modeled nave remains shorter than the OSM compound.

Stage 3.3 and the other heritage buildings were not started.
