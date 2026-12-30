import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Generic stylized silhouettes. These are not species assignments. */
export const TREE_KINDS = ["broadleaf", "layered", "forest", "cluster"] as const;
export type TreeKind = (typeof TREE_KINDS)[number];

export const TREE_KIND_METRICS: Record<
  TreeKind,
  { trunkHeight: number; crownY: number; height: number }
> = {
  broadleaf: { trunkHeight: 2.48, crownY: 3.02, height: 5.18 },
  layered: { trunkHeight: 3.18, crownY: 3.68, height: 6.02 },
  forest: { trunkHeight: 3.28, crownY: 3.88, height: 6.12 },
  cluster: { trunkHeight: 2.08, crownY: 2.52, height: 4.42 },
};

const FOLIAGE = new THREE.Color("#f2f6ea");
const FOLIAGE_DEEP = new THREE.Color("#b7c4a8");

function hash3(x: number, y: number, z: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.19) * 43758.5453;
  return n - Math.floor(n);
}

function prepare(geometry: THREE.BufferGeometry) {
  const next = geometry.index ? geometry.toNonIndexed() : geometry;
  if (next !== geometry) geometry.dispose();
  return next;
}

function merge(parts: THREE.BufferGeometry[]) {
  const merged = mergeGeometries(parts, false);
  parts.forEach((part) => part.dispose());
  if (!merged) {
    throw new Error("Unable to merge vegetation geometry.");
  }
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

function paintCanopy(geometry: THREE.BufferGeometry) {
  const position = geometry.attributes.position;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const span = Math.max(0.001, maxY - minY);
  const colors = new Float32Array(position.count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < position.count; i += 1) {
    const t = (position.getY(i) - minY) / span;
    const shade = 0.76 + t * 0.24;
    color.copy(FOLIAGE_DEEP).lerp(FOLIAGE, shade);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

function displaceCrown(geometry: THREE.BufferGeometry, amount: number, seed: number) {
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const n = hash3(vertex.x, vertex.y, vertex.z, seed);
    const n2 = hash3(vertex.y, vertex.z, vertex.x, seed + 3.1);
    const n3 = hash3(vertex.z, vertex.x, vertex.y, seed + 7.7);
    const radial = 1 + (n - 0.5) * amount * 1.12;
    vertex.x *= radial * (0.88 + n2 * 0.24);
    vertex.z *= radial * (0.86 + n3 * 0.26);
    vertex.y *= 1 + (n2 - 0.5) * amount * 0.62;
    if (vertex.y < 0) vertex.y *= 0.82 + n * 0.08;
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }
  position.needsUpdate = true;
}

function canopyVolume(
  radius: number,
  detail: 0 | 1,
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  sz: number,
  rotY: number,
  seed: number,
  irregularity: number,
) {
  const geometry = new THREE.IcosahedronGeometry(radius, detail);
  displaceCrown(geometry, irregularity, seed);
  geometry.scale(sx, sy, sz);
  geometry.rotateY(rotY);
  geometry.rotateZ((hash3(seed, radius, detail, 2.2) - 0.5) * 0.26);
  geometry.rotateX((hash3(radius, seed, detail, 4.4) - 0.5) * 0.16);
  geometry.translate(x, y, z);
  paintCanopy(geometry);
  return prepare(geometry);
}

function shaft(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  x: number,
  y: number,
  z: number,
  rotX = 0,
  rotZ = 0,
) {
  const geometry = prepare(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 6));
  geometry.translate(0, height / 2, 0);
  geometry.rotateZ(rotZ);
  geometry.rotateX(rotX);
  geometry.translate(x, y, z);
  return geometry;
}

function trunkWithFlare(radiusTop: number, radiusBottom: number, height: number, leanZ = 0) {
  return [
    shaft(radiusBottom * 1.18, radiusBottom * 1.42, height * 0.16, 0, 0, 0, 0, leanZ * 0.4),
    shaft(radiusTop, radiusBottom, height, 0, 0, 0, 0.02, leanZ),
  ];
}

export function createTreeTrunkGeometry(kind: TreeKind) {
  if (kind === "broadleaf") {
    return merge([
      ...trunkWithFlare(0.24, 0.38, 2.48, 0.04),
      shaft(0.08, 0.13, 1.48, 0.04, 1.46, 0.02, 0.16, 0.74),
      shaft(0.07, 0.12, 1.34, -0.05, 1.62, 0.04, -0.2, -0.82),
      shaft(0.06, 0.11, 1.16, 0.02, 1.78, -0.04, 0.7, 0.14),
      shaft(0.05, 0.09, 0.9, -0.02, 1.96, 0.03, -0.54, 0.4),
      shaft(0.045, 0.08, 0.76, 0.08, 2.1, 0.06, 0.32, -0.46),
    ]);
  }
  if (kind === "layered") {
    return merge([
      ...trunkWithFlare(0.21, 0.34, 3.18, -0.03),
      shaft(0.06, 0.11, 1.16, 0.03, 1.92, 0.02, 0.1, 0.78),
      shaft(0.055, 0.1, 1.04, -0.03, 2.28, 0.03, -0.12, -0.72),
      shaft(0.05, 0.09, 0.9, 0.02, 2.64, -0.02, 0.64, 0.1),
      shaft(0.045, 0.08, 0.76, -0.02, 2.94, 0.02, -0.58, -0.16),
    ]);
  }
  if (kind === "forest") {
    return merge([
      ...trunkWithFlare(0.2, 0.33, 3.28, 0.04),
      shaft(0.055, 0.1, 1.22, 0.03, 1.88, 0.02, 0.18, 0.66),
      shaft(0.05, 0.09, 1.12, -0.03, 2.24, 0.03, -0.16, -0.7),
      shaft(0.045, 0.08, 0.98, 0.02, 2.62, -0.02, 0.54, 0.2),
      shaft(0.04, 0.07, 0.84, -0.02, 2.96, 0.02, -0.48, -0.26),
      shaft(0.035, 0.06, 0.66, 0.01, 3.18, -0.01, 0.36, 0.1),
    ]);
  }
  return merge([
    ...trunkWithFlare(0.19, 0.31, 1.98, 0.02),
    shaft(0.13, 0.21, 1.78, 0.4, 0, 0.16, 0.06, -0.16),
    shaft(0.12, 0.19, 1.58, -0.36, 0, -0.2, -0.05, 0.18),
    shaft(0.055, 0.1, 1.02, 0.06, 1.28, 0.04, 0.18, 0.58),
    shaft(0.05, 0.09, 0.94, 0.36, 1.16, 0.14, -0.14, -0.64),
    shaft(0.045, 0.08, 0.86, -0.32, 1.08, -0.16, 0.16, 0.6),
    shaft(0.04, 0.07, 0.72, -0.04, 1.4, 0.05, -0.5, 0.2),
  ]);
}

export function createTreeCrownGeometry(kind: TreeKind) {
  if (kind === "broadleaf") {
    return merge([
      canopyVolume(1.32, 1, 0.24, 3.04, 0.08, 1.28, 1.04, 1.08, 0.38, 1.1, 0.46),
      canopyVolume(0.98, 1, -0.88, 2.86, 0.32, 1.16, 0.96, 0.96, 1.12, 2.4, 0.5),
      canopyVolume(0.86, 1, 0.94, 2.94, -0.34, 1.1, 0.94, 0.9, -0.72, 3.2, 0.48),
      canopyVolume(0.7, 0, -0.06, 3.52, -0.58, 1.02, 0.9, 0.92, 1.28, 4.1, 0.42),
      canopyVolume(0.54, 0, 0.3, 3.28, 0.5, 0.92, 0.86, 0.84, 0.4, 5.2, 0.38),
    ]);
  }
  if (kind === "layered") {
    return merge([
      canopyVolume(1.08, 1, 0.12, 3.12, 0.04, 1.2, 0.88, 1.06, 0.22, 1.6, 0.42),
      canopyVolume(0.78, 1, -0.4, 3.18, 0.22, 1.02, 0.82, 0.9, 0.95, 2.2, 0.44),
      canopyVolume(0.92, 1, -0.06, 4.02, 0.08, 1.04, 0.9, 0.94, 0.7, 3.5, 0.44),
      canopyVolume(0.62, 0, 0.36, 4.12, -0.2, 0.88, 0.82, 0.8, -0.55, 4.2, 0.4),
      canopyVolume(0.74, 1, 0.04, 4.86, -0.02, 0.9, 0.94, 0.84, 0.42, 5.1, 0.4),
    ]);
  }
  if (kind === "forest") {
    return merge([
      canopyVolume(0.92, 1, 0.04, 3.46, 0.02, 0.98, 1.14, 0.9, 0.2, 1.3, 0.42),
      canopyVolume(0.78, 1, -0.2, 4.14, 0.12, 0.9, 1.1, 0.82, 0.85, 2.1, 0.44),
      canopyVolume(0.68, 1, 0.18, 4.8, -0.08, 0.82, 1.08, 0.74, -0.4, 3.0, 0.4),
      canopyVolume(0.5, 0, 0.02, 5.38, 0.02, 0.68, 1.04, 0.64, 0.15, 4.0, 0.34),
    ]);
  }
  return merge([
    canopyVolume(0.92, 1, 0.06, 2.48, 0.04, 1.08, 0.96, 0.98, 0.28, 1.4, 0.44),
    canopyVolume(0.78, 1, 0.74, 2.28, 0.28, 1.0, 0.9, 0.88, 0.98, 2.3, 0.46),
    canopyVolume(0.74, 1, -0.68, 2.22, -0.26, 0.98, 0.88, 0.86, -0.58, 3.1, 0.46),
    canopyVolume(0.58, 0, 0.36, 2.64, -0.46, 0.88, 0.84, 0.8, 1.22, 4.0, 0.4),
    canopyVolume(0.54, 0, -0.32, 2.58, 0.5, 0.86, 0.82, 0.78, 0.18, 4.8, 0.38),
  ]);
}

export function createCanopyClumpStemGeometry() {
  return merge([
    ...trunkWithFlare(0.08, 0.14, 1.52, 0.03),
    shaft(0.055, 0.095, 1.24, 0.32, 0, 0.14, 0.05, -0.22),
    shaft(0.05, 0.088, 1.14, -0.3, 0, -0.16, -0.04, 0.2),
    shaft(0.042, 0.072, 0.78, 0.06, 1.02, 0.04, 0.34, 0.52),
    shaft(0.038, 0.064, 0.7, -0.08, 1.08, -0.04, -0.38, -0.46),
  ]);
}

export function createCanopyClumpGeometry() {
  return merge([
    canopyVolume(1.14, 1, 0.1, 1.82, 0.05, 1.18, 0.92, 1.04, 0.3, 7.1, 0.5),
    canopyVolume(0.88, 1, -0.78, 1.64, 0.32, 1.04, 0.86, 0.92, 0.95, 8.2, 0.52),
    canopyVolume(0.82, 1, 0.82, 1.68, -0.28, 1.02, 0.88, 0.9, -0.52, 9.1, 0.5),
    canopyVolume(0.64, 0, 0.08, 2.1, -0.54, 0.94, 0.82, 0.84, 1.22, 10.2, 0.46),
    canopyVolume(0.58, 0, -0.18, 2.06, 0.56, 0.9, 0.8, 0.8, 0.5, 11.3, 0.44),
  ]);
}
