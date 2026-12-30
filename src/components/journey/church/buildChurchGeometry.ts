import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { JourneyQuality } from "@/data/journeyWorld";
import {
  CHURCH,
  CHURCH_CONVENT_X,
  CHURCH_CONVENT_Z,
  CHURCH_FACADE_Z,
  CHURCH_TOWER_X,
  CHURCH_TOWER_Z,
} from "@/components/journey/church/churchDimensions";

export type ChurchGeometries = {
  plaster: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  brick: THREE.BufferGeometry;
  roof: THREE.BufferGeometry;
  towerDome: THREE.BufferGeometry;
  crossingDome: THREE.BufferGeometry;
  opening: THREE.BufferGeometry;
  wood: THREE.BufferGeometry;
  plinth: THREE.BufferGeometry;
  convent: THREE.BufferGeometry;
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
    throw new Error("Church geometry merge failed.");
  }
  merged.computeVertexNormals();
  return merged;
}

function gableRoof(
  width: number,
  length: number,
  rise: number,
  y: number,
  z: number,
): THREE.BufferGeometry {
  const hw = width / 2;
  const hl = length / 2;
  const positions = new Float32Array([
    -hw, y, z - hl, hw, y, z - hl, 0, y + rise, z - hl,
    -hw, y, z + hl, hw, y, z + hl, 0, y + rise, z + hl,
  ]);
  const indices = [
    0, 2, 3, 2, 5, 3,
    1, 4, 2, 4, 5, 2,
    0, 3, 1, 1, 3, 4,
    0, 1, 2,
    3, 5, 4,
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function pedimentPrism(width: number, rise: number, thickness: number) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, rise);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  geometry.translate(0, 0, -thickness / 2);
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
  withTrim: boolean,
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
  place(opening, null, [0, shaft, 0], { r: radius, h: depth, radial: segs(quality, 14, 8) });
  if (!withTrim) return;
  const t = 0.16;
  place(trim, [t, shaft, 0.12], [-radius - t / 2, shaft / 2, depth / 2 + 0.02]);
  place(trim, [t, shaft, 0.12], [radius + t / 2, shaft / 2, depth / 2 + 0.02]);
  place(trim, [width + t * 2, t, 0.12], [0, -t / 2, depth / 2 + 0.02]);
  place(
    trim,
    null,
    [0, shaft, depth / 2 + 0.02],
    undefined,
    new THREE.TorusGeometry(radius + t / 2, t / 2, 6, segs(quality, 14, 8), Math.PI),
  );
}

function addRoundOpening(
  opening: Bucket,
  trim: Bucket,
  x: number,
  y: number,
  z: number,
  radius: number,
  quality: JourneyQuality,
) {
  const radial = segs(quality, 18, 12);
  const recess = 0.26;
  const tube = 0.085;
  addCyl(
    opening,
    radius,
    radius,
    recess,
    radial,
    [x - recess / 2 + 0.04, y, z],
    [0, 0, Math.PI / 2],
  );
  trim.push(
    apply(
      new THREE.TorusGeometry(radius + tube, tube, 8, radial),
      [x + 0.05, y, z],
      [0, Math.PI / 2, 0],
    ),
  );
}

function addRectOpening(
  opening: Bucket,
  trim: Bucket,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  depth: number,
  withTrim: boolean,
) {
  addBox(opening, [width, height, depth], [x, y, z]);
  if (!withTrim) return;
  const t = 0.12;
  addBox(trim, [width + t * 2, t, 0.1], [x, y + height / 2 + t / 2, z + depth / 2 + 0.02]);
  addBox(trim, [width + t * 2, t, 0.1], [x, y - height / 2 - t / 2, z + depth / 2 + 0.02]);
  addBox(trim, [t, height, 0.1], [x - width / 2 - t / 2, y, z + depth / 2 + 0.02]);
  addBox(trim, [t, height, 0.1], [x + width / 2 + t / 2, y, z + depth / 2 + 0.02]);
}

function addColumn(
  trim: Bucket,
  x: number,
  z: number,
  y0: number,
  height: number,
  quality: JourneyQuality,
) {
  const radial = segs(quality, 10, 6);
  addCyl(trim, 0.28, 0.32, height, radial, [x, y0 + height / 2, z]);
  addBox(trim, [0.78, 0.18, 0.78], [x, y0 + 0.09, z]);
  addBox(trim, [0.82, 0.2, 0.82], [x, y0 + height + 0.1, z]);
}

