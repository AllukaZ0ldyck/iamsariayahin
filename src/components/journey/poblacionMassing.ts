import * as THREE from "three";
import { terrainHeight, type JourneyQuality } from "@/data/journeyWorld";
import type { MassingBuilding, RoofForm } from "@/data/poblacionLayout";

type Ring = Array<[number, number]>;

type MeshBuild = {
  positions: number[];
  colors: number[];
  indices: number[];
};

type Obb = {
  cx: number;
  cz: number;
  ux: number;
  uz: number;
  vx: number;
  vz: number;
  hu: number;
  hv: number;
};

function signedArea(ring: Ring) {
  let area = 0;
  for (let i = 0; i < ring.length; i += 1) {
    const [ax, az] = ring[i];
    const [bx, bz] = ring[(i + 1) % ring.length];
    area += ax * bz - bx * az;
  }
  return area / 2;
}

function ensureCcw(ring: Ring) {
  return signedArea(ring) < 0 ? [...ring].reverse() : ring;
}

function ensureCw(ring: Ring) {
  return signedArea(ring) > 0 ? [...ring].reverse() : ring;
}

function pointInRing(x: number, z: number, ring: Ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [ax, az] = ring[i];
    const [bx, bz] = ring[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az + 1e-18) + ax) inside = !inside;
  }
  return inside;
}

function centroid(ring: Ring): [number, number] {
  let x = 0;
  let z = 0;
  for (const [px, pz] of ring) {
    x += px;
    z += pz;
  }
  return [x / ring.length, z / ring.length];
}

function groundY(ring: Ring) {
  const [cx, cz] = centroid(ring);
  let min = terrainHeight(cx, cz);
  for (const [x, z] of ring) min = Math.min(min, terrainHeight(x, z));
  return min - 0.45;
}

function ringArea(ring: Ring) {
  return Math.abs(signedArea(ring));
}

function orientedBox(ring: Ring): Obb {
  const [cx, cz] = centroid(ring);
  let xx = 0;
  let xz = 0;
  let zz = 0;
  for (const [x, z] of ring) {
    const dx = x - cx;
    const dz = z - cz;
    xx += dx * dx;
    xz += dx * dz;
    zz += dz * dz;
  }
  const angle = 0.5 * Math.atan2(2 * xz, xx - zz);
  let ux = Math.cos(angle);
  let uz = Math.sin(angle);
  let vx = -uz;
  let vz = ux;
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (const [x, z] of ring) {
    const dx = x - cx;
    const dz = z - cz;
    const u = dx * ux + dz * uz;
    const v = dx * vx + dz * vz;
    minU = Math.min(minU, u);
    maxU = Math.max(maxU, u);
    minV = Math.min(minV, v);
    maxV = Math.max(maxV, v);
  }
  let hu = (maxU - minU) / 2;
  let hv = (maxV - minV) / 2;
  const midU = (minU + maxU) / 2;
  const midV = (minV + maxV) / 2;
  const ocx = cx + ux * midU + vx * midV;
  const ocz = cz + uz * midU + vz * midV;
  if (hv > hu) {
    const swapU = ux;
    const swapZ = uz;
    ux = vx;
    uz = vz;
    vx = -swapU;
    vz = -swapZ;
    const swapH = hu;
    hu = hv;
    hv = swapH;
  }
  return { cx: ocx, cz: ocz, ux, uz, vx, vz, hu: Math.max(hu, 0.8), hv: Math.max(hv, 0.8) };
}

export function ringRectangularity(ring: Ring) {
  if (ring.length < 3) return 0;
  const box = orientedBox(ring);
  return ringArea(ring) / Math.max(1, box.hu * box.hv * 4);
}

function localPoint(box: Obb, u: number, v: number): [number, number] {
  return [box.cx + box.ux * u + box.vx * v, box.cz + box.uz * u + box.vz * v];
}

function expandRing(ring: Ring, amount: number): Ring {
  if (amount <= 0.01) return ring;
  const [cx, cz] = centroid(ring);
  return ring.map(([x, z]) => {
    const dx = x - cx;
    const dz = z - cz;
    const len = Math.hypot(dx, dz) || 1;
    return [x + (dx / len) * amount, z + (dz / len) * amount];
  });
}

function insetRing(ring: Ring, factor: number): Ring {
  const [cx, cz] = centroid(ring);
  const t = Math.min(0.82, Math.max(0.18, factor));
  return ring.map(([x, z]) => [cx + (x - cx) * (1 - t), cz + (z - cz) * (1 - t)]);
}

function pushVertex(mesh: MeshBuild, x: number, y: number, z: number, color: THREE.Color) {
  mesh.positions.push(x, y, z);
  mesh.colors.push(color.r, color.g, color.b);
  return mesh.positions.length / 3 - 1;
}

