import { churchCenter, heritageStops } from "@/data/heritage";
import barangayFacts from "@/data/barangayFacts.json";
import sariayaGeo from "@/data/sariayaGeo.json";

export type Vec3 = [number, number, number];

export type JourneyQuality = "desktop" | "tablet" | "mobile";

export type GeoPoint = { lat: number; lng: number };

/** Church datum already used by the heritage map. */
export const WORLD_ORIGIN = churchCenter;

const METERS_PER_DEG_LAT = 110_540;
const METERS_PER_DEG_LNG =
  111_320 * Math.cos((WORLD_ORIGIN.lat * Math.PI) / 180);

/**
 * Adjustable layout parameters.
 * Distances are geographic meters unless the name ends in `Units`.
 *
 * Horizontal projection, with r the geographic distance from the core center:
 *   s(r) = 1                                         if r ≤ R
 *   s(r) = exp(smoothstep(0,1,(r-R)/T) · ln(S))      if R < r < R+T
 *   s(r) = S                                         if r ≥ R+T
 *   w(r) = ∫_0^r s(ρ) dρ
 * A point is then placed at C + (P-C) · (w(r)/r). Bearings from C stay true.
 * s(r) is continuous, so there is no sudden scale jump. Tangential scale is
 * w(r)/r, which stays above S outside the core because the core itself is 1:1.
 * That is a documented compression effect, not a change of landmark order.
 */
export const LAYOUT = {
  /** Center of the 1:1 core, offset from the church toward the Poblacion grid. */
  coreCenterEastM: 200,
  coreCenterNorthM: -40,
  /** 1:1 radius around `coreCenter`. */
  coreRadiusM: 330,
  /** Length of the transition from the 1:1 core to the regional scale. */
  transitionM: 650,
  /** World units per geographic meter in the compressed region. */
  regionalScale: 0.07,
  /** Vertical exaggeration relative to `regionalScale`. */
  verticalExaggeration: 2.3,
  /** Half-extent of the detailed terrain, in world units. */
  detailExtentUnits: 1800,
  /** Outer edge of the whole terrain mesh, in world units. */
  terrainHalfExtentUnits: 7000,
  /**
   * Distance inland from the shoreline where the beach band ends, in geographic
   * meters. Outside the 1:1 core this width is compressed with the regional
   * scale, so 300 m reads as about 21 world units. The value stays adjustable.
   */
  beachWidthM: 300,
  /** Coastal zone depth measured inland from the shoreline. */
  coastalZoneDepthM: 2200,
  seaFloorUnits: -12,
} as const;

/** Sea level is the vertical datum. */
export const SEA_LEVEL = 0;

const HEIGHT_SCALE = LAYOUT.regionalScale * LAYOUT.verticalExaggeration;

export function geoToLocalMeters(lat: number, lng: number) {
  return {
    east: (lng - WORLD_ORIGIN.lng) * METERS_PER_DEG_LNG,
    north: (lat - WORLD_ORIGIN.lat) * METERS_PER_DEG_LAT,
  };
}

function radialScale(r: number) {
  const t = Math.min(1, Math.max(0, (r - LAYOUT.coreRadiusM) / LAYOUT.transitionM));
  const s = t * t * (3 - 2 * t);
  return Math.exp(s * Math.log(LAYOUT.regionalScale));
}

const RAMP_STEP = 1;
const RAMP_SIZE = Math.ceil(LAYOUT.transitionM / RAMP_STEP) + 1;
const RAMP_END = LAYOUT.coreRadiusM + LAYOUT.transitionM;

/** Integrated radial distance across the transition. */
const ramp = (() => {
  const table = new Float64Array(RAMP_SIZE + 1);
  table[0] = LAYOUT.coreRadiusM;
  for (let i = 0; i < RAMP_SIZE; i += 1) {
    table[i + 1] = table[i] + radialScale(LAYOUT.coreRadiusM + (i + 0.5) * RAMP_STEP) * RAMP_STEP;
  }
  return table;
})();
const RAMP_END_W = ramp[RAMP_SIZE - 1];

/** Maps a geographic distance from the core center to a world distance. */
export function compressDistance(r: number) {
  if (r <= LAYOUT.coreRadiusM) return r;
  if (r >= RAMP_END) return RAMP_END_W + (r - RAMP_END) * LAYOUT.regionalScale;
  const f = (r - LAYOUT.coreRadiusM) / RAMP_STEP;
  const i = Math.floor(f);
  return ramp[i] + (ramp[i + 1] - ramp[i]) * (f - i);
}

