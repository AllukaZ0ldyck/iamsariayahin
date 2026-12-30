import poblacionBarangays from "@/data/poblacionBarangays.json";
import poblacionOsm from "@/data/poblacionOsm.json";
import {
  geoToLocalMeters,
  geoToWorld,
  ROAD_NETWORK,
  sampleTerrain,
  WORLD,
  type JourneyQuality,
  type Path2,
} from "@/data/journeyWorld";
import { SCALE } from "@/data/worldScale";

export type BuildingCategory = "residential" | "commercial" | "institutional";
export type BuildingSource = "osm" | "derived";
export type RoofForm = "hip" | "gable" | "low" | "flat" | "shed";

export type MassingBuilding = {
  id: string;
  source: BuildingSource;
  category: BuildingCategory;
  ring: Array<[number, number]>;
  holes: Array<Array<[number, number]>>;
  height: number;
  roofHeight: number;
  roofForm: RoofForm;
  overhang: number;
  wall: string;
  roof: string;
};

export type TownStreet = {
  name: string;
  highway: string;
  width: number;
  sidewalk: number;
  path: Path2;
};

export type LandmarkReservation = {
  id: string;
  x: number;
  z: number;
  radius: number;
};

export type PoblacionLayout = {
  buildings: MassingBuilding[];
  streets: TownStreet[];
  reservations: LandmarkReservation[];
  stats: {
    osmBuildings: number;
    derivedBuildings: number;
    skippedLandmarks: number;
    skippedOutside: number;
    byCategory: Record<BuildingCategory, number>;
    osmByCategory: Record<BuildingCategory, number>;
    derivedByCategory: Record<BuildingCategory, number>;
    osmByBarangay: Record<string, number>;
    byRoof: Record<RoofForm, number>;
    streets: number;
  };
};

type LatLng = [number, number];
type OsmBuilding = {
  id: number;
  k: string;
  r: LatLng[];
  h?: LatLng[][];
  n?: string;
  a?: string;
  s?: string;
  t?: string;
  o?: string;
};
type OsmStreet = {
  id: number;
  h: string;
  p: LatLng[];
  n?: string;
};
type OsmFile = {
  buildings: OsmBuilding[];
  streets: OsmStreet[];
};
type BarangayFile = {
  barangays: Array<{ name: string; ring: LatLng[] }>;
};

const osm = poblacionOsm as unknown as OsmFile;
const barangays = (poblacionBarangays as unknown as BarangayFile).barangays;

const LANDMARK_NAMES = new Set([
  "Saint Francis of Assisi Parish Church",
  "Natalio Enriquez House",
  "Sariaya Municipal Hall",
]);

const SECONDARY_STREETS = new Set([
  "Rizal Street",
  "Mabini Street",
  "Quezon Avenue",
  "Bonifacio Street",
  "Gomez Street",
  "General Luna Street",
  "Maharlika Highway",
  "Daliz Street",
  "Burgos Street",
]);

const WALLS = {
  residential: [
    "#efe6d2",
    "#e6d7bf",
    "#f3eee4",
    "#ddd0ba",
    "#e9dcc8",
    "#e4d5c4",
    "#d9cbb6",
    "#f0e8da",
    "#e2d3c0",
    "#d5cfc4",
    "#ddd8ce",
    "#e8dccb",
  ],
  commercial: ["#d9d4cb", "#cfc9be", "#c6c1b7", "#ddd8cf", "#c9c4ba", "#d4cfc6", "#beb9b0", "#d2cdc3"],
  institutional: ["#efe8d8", "#e4dccb", "#f2eee6", "#e6e1d6", "#ddd6c8", "#e9e3d6"],
} as const;

const ROOFS = {
  residential: ["#8a5340", "#7c4c3c", "#915844", "#7a6a5c", "#6e675c", "#8a7a68", "#6d7268", "#74685c"],
  commercial: ["#7a7e80", "#86817a", "#6c7072", "#8a847c", "#737678", "#7d7872"],
  institutional: ["#6d675f", "#7a746c", "#5f5a54", "#78736c", "#736e66"],
} as const;