function addTri(
  mesh: MeshBuild,
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number],
  color: THREE.Color,
) {
  const ia = pushVertex(mesh, a[0], a[1], a[2], color);
  const ib = pushVertex(mesh, b[0], b[1], b[2], color);
  const ic = pushVertex(mesh, c[0], c[1], c[2], color);
  mesh.indices.push(ia, ib, ic);
}

function addQuad(
  mesh: MeshBuild,
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number],
  d: [number, number, number],
  color: THREE.Color,
) {
  addTri(mesh, a, b, c, color);
  addTri(mesh, a, c, d, color);
}

function addWalls(mesh: MeshBuild, ring: Ring, y0: number, y1: number, color: THREE.Color) {
  for (let i = 0; i < ring.length; i += 1) {
    const [ax, az] = ring[i];
    const [bx, bz] = ring[(i + 1) % ring.length];
    addQuad(mesh, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], color);
  }
}

function addFlatRoof(mesh: MeshBuild, ring: Ring, holes: Ring[], y: number, color: THREE.Color) {
  const contour = ensureCcw(ring).map(([x, z]) => new THREE.Vector2(x, z));
  const holePaths = holes.map((hole) => ensureCw(hole).map(([x, z]) => new THREE.Vector2(x, z)));
  const faces = THREE.ShapeUtils.triangulateShape(contour, holePaths);
  const verts = [...contour, ...holePaths.flat()];
  const base = mesh.positions.length / 3;
  for (const v of verts) pushVertex(mesh, v.x, y, v.y, color);
  for (const [a, b, c] of faces) mesh.indices.push(base + a, base + b, base + c);
}

function addRingHip(mesh: MeshBuild, ring: Ring, y: number, roofHeight: number, color: THREE.Color) {
  const ccw = ensureCcw(ring);
  const [cx, cz] = centroid(ccw);
  if (!pointInRing(cx, cz, ccw) || ccw.length > 12) {
    addFlatRoof(mesh, ccw, [], y + 0.18, color);
    return;
  }
  const ridge = insetRing(ccw, 0.46);
  const eaveIdx: number[] = [];
  const ridgeIdx: number[] = [];
  for (const [x, z] of ccw) eaveIdx.push(pushVertex(mesh, x, y, z, color));
  for (const [x, z] of ridge) ridgeIdx.push(pushVertex(mesh, x, y + roofHeight, z, color));
  for (let i = 0; i < ccw.length; i += 1) {
    const n = (i + 1) % ccw.length;
    mesh.indices.push(eaveIdx[i], ridgeIdx[i], ridgeIdx[n], eaveIdx[i], ridgeIdx[n], eaveIdx[n]);
  }
  const cap = ridge.map(([x, z]) => new THREE.Vector2(x, z));
  const faces = THREE.ShapeUtils.triangulateShape(cap, []);
  const base = mesh.positions.length / 3;
  for (const v of cap) pushVertex(mesh, v.x, y + roofHeight, v.y, color);
  for (const [a, b, c] of faces) mesh.indices.push(base + a, base + b, base + c);
}

function addObbGable(
  roofs: MeshBuild,
  walls: MeshBuild,
  box: Obb,
  y: number,
  roofHeight: number,
  overhang: number,
  roofColor: THREE.Color,
  wallColor: THREE.Color,
) {
  const hu = box.hu + overhang;
  const hv = box.hv + overhang * 0.72;
  const ridgeY = y + roofHeight;
  const [x0, z0] = localPoint(box, -hu, -hv);
  const [x1, z1] = localPoint(box, hu, -hv);
  const [x2, z2] = localPoint(box, hu, hv);
  const [x3, z3] = localPoint(box, -hu, hv);
  const [rx0, rz0] = localPoint(box, -hu, 0);
  const [rx1, rz1] = localPoint(box, hu, 0);
  addQuad(roofs, [x0, y, z0], [x1, y, z1], [rx1, ridgeY, rz1], [rx0, ridgeY, rz0], roofColor);
  addQuad(roofs, [x3, y, z3], [rx0, ridgeY, rz0], [rx1, ridgeY, rz1], [x2, y, z2], roofColor);
  addTri(walls, [x0, y, z0], [rx0, ridgeY, rz0], [x3, y, z3], wallColor);
  addTri(walls, [x1, y, z1], [x2, y, z2], [rx1, ridgeY, rz1], wallColor);
}