/** Inverse of `compressDistance`. */
export function expandDistance(w: number) {
  if (w <= LAYOUT.coreRadiusM) return w;
  if (w >= RAMP_END_W) return RAMP_END + (w - RAMP_END_W) / LAYOUT.regionalScale;
  let lo = 0;
  let hi = RAMP_SIZE - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ramp[mid] <= w) lo = mid;
    else hi = mid;
  }
  return LAYOUT.coreRadiusM + (lo + (w - ramp[lo]) / (ramp[lo + 1] - ramp[lo])) * RAMP_STEP;
}

/** +X is east, +Y is up, +Z is south. The church remains at the origin. */
export function localToWorld(east: number, north: number): [number, number] {
  const cx = LAYOUT.coreCenterEastM;
  const cn = LAYOUT.coreCenterNorthM;
  const de = east - cx;
  const dn = north - cn;
  const r = Math.hypot(de, dn);
  const k = r <= LAYOUT.coreRadiusM ? 1 : compressDistance(r) / r;
  return [cx + de * k, 0 - (cn + dn * k)];
}

export function worldToLocal(x: number, z: number) {
  const cx = LAYOUT.coreCenterEastM;
  const cn = LAYOUT.coreCenterNorthM;
  const dx = x - cx;
  const dn = -z - cn;
  const w = Math.hypot(dx, dn);
  const k = w <= LAYOUT.coreRadiusM ? 1 : expandDistance(w) / w;
  return { east: cx + dx * k, north: cn + dn * k };
}

/** Radial scale factor (world units per geographic meter) at a world point. */
export function localScaleAt(x: number, z: number) {
  return radialScale(expandDistance(Math.hypot(x - LAYOUT.coreCenterEastM, -z - LAYOUT.coreCenterNorthM)));
}

export function geoToWorld(lat: number, lng: number, y = 0): Vec3 {
  const { east, north } = geoToLocalMeters(lat, lng);
  const [x, z] = localToWorld(east, north);
  return [x, y, z];
}

/** World height for a geographic elevation in meters. */
export function elevationToWorld(elevationM: number) {
  return elevationM * HEIGHT_SCALE;
}

/** Published references that the rest of the project does not carry. */
export const GEO_REFERENCES = {
  banahaw: {
    lat: 14.0675,
    lng: 121.4925,
    elevationM: 2167,
    source: "Wikipedia – Mount Banahaw (coordinates); elevation from the project’s Sariaya figure",
  },
  sanCristobal: { lat: 14.06443, lng: 121.4268, elevationM: 1470, source: "Wikipedia – Mount San Cristobal" },
  banahawDeLucban: { lat: 14.075548, lng: 121.513256, elevationM: 1875, source: "OpenStreetMap peak node" },
  market: { lat: 13.96505, lng: 121.52815, source: "OpenStreetMap – Pamilihang Bayan ng Sariaya" },
} as const;

function stopCoord(id: string) {
  const stop = heritageStops.find((item) => item.id === id);
  if (!stop) {
    throw new Error(`Missing heritage coordinates for ${id}`);
  }
  return stop.coordinates;
}

function place(point: GeoPoint): Vec3 {
  return geoToWorld(point.lat, point.lng);
}

const banahawPlace = place(GEO_REFERENCES.banahaw);
const castanasPlace = place(barangayFacts.castanas.coordinates);

/* ------------------------------------------------------------------ */
/* Noise                                                               */
/* ------------------------------------------------------------------ */

function hash2(x: number, z: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(z, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function valueNoise(x: number, z: number) {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = x - x0;
  const fz = z - z0;
  const sx = fx * fx * (3 - 2 * fx);
  const sz = fz * fz * (3 - 2 * fz);
  const n00 = hash2(x0, z0);
  const n10 = hash2(x0 + 1, z0);
  const n01 = hash2(x0, z0 + 1);
  const n11 = hash2(x0 + 1, z0 + 1);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sz;
}

/** Fractal value noise in roughly [0, 1]. */
export function fbm(x: number, z: number, octaves = 5) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    value += valueNoise(x * freq + i * 17.3, z * freq - i * 9.1) * amp;
    total += amp;
    freq *= 2.03;
    amp *= 0.5;
  }
  return value / total;
}

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/* ------------------------------------------------------------------ */
/* Elevation reference                                                 */
/* ------------------------------------------------------------------ */