export const LANDMARK_RESERVATIONS: LandmarkReservation[] = [
  { id: "church", x: WORLD.church[0], z: WORLD.church[2], radius: 42 },
  { id: "plaza", x: WORLD.plaza[0], z: WORLD.plaza[2], radius: 24 },
  { id: "enriquez", x: WORLD.enriquez[0], z: WORLD.enriquez[2], radius: 20 },
  { id: "municipio", x: WORLD.municipio[0], z: WORLD.municipio[2], radius: 28 },
  { id: "gala", x: WORLD.gala[0], z: WORLD.gala[2], radius: 24 },
  { id: "villaSariaya", x: WORLD.villaSariaya[0], z: WORLD.villaSariaya[2], radius: 22 },
  { id: "market", x: WORLD.market[0], z: WORLD.market[2], radius: 26 },
];

function hash01(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pointInRing(lat: number, lng: number, ring: LatLng[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [ay, ax] = ring[i];
    const [by, bx] = ring[j];
    if (ay > lat !== by > lat && lng < ((bx - ax) * (lat - ay)) / (by - ay + 1e-18) + ax) {
      inside = !inside;
    }
  }
  return inside;
}

function distToRingM(lat: number, lng: number, ring: LatLng[]) {
  const p = geoToLocalMeters(lat, lng);
  let best = Infinity;
  for (let i = 0; i < ring.length - 1; i += 1) {
    const a = geoToLocalMeters(ring[i][0], ring[i][1]);
    const b = geoToLocalMeters(ring[i + 1][0], ring[i + 1][1]);
    const vx = b.east - a.east;
    const vy = b.north - a.north;
    const len2 = vx * vx + vy * vy || 1;
    const t = Math.min(1, Math.max(0, ((p.east - a.east) * vx + (p.north - a.north) * vy) / len2));
    const d = Math.hypot(p.east - (a.east + vx * t), p.north - (a.north + vy * t));
    if (d < best) best = d;
  }
  return best;
}

function locateBarangay(lat: number, lng: number) {
  for (const barangay of barangays) {
    if (pointInRing(lat, lng, barangay.ring)) return barangay.name;
  }
  return null;
}

function inTownExtent(lat: number, lng: number) {
  if (locateBarangay(lat, lng)) return true;
  return barangays.some((barangay) => distToRingM(lat, lng, barangay.ring) <= 140);
}

function ringCentroid(ring: LatLng[]): LatLng {
  let lat = 0;
  let lng = 0;
  const n = Math.max(1, ring.length - (ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1] ? 1 : 0));
  for (let i = 0; i < n; i += 1) {
    lat += ring[i][0];
    lng += ring[i][1];
  }
  return [lat / n, lng / n];
}

function ringAreaM2(ring: LatLng[]) {
  if (ring.length < 4) return 0;
  const origin = geoToLocalMeters(ring[0][0], ring[0][1]);
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    const a = geoToLocalMeters(ring[i][0], ring[i][1]);
    const b = geoToLocalMeters(ring[i + 1][0], ring[i + 1][1]);
    area += (a.east - origin.east) * (b.north - origin.north) - (b.east - origin.east) * (a.north - origin.north);
  }
  return Math.abs(area) / 2;
}

function toWorldRing(ring: LatLng[]): Array<[number, number]> {
  const closed =
    ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1];
  const pts = closed ? ring.slice(0, -1) : ring;
  return pts.map(([lat, lng]) => {
    const [x, , z] = geoToWorld(lat, lng);
    return [x, z];
  });
}

function worldCentroid(ring: Array<[number, number]>): [number, number] {
  let x = 0;
  let z = 0;
  for (const [px, pz] of ring) {
    x += px;
    z += pz;
  }
  return [x / ring.length, z / ring.length];
}

function reserved(x: number, z: number, ring?: Array<[number, number]>) {
  return LANDMARK_RESERVATIONS.some((item) => {
    if (Math.hypot(x - item.x, z - item.z) < item.radius) return true;
    if (!ring) return false;
    if (ring.some(([px, pz]) => Math.hypot(px - item.x, pz - item.z) < item.radius * 0.72)) return true;
    return false;
  });
}

function nearGeneralLuna(lat: number, lng: number) {
  const { east, north } = geoToLocalMeters(lat, lng);
  // General Luna / Maharlika runs roughly east-west through the church corridor.
  return Math.abs(north - 20) < 55 && east > -180 && east < 620;
}

