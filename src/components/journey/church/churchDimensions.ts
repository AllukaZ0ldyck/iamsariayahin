/**
 * Estimated Saint Francis of Assisi Church dimensions, in meters.
 *
 * These values are modeling estimates, not a survey. The facade width follows
 * the OSM south-edge measurement of way 315181529. Heights and the remaining
 * plan sizes are photo-proportion estimates. Nave length is shortened from the
 * 76 m OSM compound so the landmark stays at the heritage datum and clears the
 * plaza. See docs/stage3.2-church-architecture.md and
 * docs/stage3.2.1-church-refinement.md.
 */
export const CHURCH = {
  terraceHeight: 1.15,
  terracePad: 0.55,
  stairCount: 6,
  stairWidth: 5.4,
  stairRun: 4.6,
  naveWidth: 16.0,
  naveLength: 36.0,
  naveWallHeight: 10.6,
  wallThickness: 0.72,
  roofRise: 3.55,
  roofOverhang: 0.48,
  pedimentRise: 4.05,
  plinthHeight: 0.85,
  towerWidth: 6.35,
  towerDepth: 6.35,
  towerShaftHeight: 22.6,
  towerLevelHeights: [6.3, 5.7, 5.3, 5.3] as const,
  domeHeight: 2.55,
  crossHeight: 2.15,
  conventWidth: 10.6,
  conventLength: 25.5,
  conventHeight: 7.35,
  conventSetback: 0.7,
  transeptWidth: 22.4,
  transeptDepth: 8.2,
  crossingZ: -3.4,
  drumRadius: 3.15,
  drumHeight: 2.4,
  crossingDomeHeight: 2.2,
  oculusRadius: 0.62,
} as const;

/**
 * OSM way 315181529 south facade outward normal, in the project world frame.
 * +X is east, +Z is south. This heading faces the plaza, General Luna /
 * Maharlika, and the coastal approach toward Castañas.
 */
export const CHURCH_OSM_FACADE_OUTWARD = {
  x: 0.21512145227009447,
  z: 0.9765873032008994,
} as const;

export const CHURCH_FACADE_YAW = Math.atan2(
  CHURCH_OSM_FACADE_OUTWARD.x,
  CHURCH_OSM_FACADE_OUTWARD.z,
);

export const CHURCH_FACADE_Z = CHURCH.naveLength / 2;
export const CHURCH_TOWER_X = CHURCH.naveWidth / 2 + CHURCH.towerWidth / 2 - 0.15;
export const CHURCH_TOWER_Z = CHURCH_FACADE_Z - CHURCH.towerDepth / 2 + 0.2;
export const CHURCH_CONVENT_X = -(CHURCH.naveWidth / 2 + CHURCH.conventWidth / 2 - 0.2);
export const CHURCH_CONVENT_Z =
  CHURCH_FACADE_Z - CHURCH.conventLength / 2 - CHURCH.conventSetback;