type ElevationGrid = ReturnType<typeof decodeGrid>;

type ElevationGridSource = {
  size: number;
  minEastM: number;
  maxEastM: number;
  minNorthM: number;
  maxNorthM: number;
  data: string;
};

function decodeGrid(grid: ElevationGridSource) {
  const binary = atob(grid.data);
  const values = new Float32Array(grid.size * grid.size);
  for (let i = 0; i < values.length; i += 1) {
    values[i] = binary.charCodeAt(i * 2) | (binary.charCodeAt(i * 2 + 1) << 8);
  }
  const spanE = grid.maxEastM - grid.minEastM;
  const spanN = grid.maxNorthM - grid.minNorthM;
  return {
    size: grid.size,
    minE: grid.minEastM,
    minN: grid.minNorthM,
    maxN: grid.maxNorthM,
    spanE,
    spanN,
    scaleE: (grid.size - 1) / spanE,
    scaleN: (grid.size - 1) / spanN,
    values,
  };
}

const regionGrid = decodeGrid(sariayaGeo.elevation.region);
const detailGrid = decodeGrid(sariayaGeo.elevation.detail);
const banahawGrid = decodeGrid(sariayaGeo.elevation.banahaw);

function catmull(a: number, b: number, c: number, d: number, t: number) {
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
}

function sampleGrid(g: ElevationGrid, east: number, north: number) {
  const n = g.size;
  const u = Math.min(n - 1.001, Math.max(0, (east - g.minE) * g.scaleE));
  const v = Math.min(n - 1.001, Math.max(0, (g.maxN - north) * g.scaleN));
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fu = u - i;
  const fv = v - j;
  const i0 = i > 0 ? i - 1 : 0;
  const i2 = i + 1;
  const i3 = i + 2 < n ? i + 2 : n - 1;
  const rows = [0, 0, 0, 0];
  for (let k = 0; k < 4; k += 1) {
    const jj = j - 1 + k;
    const o = (jj < 0 ? 0 : jj >= n ? n - 1 : jj) * n;
    rows[k] = catmull(g.values[o + i0], g.values[o + i], g.values[o + i2], g.values[o + i3], fu);
  }
  return Math.max(0, catmull(rows[0], rows[1], rows[2], rows[3], fv));
}

/** Bicubic sample of the elevation reference, in geographic meters. */
export function elevationMeters(east: number, north: number) {
  const region = sampleGrid(regionGrid, east, north);
  const d = detailGrid;
  const edge = Math.min(east - d.minE, d.minE + d.spanE - east, d.maxN - north, north - d.minN);
  let base = edge > 0 ? mix(region, sampleGrid(d, east, north), smoothstep(0, 1800, edge)) : region;

  // Higher-resolution Banahaw massif sample. Town and coast stay on the Stage 1.1 grids.
  const b = banahawGrid;
  const massEdge = Math.min(east - b.minE, b.minE + b.spanE - east, b.maxN - north, north - b.minN);
  if (massEdge > 0) {
    base = mix(base, sampleGrid(b, east, north), smoothstep(0, 1400, massEdge));
  }

  // Settle the outermost land smoothly so no grid boundary is visible.
  const r = Math.hypot(east, north - 2000);
  return r > 20000 ? mix(base, Math.min(base, 25), smoothstep(20000, 32000, r)) : base;
}

/**
 * Low-amplitude mountain relief derived from the DEM gradient and curvature.
 * It sharpens existing ridges and drainages. It does not invent peaks, a crater,
 * or a radial volcanic cone.
 */