function classify(building: OsmBuilding, area: number, lat: number, lng: number): BuildingCategory {
  const kind = building.k;
  if (
    kind === "school" ||
    kind === "church" ||
    kind === "chapel" ||
    kind === "civic" ||
    building.a === "townhall" ||
    building.a === "school" ||
    building.a === "place_of_worship" ||
    building.a === "fire_station" ||
    building.a === "police" ||
    building.a === "community_centre" ||
    building.a === "clinic"
  ) {
    return "institutional";
  }
  if (
    kind === "commercial" ||
    kind === "retail" ||
    Boolean(building.s) ||
    building.a === "bank" ||
    building.a === "fuel" ||
    building.a === "fast_food" ||
    building.a === "restaurant" ||
    building.a === "marketplace"
  ) {
    return "commercial";
  }
  if (nearGeneralLuna(lat, lng) && area >= 70) return "commercial";
  if (area >= 420) return "institutional";
  return "residential";
}

function pickRoofForm(
  category: BuildingCategory,
  salt: number,
  area: number,
  holes: number,
): RoofForm {
  if (holes > 0) return "flat";
  const u = hash01(salt + 29);
  if (category === "commercial") {
    if (u < 0.34) return "flat";
    if (u < 0.7) return "low";
    return "shed";
  }
  if (category === "institutional") {
    if (area > 380 || u < 0.52) return "flat";
    return "low";
  }
  if (u < 0.4) return "hip";
  if (u < 0.7) return "gable";
  if (u < 0.9) return "low";
  return "flat";
}

function massingFor(
  id: string,
  source: BuildingSource,
  category: BuildingCategory,
  ring: Array<[number, number]>,
  holes: Array<Array<[number, number]>>,
  area: number,
  salt: number,
  distCenter: number,
): MassingBuilding {
  const u = hash01(salt);
  const v = hash01(salt + 19);
  const w = hash01(salt + 41);
  const [cx, cz] = worldCentroid(ring);
  const dChurch = Math.hypot(cx - WORLD.church[0], cz - WORLD.church[2]);
  const roofForm = pickRoofForm(category, salt, area, holes.length);
  let height: number;
  let roofHeight: number;
  let overhang: number;

  if (category === "commercial") {
    height = 4.9 + u * 3.6 + (area > 220 ? 0.85 : 0) + (nearWorldCommercial(cx, cz) ? 0.4 : 0);
    if (roofForm === "flat") roofHeight = 0.3 + v * 0.18;
    else if (roofForm === "shed") roofHeight = 1.05 + v * 0.7;
    else roofHeight = 0.95 + v * 0.62;
    overhang = roofForm === "flat" ? 0.12 + w * 0.1 : 0.26 + w * 0.22;
  } else if (category === "institutional") {
    height = 6.5 + u * 3.4 + (area > 500 ? 1.15 : 0);
    roofHeight = roofForm === "flat" ? 0.32 + v * 0.18 : 0.85 + v * 0.55;
    overhang = roofForm === "flat" ? 0.14 + w * 0.1 : 0.28 + w * 0.18;
  } else {
    const fringe = distCenter > 420;
    const storeys = fringe ? (u > 0.74 ? 2 : 1) : u > 0.4 ? 2 : 1;
    height = SCALE.residence.storey * storeys * (0.9 + v * 0.18);
    if (roofForm === "flat") roofHeight = 0.22 + w * 0.12;
    else if (roofForm === "low") roofHeight = 0.92 + hash01(salt + 7) * 0.48;
    else if (roofForm === "gable") roofHeight = 1.75 + hash01(salt + 7) * 1.15;
    else roofHeight = 1.55 + hash01(salt + 7) * 1.05;
    overhang = roofForm === "flat" ? 0.1 + w * 0.08 : 0.42 + w * 0.34;
  }

  if (dChurch < 95 && category !== "institutional") height = Math.min(height, 6.6);
  if (distCenter > 520) height *= 0.9;

  const walls = WALLS[category];
  const roofs = ROOFS[category];
  return {
    id,
    source,
    category,
    ring,
    holes,
    height,
    roofHeight,
    roofForm,
    overhang,
    wall: walls[Math.floor(hash01(salt + 3) * walls.length)],
    roof: roofs[Math.floor(hash01(salt + 11) * roofs.length)],
  };
}

