import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { JourneyQuality } from "@/data/journeyWorld";
import {
  ENRIQUEZ,
  ENRIQUEZ_BODY_CENTER_Z,
  ENRIQUEZ_UPPER_FLOOR,
  ENRIQUEZ_WALL_TOP,
} from "@/components/journey/enriquez/enriquezDimensions";

export type EnriquezGeometries = {
  plaster: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  roof: THREE.BufferGeometry;
  opening: THREE.BufferGeometry;
  wood: THREE.BufferGeometry;
  plinth: THREE.BufferGeometry;
};

type Bucket = THREE.BufferGeometry[];

function segs(quality: JourneyQuality, desktop: number, mobile: number) {
  return quality === "mobile" ? mobile : desktop;
}

function apply(
  geometry: THREE.BufferGeometry,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
) {
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation));
  matrix.compose(new THREE.Vector3(...position), quat, new THREE.Vector3(1, 1, 1));
  geometry.applyMatrix4(matrix);
  return geometry;
}

function addBox(
  bucket: Bucket,
  size: [number, number, number],
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
) {
  bucket.push(apply(new THREE.BoxGeometry(...size), position, rotation));
}

function addCyl(
  bucket: Bucket,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  radial: number,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
) {
  bucket.push(
    apply(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radial), position, rotation),
  );
}

