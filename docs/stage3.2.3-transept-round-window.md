# Stage 3.2.3 — Transept round window detail

Stage 3.2.3 replaces the flat black disc on the right transept wall with a recessed round opening. No other church dimensions, materials, terrace, orientation, or landmarks were changed.

## Files

Modified:

- `src/components/journey/church/buildChurchGeometry.ts`

Added:

- `docs/stage3.2.3/` before and after screenshots and the static-export check
- `docs/stage3.2.3-transept-round-window.md`

## Previous geometry

Stage 3.2.2 placed a single dark cylinder on the right transept face:

- radius `0.48 m`
- depth `0.20 m`
- center `[transeptWidth / 2 + 0.02, terraceHeight + 6.4, crossingZ]`

That cylinder sat on the wall plane and read as a black circular spot from the side and three-quarter views.

## Revised geometry

`addRoundOpening()` now builds the same opening as two parts:

- a dark recessed cylinder, radius `0.48 m`, depth `0.26 m`, set into the wall so the visible face sits behind the surround
- a plaster torus surround using the existing trim material, tube radius `0.085 m`, placed slightly proud of the wall

The opening remains on the right transept face at the Stage 3.2.2 position and scale. The 2014 right-side photograph shows a modest round window on the plastered rear or transept wall. No tracery or decorative carving was added.

The dark face is recessed relative to the surround, so the opening shows depth from the side and from a front-right three-quarter view. The surround and recess are offset from the wall plane to avoid z-fighting.

## Screenshots

Side camera, unchanged from Stage 3.2.2:

- position `[50.5503, 46.2872, -2.9434]`
- target `[1.4649, 41.9872, -1.8227]`
- fov `44`

Three-quarter camera, screenshot-only, aimed at the right transept opening:

- position `[32.0771, 45.2872, 15.4615]`
- target `[10.9378, 40.3372, -5.8094]`
- fov `38`

Facade camera, unchanged:

- position `[15.0585, 46.2872, 68.3611]`
- target `[1.5625, 44.9872, -0.3442]`
- fov `40`

Before:

- `docs/stage3.2.3/before/church-side-1440x900.png`
- `docs/stage3.2.3/before/church-threequarter-1440x900.png`
- `docs/stage3.2.3/before/church-facade-1440x900.png`
- `docs/stage3.2.3/before/church-overview-1440x900.png`

After:

- `docs/stage3.2.3/after/church-side-1440x900.png`
- `docs/stage3.2.3/after/church-threequarter-1440x900.png`
- `docs/stage3.2.3/after/church-facade-1440x900.png`
- `docs/stage3.2.3/after/church-overview-1440x900.png`

The facade and overview remain visually unchanged. The opening is not visible from the frontal facade camera.

## Verification

- TypeScript check succeeded
- Production build succeeded
- Static export wrote `out/` with 427 pages
- Static export rendered WebGL on the homepage
- Six scene chips and eight overview pins remained present
- Existing routes `/`, `/heritage.html`, `/history.html`, `/barangays.html`, `/culture.html`, `/explore.html`, `/community.html`, `/legislation.html`, and `/discover.html` returned 200
- Browser console showed no errors; the existing Three.js Clock deprecation warning remains

## Remaining approximations

- The wall is not boolean-cut. The recess is modeled as a dark cylinder set behind a plaster surround.
- The round-window size and height remain photo-proportion estimates.
- The audit also records an arched opening on the right courtyard wall. That opening was not added in this pass.

Stage 3.3 was not started.