function streetWidth(highway: string, name: string) {
  if (highway === "service") return 3.3;
  if (highway === "tertiary" || SECONDARY_STREETS.has(name)) return 6.5;
  if (highway === "unclassified") return 6.1;
  return 5.6;
}

function sidewalkWidth(highway: string, name: string) {
  if (highway === "service") return 0;
  if (highway === "tertiary" || SECONDARY_STREETS.has(name)) return 1.15;
  return 0.9;
}

function skipStreet(street: OsmStreet) {
  const name = street.n ?? "";
  if (street.h === "primary") return true;
  if (name === "General Luna Street" || name === "Maharlika Highway") return true;
  if (name === "Mabini Extension") return true;
  return false;
}

function toWorldPath(path: LatLng[]): Path2 {
  return path.map(([lat, lng]) => {
    const [x, , z] = geoToWorld(lat, lng);
    return [x, z];
  });
}

function pointInWorldRing(x: number, z: number, ring: Array<[number, number]>) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [ax, az] = ring[i];
    const [bx, bz] = ring[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az + 1e-18) + ax) inside = !inside;
  }
  return inside;
}

function orientedLot(
  cx: number,
  cz: number,
  rotation: number,
  width: number,
  depth: number,
): Array<[number, number]> {
  const hw = width / 2;
  const hd = depth / 2;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const corners: Array<[number, number]> = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ];
  return corners.map(([lx, lz]) => [cx + lx * cos - lz * sin, cz + lx * sin + lz * cos]);
}

function buildOsmBuildings(quality: JourneyQuality) {
  const buildings: MassingBuilding[] = [];
  const osmCentroids: Array<[number, number]> = [];
  const osmByBarangay: Record<string, number> = {};
  let skippedLandmarks = 0;
  let skippedOutside = 0;
  const minArea = quality === "mobile" ? 28 : 16;

  for (const item of osm.buildings) {
    const [lat, lng] = ringCentroid(item.r);
    const area = ringAreaM2(item.r);
    if (area < minArea) continue;
    if (item.k === "roof" && area < 180) continue;
    if (!inTownExtent(lat, lng)) {
      skippedOutside += 1;
      continue;
    }
    const ring = toWorldRing(item.r);
    if (ring.length < 3) continue;
    const [x, z] = worldCentroid(ring);
    if (LANDMARK_NAMES.has(item.n ?? "") || reserved(x, z, ring)) {
      skippedLandmarks += 1;
      continue;
    }
    if (sampleTerrain(x, z).shore < 40) continue;
    const category = classify(item, area, lat, lng);
    const holes = (item.h ?? []).map(toWorldRing).filter((hole) => hole.length >= 3);
    const distCenter = Math.hypot(x - WORLD.townCenter[0], z - WORLD.townCenter[2]);
    buildings.push(massingFor(`osm-${item.id}`, "osm", category, ring, holes, area, item.id, distCenter));
    osmCentroids.push([x, z]);
    const bgy = locateBarangay(lat, lng) ?? "fringe";
    osmByBarangay[bgy] = (osmByBarangay[bgy] ?? 0) + 1;
  }

  return { buildings, osmCentroids, osmByBarangay, skippedLandmarks, skippedOutside };
}

type DerivedCandidate = {
  x: number;
  z: number;
  rotation: number;
  street: string;
  localOsm: number;
  distCenter: number;
  side: number;
  run: number;
};

function densityKeep(distCenter: number) {
  if (distCenter < 220) return 0.76;
  if (distCenter < 340) return 0.68;
  if (distCenter < 470) return 0.5;
  if (distCenter < 620) return 0.3;
  return 0.14;
}