function prepare(geometry: THREE.BufferGeometry) {
  const prepared = geometry.index ? geometry.toNonIndexed() : geometry;
  if (prepared !== geometry) geometry.dispose();
  if (!prepared.getAttribute("normal")) prepared.computeVertexNormals();
  if (!prepared.getAttribute("uv")) {
    const count = prepared.getAttribute("position").count;
    prepared.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  return prepared;
}

function merge(bucket: Bucket) {
  const prepared = bucket.map(prepare);
  const merged = mergeGeometries(prepared, false);
  prepared.forEach((geometry) => geometry.dispose());
  if (!merged) {
    throw new Error("Enriquez geometry merge failed.");
  }
  merged.computeVertexNormals();
  return merged;
}

function hipRoof(
  width: number,
  depth: number,
  rise: number,
  thickness: number,
): THREE.BufferGeometry {
  const hw = width / 2;
  const hd = depth / 2;
  const ridge = Math.max(0.8, depth * 0.28);
  const positions = new Float32Array([
    -hw, 0, -hd, hw, 0, -hd, hw, 0, hd, -hw, 0, hd,
    0, rise, -ridge, 0, rise, ridge,
    -hw, -thickness, -hd, hw, -thickness, -hd, hw, -thickness, hd, -hw, -thickness, hd,
    0, rise - thickness, -ridge, 0, rise - thickness, ridge,
  ]);
  const indices = [
    0, 1, 4, 1, 5, 4, 1, 2, 5, 2, 3, 5, 3, 0, 4, 3, 4, 5,
    6, 10, 7, 7, 10, 11, 7, 11, 8, 8, 11, 9, 9, 10, 6, 9, 11, 10,
    0, 6, 1, 1, 6, 7, 1, 7, 2, 2, 7, 8, 2, 8, 3, 3, 8, 9, 3, 9, 0, 0, 9, 6,
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addArchOpening(
  opening: Bucket,
  trim: Bucket,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  depth: number,
  quality: JourneyQuality,
  yaw = 0,
) {
  const radius = width / 2;
  const shaft = Math.max(0.2, height - radius);
  const place = (
    bucket: Bucket,
    size: [number, number, number] | null,
    local: [number, number, number],
    cyl?: { r: number; h: number; radial: number },
    torus?: THREE.BufferGeometry,
  ) => {
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const wx = x + local[0] * cos + local[2] * sin;
    const wz = z - local[0] * sin + local[2] * cos;
    if (torus) {
      bucket.push(apply(torus, [wx, y + local[1], wz], [0, yaw, 0]));
      return;
    }
    if (cyl) {
      addCyl(bucket, cyl.r, cyl.r, cyl.h, cyl.radial, [wx, y + local[1], wz], [Math.PI / 2, yaw, 0]);
      return;
    }
    if (size) addBox(bucket, size, [wx, y + local[1], wz], [0, yaw, 0]);
  };

  place(opening, [width, shaft, depth], [0, shaft / 2, 0]);
  place(opening, null, [0, shaft, 0], { r: radius, h: depth, radial: segs(quality, 12, 8) });
  const t = 0.12;
  place(trim, [t, shaft, 0.1], [-radius - t / 2, shaft / 2, depth / 2 + 0.02]);
  place(trim, [t, shaft, 0.1], [radius + t / 2, shaft / 2, depth / 2 + 0.02]);
  place(
    trim,
    null,
    [0, shaft, depth / 2 + 0.02],
    undefined,
    new THREE.TorusGeometry(radius + t / 2, t / 2, 6, segs(quality, 12, 8), Math.PI),
  );
}

function addShutteredWindow(
  opening: Bucket,
  wood: Bucket,
  trim: Bucket,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  yaw = 0,
) {
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const place = (bucket: Bucket, size: [number, number, number], local: [number, number, number]) => {
    const wx = x + local[0] * cos + local[2] * sin;
    const wz = z - local[0] * sin + local[2] * cos;
    addBox(bucket, size, [wx, y + local[1], wz], [0, yaw, 0]);
  };
  place(opening, [width, height, 0.22], [0, 0, 0]);
  place(trim, [width + 0.16, 0.1, 0.1], [0, height / 2 + 0.06, 0.12]);
  place(trim, [width + 0.16, 0.1, 0.1], [0, -height / 2 - 0.06, 0.12]);
  place(wood, [width * 0.46, height * 0.92, 0.06], [-width * 0.24, 0, 0.14]);
  place(wood, [width * 0.46, height * 0.92, 0.06], [width * 0.24, 0, 0.14]);
}

function addColumn(
  trim: Bucket,
  x: number,
  z: number,
  y0: number,
  height: number,
  quality: JourneyQuality,
  radius: number = ENRIQUEZ.columnRadius,
) {
  const radial = segs(quality, 10, 6);
  addCyl(trim, radius, radius * 1.08, height, radial, [x, y0 + height / 2, z]);
  addBox(trim, [radius * 2.6, 0.14, radius * 2.6], [x, y0 + 0.07, z]);
  addBox(trim, [radius * 2.8, 0.16, radius * 2.8], [x, y0 + height + 0.08, z]);
}

function addBalustrade(
  trim: Bucket,
  x0: number,
  x1: number,
  y: number,
  z: number,
  quality: JourneyQuality,
) {
  const length = Math.abs(x1 - x0);
  const cx = (x0 + x1) / 2;
  addBox(trim, [length, 0.1, 0.16], [cx, y + 0.78, z]);
  addBox(trim, [length, 0.12, 0.2], [cx, y + 0.06, z]);
  if (quality === "mobile") return;
  const count = Math.max(3, Math.round(length / 0.38));
  for (let i = 0; i <= count; i += 1) {
    const x = x0 + ((x1 - x0) * i) / count;
    addBox(trim, [0.08, 0.68, 0.08], [x, y + 0.4, z]);
  }
}

function addTurret(
  plaster: Bucket,
  trim: Bucket,
  roof: Bucket,
  opening: Bucket,
  wood: Bucket,
  x: number,
  quality: JourneyQuality,
) {
  const {
    turretWidth,
    turretDepth,
    turretCenterZ,
    plinthHeight,
    groundHeight,
    slabThickness,
    upperHeight,
    turretUpperHeight,
    turretRoofRise,
    turretEave,
    finialHeight,
  } = ENRIQUEZ;
  const radial = segs(quality, 8, 6);
  const groundTop = plinthHeight + groundHeight;
  const upperTop = ENRIQUEZ_WALL_TOP;
  const turretTop = upperTop + turretUpperHeight;
  const frontZ = turretCenterZ + turretDepth / 2;

  addBox(
    plaster,
    [turretWidth, groundHeight + upperHeight + slabThickness, turretDepth],
    [x, plinthHeight + (groundHeight + upperHeight + slabThickness) / 2, turretCenterZ],
  );
  addBox(
    plaster,
    [turretWidth * 0.92, turretUpperHeight, turretDepth * 0.9],
    [x, upperTop + turretUpperHeight / 2, turretCenterZ],
  );
  addBox(
    plaster,
    [turretWidth * 0.62, turretUpperHeight, turretDepth * 0.62],
    [x, upperTop + turretUpperHeight / 2, turretCenterZ],
    [0, Math.PI / 4, 0],
  );
  addBox(trim, [turretWidth + 0.18, 0.16, turretDepth + 0.18], [x, groundTop + slabThickness, turretCenterZ]);
  addBox(trim, [turretWidth + 0.22, 0.18, turretDepth + 0.22], [x, upperTop, turretCenterZ]);

  addBox(
    plaster,
    [turretWidth * 0.86, 2.55, 0.95],
    [x, ENRIQUEZ_UPPER_FLOOR + 1.38, frontZ + 0.28],
  );
  addBox(trim, [turretWidth * 0.92, 0.16, 1.05], [x, ENRIQUEZ_UPPER_FLOOR + 0.08, frontZ + 0.28]);
  addShutteredWindow(opening, wood, trim, x, ENRIQUEZ_UPPER_FLOOR + 1.38, frontZ + 0.92, 2.65, 2.28);
  addShutteredWindow(
    opening,
    wood,
    trim,
    x + Math.sign(x) * (turretWidth / 2 + 0.02),
    ENRIQUEZ_UPPER_FLOOR + 1.28,
    turretCenterZ,
    1.15,
    1.95,
    Math.sign(x) * (Math.PI / 2),
  );

  addArchOpening(
    opening,
    trim,
    x,
    upperTop + 0.42,
    turretCenterZ + turretDepth * 0.46,
    1.62,
    2.35,
    0.32,
    quality,
  );
  addBox(trim, [1.9, 0.1, 0.7], [x, upperTop + 0.38, turretCenterZ + turretDepth * 0.52]);
  addBox(trim, [1.9, 0.08, 0.08], [x, upperTop + 1.05, turretCenterZ + turretDepth * 0.62]);

  addShutteredWindow(
    opening,
    wood,
    trim,
    x,
    plinthHeight + 1.85,
    frontZ + 0.02,
    1.55,
    2.2,
  );

  const roofY = turretTop - 0.04;
  addCyl(roof, turretWidth * 0.54 + turretEave, turretWidth * 0.54 + turretEave, 0.22, radial, [
    x,
    roofY + 0.11,
    turretCenterZ,
  ]);
  addCyl(
    roof,
    0.16,
    turretWidth * 0.54,
    turretRoofRise,
    radial,
    [x, roofY + 0.22 + turretRoofRise / 2, turretCenterZ],
    [0, Math.PI / 8, 0],
  );
  addCyl(trim, 0.09, 0.14, finialHeight, 6, [
    x,
    roofY + 0.2 + turretRoofRise + finialHeight / 2,
    turretCenterZ,
  ]);
}

export function buildEnriquezGeometry(quality: JourneyQuality): EnriquezGeometries {
  const plaster: Bucket = [];
  const trim: Bucket = [];
  const roof: Bucket = [];
  const opening: Bucket = [];
  const wood: Bucket = [];
  const plinth: Bucket = [];
  const detail = quality !== "mobile";

  const {
    width,
    depth,
    bodyDepth,
    bodyFrontZ,
    plinthHeight,
    plinthBury,
    groundHeight,
    slabThickness,
    upperHeight,
    turretCenterX,
    loggiaWidth,
    balconyRadius,
    porchWidth,
    porchDepth,
    mainRoofRise,
    roofOverhang,
    roofThickness,
  } = ENRIQUEZ;

  const groundTop = plinthHeight + groundHeight;
  const wallTop = ENRIQUEZ_WALL_TOP;
  const bodyCenterZ = ENRIQUEZ_BODY_CENTER_Z;
  const bodyBackZ = bodyFrontZ - bodyDepth;
  const plinthH = plinthHeight + plinthBury;
  const plinthY = (plinthHeight - plinthBury) / 2;

  addBox(plinth, [width + 0.7, plinthH, depth + 0.5], [0, plinthY, 0.15]);
  addBox(plinth, [porchWidth + 0.5, plinthH, porchDepth], [
    width / 2 + porchWidth / 2 - 0.35,
    plinthY,
    6.15,
  ]);
  addBox(plinth, [3.4, 0.18, 1.5], [0, 0.09, 6.55]);
  addBox(plinth, [3.0, 0.18, 1.1], [0, 0.27, 6.15]);

  addBox(
    plaster,
    [width, groundHeight + upperHeight + slabThickness, bodyDepth],
    [0, plinthHeight + (groundHeight + upperHeight + slabThickness) / 2, bodyCenterZ],
  );

  addTurret(plaster, trim, roof, opening, wood, -turretCenterX, quality);
  addTurret(plaster, trim, roof, opening, wood, turretCenterX, quality);

  const loggiaZ = bodyFrontZ + 0.08;
  addBox(plaster, [loggiaWidth, upperHeight, 0.32], [0, ENRIQUEZ_UPPER_FLOOR + upperHeight / 2, loggiaZ]);
  const archXs = [-4.35, -2.15, 0, 2.15, 4.35];
  const archW = [1.55, 1.7, 2.05, 1.7, 1.55];
  archXs.forEach((x, index) => {
    addArchOpening(
      opening,
      trim,
      x,
      ENRIQUEZ_UPPER_FLOOR + 0.38,
      loggiaZ + 0.2,
      archW[index],
      3.25,
      0.3,
      quality,
    );
  });

  const columnY = ENRIQUEZ_UPPER_FLOOR;
  const loggiaColumnZ = bodyFrontZ + 1.35;
  [-5.15, -3.25, -1.15, 1.15, 3.25, 5.15].forEach((x) => {
    addColumn(trim, x, loggiaColumnZ, columnY, 3.2, quality, 0.17);
    if (detail && Math.abs(x) < 4) {
      addColumn(trim, x + Math.sign(x || 1) * 0.3, loggiaColumnZ, columnY, 3.2, quality, 0.14);
    }
  });

  addCyl(
    trim,
    balconyRadius,
    balconyRadius,
    0.3,
    segs(quality, 18, 10),
    [0, groundTop + 0.08, bodyFrontZ + 1.85],
  );
  addCyl(
    plaster,
    balconyRadius - 0.08,
    balconyRadius - 0.08,
    0.78,
    segs(quality, 18, 10),
    [0, groundTop + 0.54, bodyFrontZ + 1.85],
  );
  addBalustrade(trim, -5.4, 5.4, groundTop + 0.18, bodyFrontZ + 2.35, quality);

  const groundColumnZ = bodyFrontZ + 2.15;
  [-5.2, -2.6, 2.6, 5.2].forEach((x) => {
    addColumn(trim, x, groundColumnZ, plinthHeight, groundHeight, quality, 0.24);
  });
  addBox(trim, [0.78, groundHeight, 0.78], [-1.2, plinthHeight + groundHeight / 2, groundColumnZ]);
  addBox(trim, [0.78, groundHeight, 0.78], [1.2, plinthHeight + groundHeight / 2, groundColumnZ]);
  addBox(opening, [2.1, 2.7, 0.24], [0, plinthHeight + 1.45, bodyFrontZ + 0.04]);
  addBox(wood, [1.85, 2.45, 0.08], [0, plinthHeight + 1.38, bodyFrontZ + 0.16]);

  addBox(trim, [loggiaWidth + 1.6, 0.24, 3.15], [0, wallTop + 0.2, bodyFrontZ + 1.35]);
  addBox(wood, [loggiaWidth + 1.3, 0.08, 2.9], [0, wallTop + 0.05, bodyFrontZ + 1.3]);
  if (detail) {
    for (let i = -5; i <= 5; i += 1) {
      addBox(wood, [0.08, 0.1, 2.85], [i * 1.05, wallTop - 0.02, bodyFrontZ + 1.3]);
    }
  }

  [-1.55, -0.52, 0.52, 1.55].forEach((x, index) => {
    const h = index === 1 || index === 2 ? 1.15 : 0.92;
    addCyl(trim, 0.15, 0.2, h * 0.72, 8, [x, wallTop + 0.58 + h * 0.36, bodyFrontZ - 0.85]);
    addCyl(trim, 0.24, 0.14, 0.22, 8, [x, wallTop + 0.58 + h * 0.78, bodyFrontZ - 0.85]);
  });

  roof.push(
    apply(
      hipRoof(width + roofOverhang * 2, bodyDepth + roofOverhang * 1.4, mainRoofRise, roofThickness),
      [0, wallTop + 0.02, bodyCenterZ - 0.15],
    ),
  );

  const porchX = width / 2 + porchWidth / 2 - 0.55;
  const porchZ = 6.2;
  addBox(plaster, [porchWidth, groundHeight, 0.28], [porchX, plinthHeight + groundHeight / 2, porchZ - porchDepth / 2]);
  addBox(trim, [porchWidth + 0.45, 0.22, porchDepth + 0.35], [porchX, groundTop + 0.1, porchZ]);
  addBox(wood, [porchWidth + 0.2, 0.08, porchDepth + 0.1], [porchX, groundTop - 0.04, porchZ]);
  addColumn(trim, porchX - 1.25, porchZ + porchDepth / 2 - 0.4, plinthHeight, groundHeight, quality, 0.2);
  addColumn(trim, porchX + 1.25, porchZ + porchDepth / 2 - 0.4, plinthHeight, groundHeight, quality, 0.2);
  addBox(wood, [0.12, 1.2, 0.12], [porchX - 1.25, groundTop - 0.72, porchZ + 1.2], [0.55, 0, 0]);
  addBox(wood, [0.12, 1.2, 0.12], [porchX + 1.25, groundTop - 0.72, porchZ + 1.2], [0.55, 0, 0]);
  addBox(opening, [1.15, 2.35, 0.2], [porchX, plinthHeight + 1.28, porchZ - porchDepth / 2 + 0.2]);
  addBox(wood, [1.0, 2.15, 0.07], [porchX, plinthHeight + 1.22, porchZ - porchDepth / 2 + 0.32]);
  if (detail) {
    addBox(trim, [0.42, 0.55, 0.06], [porchX - 1.55, plinthHeight + 1.7, porchZ + porchDepth / 2 - 0.55]);
  }

  const leftColonnadeX = -width / 2 + 0.15;
  [-4.4, -2.5, -0.6].forEach((z) => {
    addColumn(trim, leftColonnadeX - 1.15, z, plinthHeight, groundHeight, quality, 0.18);
  });
  addBox(trim, [1.5, 0.16, 5.2], [leftColonnadeX - 1.15, groundTop, -2.5]);
  addBox(trim, [0.16, 0.1, 5.0], [leftColonnadeX - 1.7, plinthHeight + 0.78, -2.5]);
  addBox(trim, [0.2, 0.12, 5.0], [leftColonnadeX - 1.7, plinthHeight + 0.06, -2.5]);

  const sideZs = [-4.6, -1.4, 1.6];
  sideZs.forEach((z) => {
    addShutteredWindow(opening, wood, trim, width / 2 + 0.02, plinthHeight + 1.9, z, 1.15, 1.85, Math.PI / 2);
    addShutteredWindow(
      opening,
      wood,
      trim,
      width / 2 + 0.02,
      ENRIQUEZ_UPPER_FLOOR + 1.7,
      z,
      1.15,
      1.85,
      Math.PI / 2,
    );
    addShutteredWindow(opening, wood, trim, -width / 2 - 0.02, ENRIQUEZ_UPPER_FLOOR + 1.7, z, 1.15, 1.85, -Math.PI / 2);
  });

  [-3.4, 0, 3.4].forEach((x) => {
    addBox(opening, [1.15, 1.7, 0.2], [x, plinthHeight + 1.85, bodyBackZ - 0.02]);
    addBox(opening, [1.15, 1.7, 0.2], [x, ENRIQUEZ_UPPER_FLOOR + 1.7, bodyBackZ - 0.02]);
  });

  addBox(trim, [loggiaWidth + 0.4, 0.14, 0.18], [0, groundTop + slabThickness, bodyFrontZ + 0.08]);
  addBox(trim, [loggiaWidth + 0.5, 0.16, 0.2], [0, wallTop - 0.02, bodyFrontZ + 0.1]);

  return {
    plaster: merge(plaster),
    trim: merge(trim),
    roof: merge(roof),
    opening: merge(opening),
    wood: merge(wood),
    plinth: merge(plinth),
  };
}

export function disposeEnriquezGeometry(geometries: EnriquezGeometries) {
  Object.values(geometries).forEach((geometry) => geometry.dispose());
}
