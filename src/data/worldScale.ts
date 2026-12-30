/**
 * Shared scale system for the Sariaya 3D environment.
 *
 * One world unit is one meter of built content. Buildings, roads, vegetation,
 * and vehicles are authored in meters and converted with `meters()`.
 * The inner heritage core uses this same 1:1 spacing. Regional distances beyond
 * the core are compressed by the projection in `journeyWorld.ts`.
 *
 * See docs/environment-foundation.md.
 */

export const WORLD_UNITS_PER_METER = 1;

/** Converts a built-object dimension in meters to world units. */
export function meters(value: number) {
  return value * WORLD_UNITS_PER_METER;
}

/**
 * Legacy landmark and vehicle meshes were authored at roughly half a unit per
 * meter. This single factor brings them onto the shared scale.
 */
export const LEGACY_MODEL_SCALE = meters(2);

export const SCALE = {
  storey: meters(3),
  residence: {
    width: meters(8),
    depth: meters(7),
    storey: meters(3.2),
  },
  commerce: {
    width: meters(24),
    depth: meters(16),
    height: meters(6),
  },
  landmark: {
    heritageHouseWidth: meters(18),
    heritageHouseDepth: meters(14),
    heritageHouseHeight: meters(12),
    churchLength: meters(30),
    churchWidth: meters(18),
    churchHeight: meters(18),
  },
  road: {
    highway: meters(14),
    regional: meters(10),
    street: meters(7),
    lane: meters(3.5),
  },
  vehicle: {
    jeepneyLength: meters(6.6),
    boatLength: meters(6),
  },
  vegetation: {
    coconutHeight: meters(11),
    treeHeight: meters(9),
  },
  plaza: {
    radius: meters(16),
  },
} as const;