export function buildChurchGeometry(quality: JourneyQuality): ChurchGeometries {
  const plaster: Bucket = [];
  const trim: Bucket = [];
  const brick: Bucket = [];
  const roof: Bucket = [];
  const towerDome: Bucket = [];
  const crossingDome: Bucket = [];
  const opening: Bucket = [];
  const wood: Bucket = [];
  const plinth: Bucket = [];
  const convent: Bucket = [];
  const detail = quality !== "mobile";
  const radial = segs(quality, 16, 8);
  const y0 = CHURCH.terraceHeight;
  const wallTop = y0 + CHURCH.naveWallHeight;
  const halfW = CHURCH.naveWidth / 2;
  const halfL = CHURCH.naveLength / 2;
  const wallSink = 0.04;
  const pad = CHURCH.terracePad;
  const terraceBury = 0.08;
  const terraceH = CHURCH.terraceHeight + terraceBury;
  const terraceY = (CHURCH.terraceHeight - terraceBury) / 2;

  addBox(
    plinth,
    [CHURCH.naveWidth + pad * 2, terraceH, CHURCH.naveLength + pad * 2],
    [0, terraceY, 0],
  );
  addBox(
    plinth,
    [CHURCH.towerWidth + pad * 2, terraceH, CHURCH.towerDepth + pad * 2],
    [CHURCH_TOWER_X, terraceY, CHURCH_TOWER_Z],
  );
  addBox(
    plinth,
    [CHURCH.conventWidth + pad * 2, terraceH, CHURCH.conventLength + pad * 2],
    [CHURCH_CONVENT_X, terraceY, CHURCH_CONVENT_Z],
  );
  addBox(
    plinth,
    [CHURCH.transeptWidth + pad * 2, terraceH, CHURCH.transeptDepth + pad * 2],
    [0, terraceY, CHURCH.crossingZ],
  );
  addBox(
    plinth,
    [CHURCH.stairWidth + 1.6, terraceH, pad + 0.35],
    [0, terraceY, CHURCH_FACADE_Z + pad * 0.5],
  );

  for (let i = 0; i < CHURCH.stairCount; i += 1) {
    const t = (i + 1) / CHURCH.stairCount;
    const h = CHURCH.terraceHeight * t;
    addBox(
      plinth,
      [CHURCH.stairWidth, h, CHURCH.stairRun / CHURCH.stairCount],
      [
        0,
        h / 2,
        CHURCH_FACADE_Z + CHURCH.terracePad + CHURCH.stairRun - ((i + 0.5) * CHURCH.stairRun) / CHURCH.stairCount,
      ],
    );
  }

  addBox(
    brick,
    [CHURCH.naveWidth, CHURCH.naveWallHeight + wallSink, CHURCH.naveLength],
    [0, y0 + (CHURCH.naveWallHeight - wallSink) / 2, 0],
  );
  addBox(brick, [0.26, CHURCH.plinthHeight, CHURCH.naveLength + 0.08], [
    halfW + 0.06,
    y0 + CHURCH.plinthHeight / 2,
    0,
  ]);
  addBox(brick, [0.26, CHURCH.plinthHeight, CHURCH.naveLength + 0.08], [
    -halfW - 0.06,
    y0 + CHURCH.plinthHeight / 2,
    0,
  ]);
  addBox(
    plaster,
    [CHURCH.naveWidth + 0.08, CHURCH.naveWallHeight + wallSink, CHURCH.wallThickness],
    [0, y0 + (CHURCH.naveWallHeight - wallSink) / 2, CHURCH_FACADE_Z - CHURCH.wallThickness / 2 + 0.04],
  );
  addBox(
    plaster,
    [CHURCH.naveWidth + 0.08, CHURCH.naveWallHeight + wallSink, CHURCH.wallThickness],
    [0, y0 + (CHURCH.naveWallHeight - wallSink) / 2, -halfL + CHURCH.wallThickness / 2 - 0.04],
  );

  addBox(brick, [CHURCH.naveWidth + 0.2, CHURCH.plinthHeight, 0.28], [0, y0 + CHURCH.plinthHeight / 2, CHURCH_FACADE_Z + 0.08]);
  addBox(trim, [CHURCH.naveWidth + 0.35, 0.22, 0.28], [0, y0 + 5.15, CHURCH_FACADE_Z + 0.1]);
  addBox(trim, [CHURCH.naveWidth + 0.4, 0.26, 0.32], [0, wallTop - 0.05, CHURCH_FACADE_Z + 0.12]);

  const pediment = pedimentPrism(CHURCH.naveWidth + 0.2, CHURCH.pedimentRise, CHURCH.wallThickness);
  plaster.push(apply(pediment, [0, wallTop, CHURCH_FACADE_Z - CHURCH.wallThickness / 2 + 0.04]));
  addBox(trim, [CHURCH.naveWidth + 0.5, 0.16, 0.22], [0, wallTop + 0.02, CHURCH_FACADE_Z + 0.14], [0.0, 0, 0]);

  if (detail) {
    const rake = Math.hypot(halfW, CHURCH.pedimentRise);
    const angle = Math.atan2(CHURCH.pedimentRise, halfW);
    addBox(trim, [rake, 0.16, 0.18], [-halfW / 2, wallTop + CHURCH.pedimentRise / 2, CHURCH_FACADE_Z + 0.14], [0, 0, angle]);
    addBox(trim, [rake, 0.16, 0.18], [halfW / 2, wallTop + CHURCH.pedimentRise / 2, CHURCH_FACADE_Z + 0.14], [0, 0, -angle]);
  }

  const facadeZ = CHURCH_FACADE_Z + 0.02;
  addArchOpening(opening, trim, 0, y0 + 0.95, facadeZ - 0.18, 2.7, 4.15, 0.42, quality, detail);
  addBox(wood, [2.35, 3.55, 0.12], [0, y0 + 2.55, facadeZ - 0.28]);

  addArchOpening(opening, trim, -4.55, y0 + 5.55, facadeZ - 0.16, 1.35, 2.35, 0.32, quality, detail);
  addArchOpening(opening, trim, 0, y0 + 5.7, facadeZ - 0.16, 1.55, 2.55, 0.32, quality, detail);
  addArchOpening(opening, trim, 4.55, y0 + 5.55, facadeZ - 0.16, 1.35, 2.35, 0.32, quality, detail);

  addArchOpening(opening, trim, 0, y0 + 8.55, facadeZ - 0.14, 1.15, 1.7, 0.28, quality, detail);
  addCyl(
    opening,
    CHURCH.oculusRadius,
    CHURCH.oculusRadius,
    0.22,
    radial,
    [-3.35, wallTop + 1.72, facadeZ - 0.08],
    [Math.PI / 2, 0, 0],
  );
  addCyl(
    opening,
    CHURCH.oculusRadius,
    CHURCH.oculusRadius,
    0.22,
    radial,
    [3.35, wallTop + 1.72, facadeZ - 0.08],
    [Math.PI / 2, 0, 0],
  );
  if (detail) {
    trim.push(
      apply(
        new THREE.TorusGeometry(CHURCH.oculusRadius + 0.12, 0.08, 8, radial),
        [-3.35, wallTop + 1.72, facadeZ + 0.08],
      ),
    );
    trim.push(
      apply(
        new THREE.TorusGeometry(CHURCH.oculusRadius + 0.12, 0.08, 8, radial),
        [3.35, wallTop + 1.72, facadeZ + 0.08],
      ),
    );
    addBox(opening, [0.7, 1.05, 0.22], [0, wallTop + 2.15, facadeZ - 0.1]);
    addBox(brick, [0.72, 0.95, 0.08], [3.55, y0 + 2.35, facadeZ + 0.12]);
  }

  const columnXs = [-6.35, -5.55, -2.15, -1.35, 1.35, 2.15, 5.55, 6.35];
  for (const x of columnXs) {
    addColumn(trim, x, facadeZ + 0.22, y0 + CHURCH.plinthHeight, 4.15, quality);
    addColumn(trim, x, facadeZ + 0.22, y0 + 5.35, 4.55, quality);
  }

  if (detail) {
    addCyl(trim, 0.18, 0.28, 1.35, 6, [-halfW + 0.35, wallTop + 0.7, CHURCH_FACADE_Z + 0.05]);
    addCyl(trim, 0.18, 0.28, 1.35, 6, [halfW - 0.35, wallTop + 0.7, CHURCH_FACADE_Z + 0.05]);
  }

  roof.push(
    gableRoof(
      CHURCH.naveWidth + CHURCH.roofOverhang * 2,
      CHURCH.naveLength - 0.35,
      CHURCH.roofRise,
      wallTop - 0.02,
      -0.45,
    ),
  );

  const sideWindowZs = [-10.5, -3.2, 4.4];
  for (const z of sideWindowZs) {
    addArchOpening(
      opening,
      trim,
      halfW + 0.04,
      y0 + 3.4,
      z,
      1.25,
      3.3,
      0.28,
      quality,
      detail,
      Math.PI / 2,
    );
    addArchOpening(
      opening,
      trim,
      -halfW - 0.04,
      y0 + 3.4,
      z,
      1.25,
      3.3,
      0.28,
      quality,
      detail,
      -Math.PI / 2,
    );
  }

  addBox(
    plaster,
    [CHURCH.transeptWidth, CHURCH.naveWallHeight - 0.4 + wallSink, CHURCH.transeptDepth],
    [0, y0 + (CHURCH.naveWallHeight - 0.4 - wallSink) / 2, CHURCH.crossingZ],
  );
  addBox(brick, [0.22, CHURCH.plinthHeight, CHURCH.transeptDepth + 0.08], [
    CHURCH.transeptWidth / 2 + 0.04,
    y0 + CHURCH.plinthHeight / 2,
    CHURCH.crossingZ,
  ]);
  addBox(brick, [0.22, CHURCH.plinthHeight, CHURCH.transeptDepth + 0.08], [
    -CHURCH.transeptWidth / 2 - 0.04,
    y0 + CHURCH.plinthHeight / 2,
    CHURCH.crossingZ,
  ]);
  addRoundOpening(
    opening,
    trim,
    CHURCH.transeptWidth / 2,
    y0 + 6.4,
    CHURCH.crossingZ,
    0.48,
    quality,
  );
  roof.push(
    apply(
      gableRoof(CHURCH.transeptDepth + 0.4, CHURCH.transeptWidth + 0.3, 2.4, wallTop - 0.45, 0),
      [0, 0, CHURCH.crossingZ],
      [0, Math.PI / 2, 0],
    ),
  );
  addCyl(
    plaster,
    CHURCH.drumRadius,
    CHURCH.drumRadius,
    CHURCH.drumHeight,
    8,
    [0, wallTop + CHURCH.roofRise * 0.35 + CHURCH.drumHeight / 2, CHURCH.crossingZ],
  );
  const crossingCap = new THREE.SphereGeometry(
    CHURCH.drumRadius * 0.98,
    segs(quality, 14, 8),
    segs(quality, 8, 6),
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  crossingDome.push(
    apply(crossingCap, [0, wallTop + CHURCH.roofRise * 0.35 + CHURCH.drumHeight, CHURCH.crossingZ]),
  );

  addBox(
    convent,
    [CHURCH.conventWidth, CHURCH.conventHeight + wallSink, CHURCH.conventLength],
    [CHURCH_CONVENT_X, y0 + (CHURCH.conventHeight - wallSink) / 2, CHURCH_CONVENT_Z],
  );
  addBox(
    roof,
    [CHURCH.conventWidth + 0.5, 0.18, CHURCH.conventLength + 0.4],
    [CHURCH_CONVENT_X, y0 + CHURCH.conventHeight + 0.2, CHURCH_CONVENT_Z],
  );
  addBox(
    trim,
    [CHURCH.conventWidth + 0.15, 0.16, 0.18],
    [CHURCH_CONVENT_X, y0 + 3.55, CHURCH_CONVENT_Z + CHURCH.conventLength / 2 + 0.06],
  );
  if (detail) {
    const conventXs = [CHURCH_CONVENT_X - 2.6, CHURCH_CONVENT_X, CHURCH_CONVENT_X + 2.6];
    const conventFrontZ = CHURCH_CONVENT_Z + CHURCH.conventLength / 2 + 0.04;
    for (const x of conventXs) {
      addRectOpening(opening, trim, x, y0 + 2.15, conventFrontZ, 1.15, 1.7, 0.22, true);
      addRectOpening(opening, trim, x, y0 + 5.45, conventFrontZ, 1.15, 1.55, 0.22, true);
    }
  }

  let towerY = y0;
  CHURCH.towerLevelHeights.forEach((levelHeight, index) => {
    const octagon = index >= 2;
    const sides = octagon ? 8 : 4;
    const radius = octagon ? CHURCH.towerWidth * 0.54 : CHURCH.towerWidth / Math.SQRT2;
    const sink = index === 0 ? wallSink : 0;
    if (octagon) {
      addCyl(
        plaster,
        radius,
        radius,
        levelHeight,
        sides,
        [CHURCH_TOWER_X, towerY + levelHeight / 2, CHURCH_TOWER_Z],
        [0, Math.PI / 8, 0],
      );
    } else {
      addBox(
        plaster,
        [CHURCH.towerWidth, levelHeight + sink, CHURCH.towerDepth],
        [CHURCH_TOWER_X, towerY + (levelHeight - sink) / 2, CHURCH_TOWER_Z],
      );
    }
    addBox(
      trim,
      [CHURCH.towerWidth + 0.28, 0.18, CHURCH.towerDepth + 0.28],
      [CHURCH_TOWER_X, towerY + levelHeight, CHURCH_TOWER_Z],
    );
    const openY = towerY + levelHeight * 0.52;
    addArchOpening(
      opening,
      trim,
      CHURCH_TOWER_X,
      openY - 0.7,
      CHURCH_TOWER_Z + CHURCH.towerDepth / 2 + 0.02,
      1.15,
      1.85,
      0.26,
      quality,
      detail,
    );
    if (detail) {
      addArchOpening(
        opening,
        trim,
        CHURCH_TOWER_X + CHURCH.towerWidth / 2 + 0.02,
        openY - 0.7,
        CHURCH_TOWER_Z,
        1.05,
        1.7,
        0.26,
        quality,
        false,
      );
    }
    towerY += levelHeight;
  });

  addCyl(brick, CHURCH.towerWidth * 0.62, CHURCH.towerWidth * 0.62, CHURCH.plinthHeight, 8, [
    CHURCH_TOWER_X,
    y0 + CHURCH.plinthHeight / 2,
    CHURCH_TOWER_Z,
  ]);

  const domeY = y0 + CHURCH.towerShaftHeight;
  if (detail) {
    addCyl(trim, CHURCH.towerWidth * 0.5, CHURCH.towerWidth * 0.5, 0.55, 8, [CHURCH_TOWER_X, domeY + 0.2, CHURCH_TOWER_Z]);
    const railR = CHURCH.towerWidth * 0.52;
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      addBox(
        trim,
        [0.12, 0.72, 0.12],
        [CHURCH_TOWER_X + Math.cos(a) * railR, domeY + 0.52, CHURCH_TOWER_Z + Math.sin(a) * railR],
      );
    }
    addCyl(trim, railR + 0.08, railR + 0.08, 0.1, 8, [CHURCH_TOWER_X, domeY + 0.9, CHURCH_TOWER_Z], [0, Math.PI / 8, 0]);
  }
  const dome = new THREE.SphereGeometry(
    CHURCH.towerWidth * 0.42,
    segs(quality, 16, 10),
    segs(quality, 10, 6),
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  towerDome.push(apply(dome, [CHURCH_TOWER_X, domeY + 0.35, CHURCH_TOWER_Z]));
  addBox(trim, [0.12, CHURCH.crossHeight, 0.12], [
    CHURCH_TOWER_X,
    domeY + 0.35 + CHURCH.towerWidth * 0.42 + CHURCH.crossHeight / 2,
    CHURCH_TOWER_Z,
  ]);
  addBox(trim, [0.85, 0.12, 0.12], [
    CHURCH_TOWER_X,
    domeY + 0.35 + CHURCH.towerWidth * 0.42 + CHURCH.crossHeight * 0.72,
    CHURCH_TOWER_Z,
  ]);

  return {
    plaster: merge(plaster),
    trim: merge(trim),
    brick: merge(brick),
    roof: merge(roof),
    towerDome: merge(towerDome),
    crossingDome: merge(crossingDome),
    opening: merge(opening),
    wood: merge(wood),
    plinth: merge(plinth),
    convent: merge(convent),
  };
}

export function disposeChurchGeometry(geometries: ChurchGeometries) {
  Object.values(geometries).forEach((geometry) => geometry.dispose());
}