function addObbHip(
  mesh: MeshBuild,
  box: Obb,
  y: number,
  roofHeight: number,
  overhang: number,
  color: THREE.Color,
) {
  const hu = box.hu + overhang;
  const hv = box.hv + overhang * 0.78;
  const ridgeHalf = Math.max(0.35, hu - hv * 0.92);
  const ridgeY = y + roofHeight;
  const [x0, z0] = localPoint(box, -hu, -hv);
  const [x1, z1] = localPoint(box, hu, -hv);
  const [x2, z2] = localPoint(box, hu, hv);
  const [x3, z3] = localPoint(box, -hu, hv);
  const [rx0, rz0] = localPoint(box, -ridgeHalf, 0);
  const [rx1, rz1] = localPoint(box, ridgeHalf, 0);
  addQuad(mesh, [x0, y, z0], [x1, y, z1], [rx1, ridgeY, rz1], [rx0, ridgeY, rz0], color);
  addQuad(mesh, [x3, y, z3], [rx0, ridgeY, rz0], [rx1, ridgeY, rz1], [x2, y, z2], color);
  addTri(mesh, [x0, y, z0], [rx0, ridgeY, rz0], [x3, y, z3], color);
  addTri(mesh, [x1, y, z1], [x2, y, z2], [rx1, ridgeY, rz1], color);
}

function addObbShed(
  mesh: MeshBuild,
  box: Obb,
  y: number,
  roofHeight: number,
  overhang: number,
  color: THREE.Color,
) {
  const hu = box.hu + overhang;
  const hv = box.hv + overhang * 0.7;
  const high = y + roofHeight;
  const low = y + roofHeight * 0.28;
  const [x0, z0] = localPoint(box, -hu, -hv);
  const [x1, z1] = localPoint(box, hu, -hv);
  const [x2, z2] = localPoint(box, hu, hv);
  const [x3, z3] = localPoint(box, -hu, hv);
  addQuad(mesh, [x0, high, z0], [x1, high, z1], [x2, low, z2], [x3, low, z3], color);
}

function addParapet(mesh: MeshBuild, ring: Ring, y: number, height: number, color: THREE.Color) {
  addWalls(mesh, ring, y, y + height, color);
}

function resolveRoofForm(building: MassingBuilding, rectangularity: number): RoofForm {
  if (building.holes.length > 0) return "flat";
  if (building.ring.length > 10) return building.roofForm === "flat" ? "flat" : "hip";
  if (rectangularity < 0.78 && (building.roofForm === "gable" || building.roofForm === "shed")) {
    return building.roofForm === "shed" ? "low" : "hip";
  }
  return building.roofForm;
}

function toGeometry(mesh: MeshBuild) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(mesh.positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(mesh.colors, 3));
  geometry.setIndex(mesh.indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export function buildMassingGeometries(buildings: MassingBuilding[], quality: JourneyQuality = "desktop") {
  const walls: MeshBuild = { positions: [], colors: [], indices: [] };
  const roofs: MeshBuild = { positions: [], colors: [], indices: [] };
  const wallColor = new THREE.Color();
  const roofColor = new THREE.Color();
  const parapets = quality !== "mobile";

  for (const building of buildings) {
    if (building.ring.length < 3) continue;
    const ring = ensureCcw(building.ring);
    const y0 = groundY(ring);
    const y1 = y0 + building.height + 0.45;
    wallColor.set(building.wall);
    roofColor.set(building.roof);
    addWalls(walls, ring, y0, y1, wallColor);
    for (const hole of building.holes) addWalls(walls, ensureCw(hole), y0, y1, wallColor);

    const rectangularity = ringRectangularity(ring);
    const form = resolveRoofForm(building, rectangularity);
    const overhang = quality === "mobile" ? building.overhang * 0.7 : building.overhang;
    const box = orientedBox(ring);
    const roofRing = expandRing(ring, overhang);

    if (form === "flat") {
      const parapet = parapets ? Math.max(0.16, building.roofHeight) : 0.12;
      addFlatRoof(roofs, roofRing, building.holes, y1 + parapet, roofColor);
      if (parapets) addParapet(roofs, roofRing, y1, parapet, roofColor);
      continue;
    }

    if (form === "gable" && rectangularity >= 0.78) {
      addObbGable(roofs, walls, box, y1, building.roofHeight, overhang, roofColor, wallColor);
      continue;
    }

    if (form === "shed" && rectangularity >= 0.78) {
      addObbShed(roofs, box, y1, building.roofHeight, overhang, roofColor);
      addWalls(walls, ring, y1, y1 + building.roofHeight * 0.28, wallColor);
      continue;
    }

    if ((form === "hip" || form === "low") && rectangularity >= 0.8 && building.holes.length === 0) {
      addObbHip(roofs, box, y1, building.roofHeight, overhang, roofColor);
      continue;
    }

    addRingHip(roofs, roofRing, y1, building.roofHeight, roofColor);
  }

  return {
    walls: toGeometry(walls),
    roofs: toGeometry(roofs),
  };
}