function buildDerivedBuildings(
  quality: JourneyQuality,
  streets: TownStreet[],
  osmCentroids: Array<[number, number]>,
  existing: MassingBuilding[],
) {
  const rand = seeded(31);
  const derived: MassingBuilding[] = [];
  const taken: Array<[number, number]> = [...osmCentroids];
  const maxDerived = quality === "desktop" ? 380 : quality === "tablet" ? 250 : 150;
  const spacing = quality === "mobile" ? 20 : 13;
  const candidates: DerivedCandidate[] = [];

  const occupied = (x: number, z: number, radius: number) =>
    taken.some(([tx, tz]) => (tx - x) ** 2 + (tz - z) ** 2 < radius * radius);

  for (const street of streets) {
    if (street.highway === "service") continue;
    const path = street.path;
    if (path.length < 2) continue;
    let run = 0;
    for (let i = 0; i < path.length - 1; i += 1) {
      const [ax, az] = path[i];
      const [bx, bz] = path[i + 1];
      const dx = bx - ax;
      const dz = bz - az;
      const len = Math.hypot(dx, dz);
      if (len < 1) continue;
      const tx = dx / len;
      const tz = dz / len;
      const steps = Math.max(1, Math.floor(len / spacing));
      for (let s = 0; s < steps; s += 1) {
        run += 1;
        const t = (s + 0.5) / steps;
        const x0 = ax + dx * t;
        const z0 = az + dz * t;
        if (sampleTerrain(x0, z0).town < 0.28) continue;
        const distCenter = Math.hypot(x0 - WORLD.townCenter[0], z0 - WORLD.townCenter[2]);
        if (rand() > densityKeep(distCenter)) continue;

        for (const side of [-1, 1] as const) {
          if (rand() < (distCenter > 500 ? 0.38 : distCenter > 360 ? 0.18 : 0.1)) continue;
          const commercialFront = street.name === "General Luna Street" || SECONDARY_STREETS.has(street.name);
          const setback =
            street.width / 2 +
            street.sidewalk +
            (commercialFront ? 2.6 : 3.8) +
            rand() * (commercialFront ? 1.8 : 3.2) +
            (rand() < 0.18 ? 3.4 : 0);
          const x = x0 + -tz * setback * side;
          const z = z0 + tx * setback * side;
          if (sampleTerrain(x, z).town < 0.3) continue;
          if (reserved(x, z)) continue;
          const localOsm = osmCentroids.filter(([ox, oz]) => (ox - x) ** 2 + (oz - z) ** 2 < 32 * 32).length;
          if (localOsm >= 2) continue;
          if (existing.some((building) => pointInWorldRing(x, z, building.ring))) continue;
          candidates.push({
            x,
            z,
            rotation: Math.atan2(tz, tx),
            street: street.name,
            localOsm,
            distCenter,
            side,
            run,
          });
        }
      }
    }
  }

  // Fill mapped gaps along General Luna / Maharlika so the commercial spine reads as a street.
  const highway = ROAD_NETWORK.maharlika;
  for (let i = 1; i < highway.length - 1; i += 1) {
    const [x0, z0] = highway[i];
    if (sampleTerrain(x0, z0).town < 0.35) continue;
    const [ax, az] = highway[i - 1];
    const [bx, bz] = highway[i + 1];
    const tx = bx - ax;
    const tz = bz - az;
    const tl = Math.hypot(tx, tz) || 1;
    for (const side of [-1, 1] as const) {
      const setback = 11.4 / 2 + 1.4 + 3.4;
      const x = x0 + (-tz / tl) * setback * side;
      const z = z0 + (tx / tl) * setback * side;
      if (reserved(x, z)) continue;
      const localOsm = osmCentroids.filter(([ox, oz]) => (ox - x) ** 2 + (oz - z) ** 2 < 22 * 22).length;
      if (localOsm >= 1) continue;
      if (existing.some((building) => pointInWorldRing(x, z, building.ring))) continue;
      candidates.push({
        x,
        z,
        rotation: Math.atan2(tz / tl, tx / tl),
        street: "General Luna Street",
        localOsm: 0,
        distCenter: Math.hypot(x - WORLD.townCenter[0], z - WORLD.townCenter[2]) - 40,
        side,
        run: i,
      });
    }
  }

  candidates.sort((a, b) => a.localOsm - b.localOsm || a.distCenter - b.distCenter);

  for (const candidate of candidates) {
    if (derived.length >= maxDerived) break;
    const { x, z, distCenter } = candidate;
    if (occupied(x, z, distCenter < 300 ? 12.2 : distCenter < 480 ? 15.4 : 18.5)) continue;
    const commercial = candidate.street === "General Luna Street" || (nearWorldCommercial(x, z) && rand() < 0.55);
    const category: BuildingCategory = commercial ? "commercial" : "residential";
    const fringe = distCenter > 460;
    const width =
      (category === "commercial" ? 7.4 : fringe ? 6.2 : 6.8) +
      rand() * (category === "commercial" ? 5.2 : fringe ? 2.6 : 3.6);
    const depth =
      (category === "commercial" ? 10.2 : fringe ? 7.2 : 8.1) + rand() * (category === "commercial" ? 5.4 : 4.2);
    const ring = orientedLot(x, z, candidate.rotation, width, depth);
    if (ring.some(([px, pz]) => reserved(px, pz))) continue;
    taken.push([x, z]);
    derived.push(
      massingFor(
        `derived-${candidate.street}-${candidate.run}-${candidate.side}`,
        "derived",
        category,
        ring,
        [],
        width * depth,
        candidate.run * 17 + (candidate.side + 1) * 91,
        distCenter,
      ),
    );
  }
  return derived;
}