function mountainRelief(east: number, north: number, elevation: number) {
  const mass = smoothstep(300, 640, elevation);
  if (mass <= 0) return 0;

  const step = 80;
  const hL = elevationMeters(east - step, north);
  const hR = elevationMeters(east + step, north);
  const hS = elevationMeters(east, north - step);
  const hN = elevationMeters(east, north + step);
  const gx = (hR - hL) / (2 * step);
  const gn = (hN - hS) / (2 * step);
  const slope = Math.hypot(gx, gn);
  const lap = hL + hR + hS + hN - 4 * elevation;

  const fl = slope || 1e-5;
  const across = east * (-gn / fl) + north * (gx / fl);
  const along = east * (gx / fl) + north * (gn / fl);
  const gully = fbm(across / 260 + 2.4, along / 820 - 1.1, 3);
  const spur = fbm(across / 540 - 3.2, along / 1500 + 6.4, 2);

  const slopeW = smoothstep(0.035, 0.16, slope);
  const foot = smoothstep(280, 460, elevation);
  const summitCalm = 1 - smoothstep(1680, 2080, elevation) * 0.62;

  let dh = 0;
  dh += (spur - 0.5) * 7.4 * slopeW;
  dh -= smoothstep(0.58, 0.82, gully) * 6.2 * slopeW;
  dh += Math.min(18, Math.max(0, -lap)) * 0.055;
  dh -= Math.min(18, Math.max(0, lap)) * 0.07;
  return mass * foot * summitCalm * dh;
}

/** 0 on the plains, 1 on the Banahaw massif. Used by materials and vegetation. */
export function mountainInfluence(elevation: number) {
  return smoothstep(240, 520, elevation);
}

/* ------------------------------------------------------------------ */
/* Shoreline                                                           */
/* ------------------------------------------------------------------ */

function toLocalPath(path: number[][]) {
  return path.map(([lat, lng]) => {
    const { east, north } = geoToLocalMeters(lat, lng);
    return [east, north] as [number, number];
  });
}

const coastlineM = toLocalPath(sariayaGeo.coastline);

/**
 * The mapped coastline now covers the visible Tayabas Bay span. The two ends
 * continue a short distance along their local heading so the shore does not
 * stop inside the mesh. No extra bends are invented.
 */
function extendShore(path: Array<[number, number]>) {
  const extend = (a: [number, number], b: [number, number], length: number): [number, number] => {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    return [b[0] + (dx / l) * length, b[1] + (dz / l) * length];
  };
  const start = path[0];
  const end = path[path.length - 1];
  return [extend(path[Math.min(4, path.length - 1)], start, 12000), ...path, extend(path[path.length - 5], end, 12000)];
}

const shoreM = extendShore(coastlineM);

/** Polygon enclosing the land side of the shoreline. */
const landPolygon: Array<[number, number]> = (() => {
  const first = shoreM[0];
  const last = shoreM[shoreM.length - 1];
  const far = 1_000_000;
  return [...shoreM, [last[0] + far, last[1]], [last[0] + far, far], [-far, far], [-far, first[1]], [first[0] - far, first[1]]];
})();

