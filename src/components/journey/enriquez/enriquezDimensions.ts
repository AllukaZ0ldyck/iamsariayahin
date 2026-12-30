/**
 * Estimated Governor Natalio Enriquez House dimensions, in meters.
 *
 * Plan sizes follow the OSM rectangle of way 315175898. Heights, turret size,
 * and porch depths are photo-proportion estimates. See
 * docs/stage3.3-enriquez/reference-audit.md.
 */
export const ENRIQUEZ = {
  width: 23.8,
  depth: 16.8,
  bodyDepth: 12.2,
  bodyFrontZ: 4.35,
  plinthHeight: 0.74,
  plinthBury: 0.08,
  groundHeight: 3.82,
  slabThickness: 0.32,
  upperHeight: 4.08,
  turretWidth: 5.9,
  turretDepth: 6.15,
  turretCenterX: 8.95,
  turretCenterZ: 4.72,
  turretUpperHeight: 3.45,
  turretRoofRise: 1.68,
  turretEave: 1.18,
  finialHeight: 1.18,
  mainRoofRise: 2.08,
  roofOverhang: 0.7,
  roofThickness: 0.18,
  loggiaWidth: 11.6,
  balconyRadius: 3.35,
  porchWidth: 4.4,
  porchDepth: 4.6,
  columnRadius: 0.22,
} as const;

export const ENRIQUEZ_BODY_CENTER_Z =
  ENRIQUEZ.bodyFrontZ - ENRIQUEZ.bodyDepth / 2;
export const ENRIQUEZ_WALL_TOP =
  ENRIQUEZ.plinthHeight +
  ENRIQUEZ.groundHeight +
  ENRIQUEZ.slabThickness +
  ENRIQUEZ.upperHeight;
export const ENRIQUEZ_UPPER_FLOOR =
  ENRIQUEZ.plinthHeight + ENRIQUEZ.groundHeight + ENRIQUEZ.slabThickness;