function nearWorldCommercial(x: number, z: number) {
  const dHighway = Math.hypot(x - WORLD.market[0], z - WORLD.market[2]);
  const dChurch = Math.hypot(x - WORLD.church[0], z - WORLD.church[2]);
  return dHighway < 90 || dChurch < 160;
}

export function buildTownStreets(): TownStreet[] {
  const streets: TownStreet[] = [];
  for (const street of osm.streets) {
    if (skipStreet(street)) continue;
    const path = toWorldPath(street.p);
    if (path.length < 2) continue;
    const mid = path[Math.floor(path.length / 2)];
    const { east, north } = (() => {
      const sample = street.p[Math.floor(street.p.length / 2)];
      return geoToLocalMeters(sample[0], sample[1]);
    })();
    if (!inTownExtent(street.p[Math.floor(street.p.length / 2)][0], street.p[Math.floor(street.p.length / 2)][1])) {
      // Keep short connectors that still touch the town shelf.
      if (sampleTerrain(mid[0], mid[1]).town < 0.12 && Math.hypot(east, north) > 1600) continue;
    }
    const name = street.n ?? `${street.h}-${street.id}`;
    streets.push({
      name,
      highway: street.h,
      width: streetWidth(street.h, name),
      sidewalk: sidewalkWidth(street.h, name),
      path,
    });
  }
  return streets;
}

function emptyRoofCounts(): Record<RoofForm, number> {
  return { hip: 0, gable: 0, low: 0, flat: 0, shed: 0 };
}

export function buildPoblacionLayout(quality: JourneyQuality): PoblacionLayout {
  const streets = buildTownStreets();
  const osmResult = buildOsmBuildings(quality);
  const derived = buildDerivedBuildings(quality, streets, osmResult.osmCentroids, osmResult.buildings);
  const buildings = [...osmResult.buildings, ...derived];
  const byCategory: Record<BuildingCategory, number> = {
    residential: 0,
    commercial: 0,
    institutional: 0,
  };
  const osmByCategory: Record<BuildingCategory, number> = {
    residential: 0,
    commercial: 0,
    institutional: 0,
  };
  const derivedByCategory: Record<BuildingCategory, number> = {
    residential: 0,
    commercial: 0,
    institutional: 0,
  };
  const byRoof = emptyRoofCounts();
  for (const building of buildings) {
    byCategory[building.category] += 1;
    byRoof[building.roofForm] += 1;
    if (building.source === "osm") osmByCategory[building.category] += 1;
    else derivedByCategory[building.category] += 1;
  }
  return {
    buildings,
    streets,
    reservations: LANDMARK_RESERVATIONS,
    stats: {
      osmBuildings: osmResult.buildings.length,
      derivedBuildings: derived.length,
      skippedLandmarks: osmResult.skippedLandmarks,
      skippedOutside: osmResult.skippedOutside,
      byCategory,
      osmByCategory,
      derivedByCategory,
      osmByBarangay: osmResult.osmByBarangay,
      byRoof,
      streets: streets.length,
    },
  };
}