function isLand(east: number, north: number) {
  let inside = false;
  for (let i = 0, j = landPolygon.length - 1; i < landPolygon.length; j = i, i += 1) {
    const [ax, ay] = landPolygon[i];
    const [bx, by] = landPolygon[j];
    if (ay > north !== by > north && east < ((bx - ax) * (north - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

/** Signed distance in meters to the reference shoreline. Positive is inland. */
function shoreDistanceExact(east: number, north: number) {
  let best = Infinity;
  for (let i = 0; i < shoreM.length - 1; i += 1) {
    const [ax, ay] = shoreM[i];
    const [bx, by] = shoreM[i + 1];
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy;
    let t = ((east - ax) * vx + (north - ay) * vy) / len2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = ax + vx * t;
    const py = ay + vy * t;
    const d2 = (east - px) ** 2 + (north - py) ** 2;
    if (d2 < best) best = d2;
  }
  // OSM coastline runs with land on the left, which is north here.
  return Math.sqrt(best) * (isLand(east, north) ? 1 : -1);
}

const SHORE_RES = 256;
const SHORE_MIN = -36000;
const SHORE_SPAN = 72000;
const SHORE_STEP = SHORE_SPAN / (SHORE_RES - 1);
let shoreGrid: Float32Array | null = null;

function shoreDistanceM(east: number, north: number) {
  const u = (east - SHORE_MIN) / SHORE_STEP;
  const v = (north - SHORE_MIN) / SHORE_STEP;
  if (u <= 0 || v <= 0 || u >= SHORE_RES - 1 || v >= SHORE_RES - 1) return shoreDistanceExact(east, north);
  if (!shoreGrid) {
    shoreGrid = new Float32Array(SHORE_RES * SHORE_RES);
    for (let j = 0; j < SHORE_RES; j += 1) {
      for (let i = 0; i < SHORE_RES; i += 1) {
        shoreGrid[j * SHORE_RES + i] = shoreDistanceExact(SHORE_MIN + i * SHORE_STEP, SHORE_MIN + j * SHORE_STEP);
      }
    }
  }
  const i = Math.floor(u);
  const j = Math.floor(v);
  const k = j * SHORE_RES + i;
  const fu = u - i;
  const fv = v - j;
  const g = shoreGrid;
  const a = g[k] + (g[k + 1] - g[k]) * fu;
  const b = g[k + SHORE_RES] + (g[k + SHORE_RES + 1] - g[k + SHORE_RES]) * fu;
  return a + (b - a) * fv;
}

/* ------------------------------------------------------------------ */
/* Terrain field                                                       */
/* ------------------------------------------------------------------ */

const TOWN_CENTER_M = { east: 250, north: -50 };
/** Footprint of the six Poblacion barangays from the project’s barangay boundaries. */
const TOWN_HALF_M = { east: 640, north: 470 };

/** 1 inside the six Poblacion barangays, fading to 0 outside. */
function townMaskM(east: number, north: number) {
  const dx = (east - TOWN_CENTER_M.east) / TOWN_HALF_M.east;
  const dz = (north - TOWN_CENTER_M.north) / TOWN_HALF_M.north;
  const d = Math.hypot(dx, dz);
  if (d > 1.6) return 0;
  const wobble = (fbm(east / 220, north / 220, 2) - 0.5) * 0.4;
  return 1 - smoothstep(0.7, 1.3, d + wobble);
}

const TOWN_BASE_M = 198;

function evaluateTerrain(x: number, z: number) {
  const { east, north } = worldToLocal(x, z);
  const shore = shoreDistanceM(east, north);
  let elevation = elevationMeters(east, north);

  // Grade the Poblacion into a gentle shelf so buildings sit level.
  const town = townMaskM(east, north);
  const gradeDistance = Math.hypot(
    (east - TOWN_CENTER_M.east) / (TOWN_HALF_M.east * 1.1),
    (north - TOWN_CENTER_M.north) / (TOWN_HALF_M.north * 1.1),
  );
  const grading = 1 - smoothstep(0.55, 3.4, gradeDistance);
  if (grading > 0) {
    const shelf = TOWN_BASE_M + (north - TOWN_CENTER_M.north) * 0.03 - (east - TOWN_CENTER_M.east) * 0.012;
    elevation = mix(elevation, shelf, grading * 0.58);
  }

  let height = elevationToWorld(elevation);
  const quiet = 1 - grading;
  const mountain = smoothstep(380, 1000, elevation);
  const coastCalm = smoothstep(300, 3000, shore);

  // Broad, low-amplitude contours across the plains.
  const rolling = (fbm(x / 420 + 3.1, z / 420 - 1.7, 3) - 0.5) * 2;
  const swell = (fbm(x / 160 + 8.3, z / 160 + 2.2, 2) - 0.5) * 2;
  height += quiet * coastCalm * (rolling * 3.2 + swell * 1.2) * (1 - mountain * 0.6);

  // DEM-aligned ridges, drainages, and slope breaks on the Banahaw massif.
  if (mountain > 0 && quiet > 0) {
    height += quiet * mountainRelief(east, north, elevation);
  }

  if (shore < 0) {
    height = LAYOUT.seaFloorUnits * (1 - Math.exp(shore / 1800));
  } else {
    const beach = 0.8 * smoothstep(0, LAYOUT.beachWidthM, shore) + 1.8 * smoothstep(0, 1800, shore);
    const inland = Math.max(height, Math.min(beach, 2.6));
    height = mix(beach, inland, smoothstep(LAYOUT.beachWidthM, 2800, shore));
  }

  // Fade only the outermost rim so the visible mountain and coastal plain stay geographic.
  const rim = smoothstep(LAYOUT.terrainHalfExtentUnits * 0.84, LAYOUT.terrainHalfExtentUnits, Math.max(Math.abs(x), Math.abs(z)));
  if (rim > 0 && height > 0) height = mix(height, 1, rim);

  return { height, shore, elevation, town };
}

/**
 * Cached world-space terrain field. `terrainHeight`, the terrain mesh and
 * the water tint all read from it so placements agree with the surface.
 */
const FIELD_RES = 520;
const FIELD_MIN = -LAYOUT.detailExtentUnits - 900;
const FIELD_MAX = LAYOUT.detailExtentUnits + 900;
const FIELD_STEP = (FIELD_MAX - FIELD_MIN) / (FIELD_RES - 1);

type TerrainField = {
  height: Float32Array;
  shore: Float32Array;
  elevation: Float32Array;
  town: Float32Array;
};

let field: TerrainField | null = null;

function getField(): TerrainField {
  if (field) return field;
  const count = FIELD_RES * FIELD_RES;
  const next: TerrainField = {
    height: new Float32Array(count),
    shore: new Float32Array(count),
    elevation: new Float32Array(count),
    town: new Float32Array(count),
  };
  for (let j = 0; j < FIELD_RES; j += 1) {
    const z = FIELD_MIN + j * FIELD_STEP;
    for (let i = 0; i < FIELD_RES; i += 1) {
      const x = FIELD_MIN + i * FIELD_STEP;
      const sample = evaluateTerrain(x, z);
      const k = j * FIELD_RES + i;
      next.height[k] = sample.height;
      next.shore[k] = sample.shore;
      next.elevation[k] = sample.elevation;
      next.town[k] = sample.town;
    }
  }
  field = next;
  return next;
}

function sampleField(values: Float32Array, x: number, z: number) {
  const u = (x - FIELD_MIN) / FIELD_STEP;
  const v = (z - FIELD_MIN) / FIELD_STEP;
  const i = Math.min(FIELD_RES - 2, Math.max(0, Math.floor(u)));
  const j = Math.min(FIELD_RES - 2, Math.max(0, Math.floor(v)));
  const fu = u - i;
  const fv = v - j;
  const k = j * FIELD_RES + i;
  const a = values[k] + (values[k + 1] - values[k]) * fu;
  const b = values[k + FIELD_RES] + (values[k + FIELD_RES + 1] - values[k + FIELD_RES]) * fu;
  return a + (b - a) * fv;
}

function inField(x: number, z: number) {
  return x > FIELD_MIN && x < FIELD_MAX && z > FIELD_MIN && z < FIELD_MAX;
}

export type TerrainSample = ReturnType<typeof evaluateTerrain>;

/** Uncached terrain sample. Used by the mesh so the field boundary cannot seam. */
export function sampleTerrainExact(x: number, z: number): TerrainSample {
  return evaluateTerrain(x, z);
}

export function sampleTerrain(x: number, z: number): TerrainSample {
  if (!inField(x, z)) return evaluateTerrain(x, z);
  const f = getField();
  return {
    height: sampleField(f.height, x, z),
    shore: sampleField(f.shore, x, z),
    elevation: sampleField(f.elevation, x, z),
    town: sampleField(f.town, x, z),
  };
}

export function terrainHeight(x: number, z: number) {
  if (!inField(x, z)) return evaluateTerrain(x, z).height;
  return sampleField(getField().height, x, z);
}

/** Geographic meters inland from the shoreline. Negative values are in the bay. */
export function shoreDistance(x: number, z: number) {
  if (!inField(x, z)) return evaluateTerrain(x, z).shore;
  return sampleField(getField().shore, x, z);
}

export function terrainSlope(x: number, z: number) {
  const e = 6;
  const dx = terrainHeight(x + e, z) - terrainHeight(x - e, z);
  const dz = terrainHeight(x, z + e) - terrainHeight(x, z - e);
  return Math.hypot(dx, dz) / (2 * e);
}

export const TERRAIN_FIELD = {
  resolution: FIELD_RES,
  min: FIELD_MIN,
  size: FIELD_MAX - FIELD_MIN,
} as const;

export function terrainFieldData() {
  return getField();
}

/* ------------------------------------------------------------------ */
/* Places and zones                                                    */
/* ------------------------------------------------------------------ */

export type Path2 = Array<[number, number]>;

function toWorldPath(path: number[][], stepM: number): Path2 {
  const local = toLocalPath(path);
  const out: Path2 = [];
  for (let i = 0; i < local.length - 1; i += 1) {
    const [ax, ay] = local[i];
    const [bx, by] = local[i + 1];
    const near = Math.min(Math.hypot(ax, ay), Math.hypot(bx, by)) < 1500;
    const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / (near ? Math.min(stepM, 40) : stepM)));
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      out.push(localToWorld(ax + (bx - ax) * t, ay + (by - ay) * t));
    }
  }
  const last = local[local.length - 1];
  out.push(localToWorld(last[0], last[1]));
  return out;
}

export const SHORELINE: Path2 = coastlineM.map(([e, n]) => localToWorld(e, n));

export const ROAD_NETWORK = {
  maharlika: toWorldPath(sariayaGeo.roads.maharlika, 120),
  ecoTourism: toWorldPath(sariayaGeo.roads.ecoTourism, 300),
  coastalAccess: toWorldPath(sariayaGeo.roads.coastalAccess, 120),
  lutucanGuisguis: toWorldPath(sariayaGeo.roads.lutucanGuisguis, 300),
  castanasLocal: sariayaGeo.roads.castanasLocal.map((path) => toWorldPath(path, 80)),
  streets: Object.fromEntries(
    Object.entries(sariayaGeo.streets).map(([name, paths]) => [
      name,
      paths.map((path) => toWorldPath(path, 60)),
    ]),
  ) as Record<string, Path2[]>,
};

/** Heading of General Luna Street through the core, derived from the road data. */
function streetHeading() {
  const path = toLocalPath(sariayaGeo.roads.maharlika);
  let best = 0;
  let bestDistance = Infinity;
  for (let i = 0; i < path.length - 1; i += 1) {
    const [ax, ay] = path[i];
    const [bx, by] = path[i + 1];
    const d = Math.hypot((ax + bx) / 2 - 150, (ay + by) / 2);
    if (d < bestDistance && bx > ax) {
      bestDistance = d;
      best = Math.atan2(by - ay, bx - ax);
    }
  }
  return best;
}

/** Street grid rotation about +Y, in radians. */
export const TOWN_GRID_ROTATION = streetHeading();

function nearestShorePoint(east: number, north: number) {
  let best = Infinity;
  let found: [number, number] = [east, north];
  let normal: [number, number] = [0, -1];
  for (let i = 0; i < coastlineM.length - 1; i += 1) {
    const [ax, ay] = coastlineM[i];
    const [bx, by] = coastlineM[i + 1];
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy;
    const t = Math.min(1, Math.max(0, ((east - ax) * vx + (north - ay) * vy) / len2));
    const px = ax + vx * t;
    const py = ay + vy * t;
    const d = Math.hypot(east - px, north - py);
    if (d < best) {
      best = d;
      found = [px, py];
      const l = Math.sqrt(len2);
      normal = [vy / l, -vx / l];
    }
  }
  return { point: found, seaward: normal };
}

const castanasM = geoToLocalMeters(barangayFacts.castanas.coordinates.lat, barangayFacts.castanas.coordinates.lng);
const castanasShoreM = nearestShorePoint(castanasM.east, castanasM.north);

/** Places a point offset from the Castañas shoreline, in geographic meters. */
export function shoreOffset(alongM: number, offshoreM: number): [number, number] {
  const [px, py] = castanasShoreM.point;
  const [nx, ny] = castanasShoreM.seaward;
  return localToWorld(px + alongM * -ny + nx * offshoreM, py + alongM * nx + ny * offshoreM);
}

const municipalShore = coastlineM.filter(([e]) => e > -7200 && e < 7000);

/** Point along the municipal shoreline (t in 0..1), offset seaward in geographic meters. */
export function shorelineOffsetAt(t: number, offshoreM: number): [number, number] {
  const f = Math.min(municipalShore.length - 1.001, t * (municipalShore.length - 1));
  const i = Math.floor(f);
  const [ax, ay] = municipalShore[i];
  const [bx, by] = municipalShore[i + 1];
  const u = f - i;
  const l = Math.hypot(bx - ax, by - ay) || 1;
  const nx = (by - ay) / l;
  const ny = -(bx - ax) / l;
  return localToWorld(ax + (bx - ax) * u + nx * offshoreM, ay + (by - ay) * u + ny * offshoreM);
}

const [coastX, coastZ] = shoreOffset(0, 0);
const [bayX, bayZ] = shoreOffset(0, 2500);
const [townX, townZ] = localToWorld(TOWN_CENTER_M.east, TOWN_CENTER_M.north);
const upland = place(barangayFacts["sampaloc-bogon"].coordinates);

/**
 * Small visual setbacks that keep landmark footprints clear of the street
 * they front. The recorded coordinates stay untouched in `heritage.ts`.
 */
function setback(point: GeoPoint, dx: number, dz: number): Vec3 {
  const [x, y, z] = place(point);
  return [x + dx, y, z + dz];
}

export const WORLD = {
  church: place(stopCoord("church")),
  plaza: place(stopCoord("plaza")),
  enriquez: setback(stopCoord("enriquez"), -1.5, -5),
  municipio: place(stopCoord("municipal-hall")),
  gala: place(stopCoord("gala-rodriguez")),
  villaSariaya: setback(stopCoord("villa-sariaya"), 3, -6),
  market: place(GEO_REFERENCES.market),
  castanas: castanasPlace,
  banahawFoothills: place(barangayFacts["concepcion-banahaw"].coordinates),
  upland,
  banahawMass: banahawPlace,
  /** Shoreline point nearest Castañas. */
  coast: [coastX, 0, coastZ] as Vec3,
  /** Point 2.5 km offshore from Castañas in Tayabas Bay. */
  bay: [bayX, 0, bayZ] as Vec3,
  townCenter: [townX, 0, townZ] as Vec3,
  terrainSize: LAYOUT.terrainHalfExtentUnits * 2,
} as const;

/** Outer world-space bounds of an axis-aligned geographic rectangle. */
function zoneBounds(minE: number, maxE: number, minN: number, maxN: number) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let a = 0; a <= 8; a += 1) {
    for (let b = 0; b <= 8; b += 1) {
      const [x, z] = localToWorld(mix(minE, maxE, a / 8), mix(minN, maxN, b / 8));
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z);
      maxZ = Math.max(maxZ, z);
    }
  }
  return { minX, maxX, minZ, maxZ, width: maxX - minX, depth: maxZ - minZ };
}

const banahawM = geoToLocalMeters(GEO_REFERENCES.banahaw.lat, GEO_REFERENCES.banahaw.lng);

export type ZoneId = "mountain" | "town" | "coastal";

export const ZONES = {
  mountain: {
    id: "mountain" as ZoneId,
    center: WORLD.banahawMass,
    /** Footprint of the Banahaw massif inside roughly 6 km of the summit. */
    bounds: zoneBounds(banahawM.east - 6500, banahawM.east + 5500, banahawM.north - 7500, banahawM.north + 6000),
  },
  town: {
    id: "town" as ZoneId,
    center: WORLD.townCenter,
    bounds: zoneBounds(
      TOWN_CENTER_M.east - TOWN_HALF_M.east,
      TOWN_CENTER_M.east + TOWN_HALF_M.east,
      TOWN_CENTER_M.north - TOWN_HALF_M.north,
      TOWN_CENTER_M.north + TOWN_HALF_M.north,
    ),
  },
  coastal: {
    id: "coastal" as ZoneId,
    center: WORLD.coast,
    /** Municipal shoreline from Manggalang-Kiling to Talaan Aplaya, plus the coastal band. */
    bounds: zoneBounds(-7000, 6500, -16200, -6200),
  },
} as const;

export function qualityFromViewport(width: number, reducedMotion: boolean): JourneyQuality {
  if (width < 768) return "mobile";
  if (width < 1100 || reducedMotion) return "tablet";
  return "desktop";
}

export const QUALITY = {
  desktop: {
    dpr: [1, 1.25] as [number, number],
    shadows: true,
    shadowMap: 2048,
    terrainSegments: 340,
    coconutCount: 260,
    treeCount: 1980,
    canopyCount: 1240,
    grassCount: 200,
    houseCount: 220,
    dof: false,
    waterDetail: 1,
    antialias: true,
  },
  tablet: {
    dpr: [1, 1.15] as [number, number],
    shadows: true,
    shadowMap: 1024,
    terrainSegments: 240,
    coconutCount: 160,
    treeCount: 1100,
    canopyCount: 680,
    grassCount: 120,
    houseCount: 150,
    dof: false,
    waterDetail: 1,
    antialias: true,
  },
  mobile: {
    dpr: [1, 1] as [number, number],
    shadows: false,
    shadowMap: 512,
    terrainSegments: 220,
    coconutCount: 90,
    treeCount: 460,
    canopyCount: 280,
    grassCount: 50,
    houseCount: 100,
    dof: false,
    waterDetail: 1,
    antialias: true,
  },
} as const;
