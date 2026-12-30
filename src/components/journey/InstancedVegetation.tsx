"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  fbm,
  LAYOUT,
  sampleTerrain,
  shorelineOffsetAt,
  terrainSlope,
  ZONES,
  type TerrainSample,
} from "@/data/journeyWorld";
import { SCALE } from "@/data/worldScale";
import type { JourneyMaterials } from "@/components/journey/journeyMaterials";
import {
  createCanopyClumpGeometry,
  createCanopyClumpStemGeometry,
  createTreeCrownGeometry,
  createTreeTrunkGeometry,
  TREE_KINDS,
  type TreeKind,
} from "@/components/journey/vegetationGeometry";

type Props = {
  materials: JourneyMaterials;
  coconutCount: number;
  treeCount: number;
  canopyCount: number;
  grassCount: number;
  shadows?: boolean;
};

type ZoneId = "foothill" | "mid" | "upper";

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function hash01(x: number, z: number) {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

type Item = {
  x: number;
  y: number;
  z: number;
  s: number;
  r: number;
  sx: number;
  sy: number;
  trunk: number;
  lean: number;
  kind: TreeKind;
  zone: ZoneId;
  tint: number;
};

function scatter(
  count: number,
  seed: number,
  pick: (rand: () => number) => [number, number],
  accept: (s: TerrainSample, x: number, z: number, rand: () => number) => boolean,
  vary?: (rand: () => number, s: TerrainSample, x: number, z: number) => Partial<Item>,
) {
  const rand = seeded(seed);
  const items: Item[] = [];
  let guard = 0;
  while (items.length < count && guard < count * 64) {
    guard += 1;
    const [x, z] = pick(rand);
    const s = sampleTerrain(x, z);
    if (!accept(s, x, z, rand)) continue;
    const extra = vary?.(rand, s, x, z) ?? {};
    items.push({
      x,
      y: s.height,
      z,
      s: extra.s ?? 0.8 + rand() * 0.4,
      r: extra.r ?? rand() * Math.PI * 2,
      sx: extra.sx ?? 1,
      sy: extra.sy ?? 1,
      trunk: extra.trunk ?? 1,
      lean: extra.lean ?? 0,
      kind: extra.kind ?? "broadleaf",
      zone: extra.zone ?? "mid",
      tint: extra.tint ?? rand(),
    });
  }
  return items;
}

function tooClose(items: Item[], x: number, z: number, minDist: number) {
  const d2 = minDist * minDist;
  for (let i = 0; i < items.length; i += 1) {
    const dx = items[i].x - x;
    const dz = items[i].z - z;
    if (dx * dx + dz * dz < d2) return true;
  }
  return false;
}

function scatterForest(
  count: number,
  seed: number,
  pick: (rand: () => number) => [number, number],
  accept: (s: TerrainSample, x: number, z: number, rand: () => number) => boolean,
  spacing: (s: TerrainSample, x: number, z: number) => number,
  vary?: (rand: () => number, s: TerrainSample, x: number, z: number) => Partial<Item>,
) {
  const rand = seeded(seed);
  const items: Item[] = [];
  let guard = 0;
  let relax = 1;
  const limit = count * 90;
  while (items.length < count && guard < limit) {
    guard += 1;
    if (guard > count * 40 && items.length < count * 0.82) relax = 0.72;
    if (guard > count * 62 && items.length < count * 0.92) relax = 0.52;
    const [x, z] = pick(rand);
    const s = sampleTerrain(x, z);
    if (!accept(s, x, z, rand)) continue;
    if (tooClose(items, x, z, spacing(s, x, z) * relax)) continue;
    const extra = vary?.(rand, s, x, z) ?? {};
    items.push({
      x,
      y: s.height,
      z,
      s: extra.s ?? 0.8 + rand() * 0.4,
      r: extra.r ?? rand() * Math.PI * 2,
      sx: extra.sx ?? 1,
      sy: extra.sy ?? 1,
      trunk: extra.trunk ?? 1,
      lean: extra.lean ?? 0,
      kind: extra.kind ?? "broadleaf",
      zone: extra.zone ?? "mid",
      tint: extra.tint ?? rand(),
    });
  }
  return items;
}

function within(bounds: { minX: number; maxX: number; minZ: number; maxZ: number }, pad = 0) {
  return (rand: () => number): [number, number] => [
    bounds.minX - pad + rand() * (bounds.maxX - bounds.minX + pad * 2),
    bounds.minZ - pad + rand() * (bounds.maxZ - bounds.minZ + pad * 2),
  ];
}

function near(centers: Array<[number, number]>, spread: number) {
  return (rand: () => number): [number, number] => {
    const [x, z] = centers[Math.floor(rand() * centers.length)];
    const stretch = 0.55 + rand() * 0.9;
    const radius = spread * stretch * Math.pow(rand(), 0.62);
    const a = rand() * Math.PI * 2;
    const wobble = 0.72 + hash01(x + radius, z - radius) * 0.56;
    return [x + Math.cos(a) * radius * wobble, z + Math.sin(a) * radius * (1.18 - wobble * 0.28)];
  };
}

function mixedPick(
  centers: Array<[number, number]>,
  spread: number,
  fallback: (rand: () => number) => [number, number],
  clusterShare: number,
) {
  const clustered = centers.length ? near(centers, spread) : fallback;
  return (rand: () => number): [number, number] => (rand() < clusterShare ? clustered(rand) : fallback(rand));
}

function clusterCenters(
  count: number,
  seed: number,
  pick: (rand: () => number) => [number, number],
  accept: (s: TerrainSample, x: number, z: number) => boolean,
) {
  const rand = seeded(seed);
  const centers: Array<[number, number]> = [];
  let guard = 0;
  while (centers.length < count && guard < count * 40) {
    guard += 1;
    const [x, z] = pick(rand);
    if (!accept(sampleTerrain(x, z), x, z)) continue;
    centers.push([x, z]);
  }
  return centers;
}

const TRUNK = 4.2;

function mountainClearing(x: number, z: number) {
  return fbm(x / 154 + 6.2, z / 154 - 3.4, 3);
}

function mountainCover(x: number, z: number) {
  return fbm(x / 86 - 2.8, z / 86 + 7.1, 4);
}

function mountainPatch(x: number, z: number) {
  return fbm(x / 38 + 1.7, z / 38 - 5.5, 2);
}

function mountainDrainage(x: number, z: number) {
  return fbm(x / 44 + 2.4, z / 98 - 4.6, 3);
}

function ridgeExposure(elevation: number, slope: number) {
  const high = THREE.MathUtils.smoothstep(elevation, 1520, 1980);
  const steep = THREE.MathUtils.smoothstep(slope, 0.42, 0.84);
  return high * (0.28 + steep * 0.72);
}

function habitatDensity(x: number, z: number, s: TerrainSample, zone: ZoneId) {
  const slope = terrainSlope(x, z);
  const cover = mountainCover(x, z);
  const clearing = mountainClearing(x, z);
  const patch = mountainPatch(x, z);
  const drainage = mountainDrainage(x, z);
  const exposure = ridgeExposure(s.elevation, slope);
  let density = cover * 0.46 + patch * 0.22 + clearing * 0.18 + (1 - Math.abs(drainage - 0.5) * 1.4) * 0.14;
  density *= 1 - THREE.MathUtils.smoothstep(slope, 0.74, 1.18);
  density *= 1 - exposure;
  if (clearing < 0.33) density *= zone === "foothill" ? 0.12 : 0.2;
  if (drainage < 0.3 && slope > 0.2) density *= 0.38;
  if (zone === "foothill") {
    density *= 0.5 + cover * 0.42;
    density *= THREE.MathUtils.smoothstep(s.elevation, 168, 230) * (1 - THREE.MathUtils.smoothstep(s.elevation, 520, 640));
  }
  if (zone === "mid") {
    density = 0.42 + density * 0.7;
    density *= THREE.MathUtils.smoothstep(s.elevation, 430, 540) * (1 - THREE.MathUtils.smoothstep(s.elevation, 1240, 1380));
  }
  if (zone === "upper") {
    density *= 0.42 + cover * 0.28;
    density *= 1 - THREE.MathUtils.smoothstep(s.elevation, 1680, 1960);
  }
  return density;
}

function pickKind(zone: ZoneId, x: number, z: number): TreeKind {
  const n = hash01(x * 0.17, z * 0.13);
  const m = hash01(x * 0.09 + 4.2, z * 0.11 - 2.7);
  if (zone === "foothill") {
    if (n < 0.34) return "broadleaf";
    if (n < 0.58) return "cluster";
    if (n < 0.8) return "layered";
    return m < 0.55 ? "forest" : "broadleaf";
  }
  if (zone === "mid") {
    if (n < 0.26) return "forest";
    if (n < 0.5) return "layered";
    if (n < 0.74) return "broadleaf";
    return "cluster";
  }
  if (n < 0.18) return "broadleaf";
  if (n < 0.4) return "cluster";
  if (n < 0.68) return "forest";
  return "layered";
}

function treeVariation(zone: ZoneId) {
  return (rand: () => number, s: TerrainSample, x: number, z: number): Partial<Item> => {
    const kind = pickKind(zone, x, z);
    const upperFade = zone === "upper" ? 1 - Math.max(0, s.elevation - 1480) / 920 : 1;
    const slope = terrainSlope(x, z);
    const heightJitter = rand();
    const widthJitter = rand();
    const crownJitter = rand();
    const trunkJitter = rand();
    const sy = 0.9 + crownJitter * 0.18;
    return {
      kind,
      zone,
      s:
        (zone === "foothill" ? 0.78 : zone === "mid" ? 0.7 : 0.52) +
        heightJitter * (zone === "upper" ? 0.3 : 0.48) * upperFade,
      sx: 0.84 + widthJitter * 0.36,
      sy,
      trunk: sy * (0.98 + trunkJitter * 0.04),
      lean: (rand() - 0.5) * (zone === "upper" ? 0.16 : 0.12) + (slope - 0.3) * 0.06,
      r: rand() * Math.PI * 2,
      tint: rand(),
    };
  };
}

export function InstancedVegetation({
  materials,
  coconutCount,
  treeCount,
  canopyCount,
  grassCount,
}: Props) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const mountainTrunkRefs = useRef<Array<THREE.InstancedMesh | null>>([]);
  const mountainCrownRefs = useRef<Array<THREE.InstancedMesh | null>>([]);
  const clumpRef = useRef<THREE.InstancedMesh>(null);
  const clumpStemRef = useRef<THREE.InstancedMesh>(null);
  const grassRef = useRef<THREE.InstancedMesh>(null);

  const geometries = useMemo(
    () => ({
      palmTrunk: new THREE.CylinderGeometry(0.12, 0.18, TRUNK, 6),
      palmCrown: new THREE.SphereGeometry(1.35, 8, 5),
      trunks: TREE_KINDS.map((kind) => createTreeTrunkGeometry(kind)),
      crowns: TREE_KINDS.map((kind) => createTreeCrownGeometry(kind)),
      clump: createCanopyClumpGeometry(),
      clumpStem: createCanopyClumpStemGeometry(),
      grass: new THREE.ConeGeometry(0.18, 0.55, 4),
    }),
    [],
  );

  useEffect(
    () => () => {
      geometries.palmTrunk.dispose();
      geometries.palmCrown.dispose();
      geometries.clump.dispose();
      geometries.clumpStem.dispose();
      geometries.grass.dispose();
      geometries.trunks.forEach((geometry) => geometry.dispose());
      geometries.crowns.forEach((geometry) => geometry.dispose());
    },
    [geometries],
  );

  const coconuts = useMemo(() => {
    const coastalShare = Math.round(coconutCount * 0.4);
    const groves = seeded(5);
    const coastalGroves = Array.from({ length: 18 }, () => shorelineOffsetAt(groves(), -(LAYOUT.beachWidthM * 1.6 + groves() * 1200)));
    const plainGroves = Array.from({ length: 26 }, () => [-900 + groves() * 2000, -500 + groves() * 1500] as [number, number]);
    const coastal = scatter(coastalShare, 21, near(coastalGroves, 45), (s) => s.shore > LAYOUT.beachWidthM * 1.2);
    const plains = scatter(
      coconutCount - coastalShare,
      22,
      near(plainGroves, 60),
      (s) => s.shore > 800 && s.town < 0.1 && s.elevation < 450,
    );
    return [...coastal, ...plains];
  }, [coconutCount]);

  const mountainPick = useMemo(() => {
    const bounds = ZONES.mountain.bounds;
    return (rand: () => number): [number, number] => [
      bounds.minX - 140 + rand() * (bounds.width + 280),
      bounds.minZ - 40 + rand() * (bounds.depth + 420),
    ];
  }, []);

  const southSlopePick = useMemo(() => {
    const bounds = ZONES.mountain.bounds;
    return (rand: () => number): [number, number] => {
      const [x, z] = mountainPick(rand);
      if (rand() > 0.62) return [x, z];
      const south = bounds.maxZ - rand() * bounds.depth * 0.48;
      return [x * 0.82 + (bounds.minX + bounds.width * 0.5) * 0.18, z * 0.38 + south * 0.62];
    };
  }, [mountainPick]);

  const foothillTrees = useMemo(() => {
    const count = Math.round(treeCount * 0.28);
    const centers = clusterCenters(
      42,
      41,
      mountainPick,
      (s, x, z) =>
        s.elevation > 190 &&
        s.elevation < 540 &&
        s.town < 0.05 &&
        s.shore > 900 &&
        terrainSlope(x, z) < 0.68 &&
        mountainClearing(x, z) > 0.34 &&
        mountainCover(x, z) > 0.38,
    );
    return scatterForest(
      count,
      77,
      mixedPick(centers, 28, mountainPick, 0.9),
      (s, x, z, rand) => {
        if (s.elevation < 175 || s.elevation > 590 || s.town > 0.08 || s.shore < 850) return false;
        const density = habitatDensity(x, z, s, "foothill");
        return density > 0.18 && rand() < Math.min(1, density + 0.22);
      },
      (s, x, z) => 9.4 + (1 - habitatDensity(x, z, s, "foothill")) * 9.5,
      treeVariation("foothill"),
    );
  }, [treeCount, mountainPick]);

  const midTrees = useMemo(() => {
    const count = Math.round(treeCount * 0.58);
    const centers = clusterCenters(
      64,
      53,
      southSlopePick,
      (s, x, z) =>
        s.elevation > 500 &&
        s.elevation < 1280 &&
        s.town < 0.04 &&
        terrainSlope(x, z) < 0.9 &&
        mountainClearing(x, z) > 0.32 &&
        mountainCover(x, z) > 0.34,
    );
    return scatterForest(
      count,
      88,
      mixedPick(centers, 30, southSlopePick, 0.9),
      (s, x, z, rand) => {
        if (s.elevation < 455 || s.elevation > 1340 || s.town > 0.04) return false;
        const density = habitatDensity(x, z, s, "mid");
        return density > 0.18 && rand() < Math.min(1, density + 0.34);
      },
      (s, x, z) => 5.1 + (1 - habitatDensity(x, z, s, "mid")) * 4.6,
      treeVariation("mid"),
    );
  }, [treeCount, southSlopePick]);

  const upperTrees = useMemo(() => {
    const count = Math.max(8, treeCount - foothillTrees.length - midTrees.length);
    const centers = clusterCenters(
      24,
      67,
      mountainPick,
      (s, x, z) =>
        s.elevation > 1120 &&
        s.elevation < 1860 &&
        terrainSlope(x, z) < 0.72 &&
        mountainClearing(x, z) > 0.36 &&
        ridgeExposure(s.elevation, terrainSlope(x, z)) < 0.42,
    );
    return scatterForest(
      count,
      99,
      mixedPick(centers, 26, mountainPick, 0.76),
      (s, x, z, rand) => {
        const slope = terrainSlope(x, z);
        if (s.elevation < 1080 || s.elevation > 1900 || slope > 0.8) return false;
        if (ridgeExposure(s.elevation, slope) > 0.46) return false;
        const density = habitatDensity(x, z, s, "upper");
        return density > 0.22 && rand() < Math.min(1, density + 0.16);
      },
      (s, x, z) => 13 + (1 - habitatDensity(x, z, s, "upper")) * 12,
      treeVariation("upper"),
    );
  }, [treeCount, mountainPick, foothillTrees.length, midTrees.length]);

  const mountainTrees = useMemo(
    () => [...foothillTrees, ...midTrees, ...upperTrees],
    [foothillTrees, midTrees, upperTrees],
  );

  const treesByKind = useMemo(
    () => TREE_KINDS.map((kind) => mountainTrees.filter((item) => item.kind === kind)),
    [mountainTrees],
  );

  const canopyClumps = useMemo(() => {
    const centers = clusterCenters(
      Math.max(18, Math.round(canopyCount * 0.62)),
      71,
      southSlopePick,
      (s, x, z) =>
        s.elevation > 260 &&
        s.elevation < 1580 &&
        s.town < 0.04 &&
        terrainSlope(x, z) < 0.76 &&
        mountainClearing(x, z) > 0.34 &&
        mountainCover(x, z) > 0.36,
    );
    return scatterForest(
      canopyCount,
      111,
      mixedPick(centers, 24, southSlopePick, 0.92),
      (s, x, z, rand) => {
        if (s.elevation < 240 || s.elevation > 1660 || s.town > 0.04) return false;
        const slope = terrainSlope(x, z);
        if (slope > 0.92 || ridgeExposure(s.elevation, slope) > 0.42) return false;
        const zone = s.elevation < 520 ? "foothill" : s.elevation < 1200 ? "mid" : "upper";
        const density = habitatDensity(x, z, s, zone);
        return density > 0.28 && rand() < Math.min(1, density + 0.22);
      },
      (s, x, z) => {
        const zone = s.elevation < 520 ? "foothill" : s.elevation < 1200 ? "mid" : "upper";
        return 6.2 + (1 - habitatDensity(x, z, s, zone)) * 6.4;
      },
      (rand, s) => ({
        s: 0.82 + rand() * 0.5,
        sx: 1.04 + rand() * 0.46,
        sy: 0.74 + rand() * 0.28,
        trunk: 1,
        lean: (rand() - 0.5) * 0.08,
        kind: "broadleaf",
        zone: s.elevation < 520 ? "foothill" : s.elevation < 1200 ? "mid" : "upper",
        tint: rand(),
      }),
    );
  }, [canopyCount, southSlopePick]);

  const grass = useMemo(
    () => scatter(grassCount, 133, within(ZONES.town.bounds, 80), (s) => s.town < 0.3 && s.shore > 1000),
    [grassCount],
  );

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const palm = SCALE.vegetation.coconutHeight / (TRUNK + 0.6);
    const tree = SCALE.vegetation.treeHeight / 4.25;

    coconuts.forEach((item, index) => {
      const k = palm * item.s;
      dummy.rotation.set(0.06, item.r, 0.03);
      dummy.position.set(item.x, item.y + 2.0 * k, item.z);
      dummy.scale.set(k * 0.8, k * 1.1, k * 0.8);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(index, dummy.matrix);

      dummy.position.set(item.x, item.y + TRUNK * k, item.z);
      dummy.scale.set(k * 1.35, k * 0.45, k * 1.35);
      dummy.updateMatrix();
      crownRef.current?.setMatrixAt(index, dummy.matrix);
    });

    TREE_KINDS.forEach((kind, kindIndex) => {
      const items = treesByKind[kindIndex];
      const trunkMesh = mountainTrunkRefs.current[kindIndex];
      const crownMesh = mountainCrownRefs.current[kindIndex];
      items.forEach((item, index) => {
        const zoneScale = item.zone === "foothill" ? 1.28 : item.zone === "mid" ? 1.2 : 0.96;
        const k = tree * item.s * zoneScale;
        const height = k * item.sy;
        dummy.rotation.set(item.lean, item.r, item.lean * 0.55);
        dummy.position.set(item.x, item.y, item.z);
        dummy.scale.set(k * 0.98, height, k * 0.98);
        dummy.updateMatrix();
        trunkMesh?.setMatrixAt(index, dummy.matrix);

        dummy.position.set(item.x, item.y, item.z);
        dummy.scale.set(k * 1.38 * item.sx, height, k * 1.34 * item.sx);
        dummy.updateMatrix();
        crownMesh?.setMatrixAt(index, dummy.matrix);

        color.set(item.zone === "foothill" ? "#6a8846" : item.zone === "mid" ? "#3f5e3c" : "#3a5344");
        color.offsetHSL((item.tint - 0.5) * 0.04, (item.tint - 0.5) * 0.06, (item.tint - 0.5) * 0.07);
        crownMesh?.setColorAt(index, color);
      });
      if (trunkMesh) {
        trunkMesh.instanceMatrix.needsUpdate = true;
        trunkMesh.computeBoundingSphere();
      }
      if (crownMesh) {
        crownMesh.instanceMatrix.needsUpdate = true;
        if (crownMesh.instanceColor) crownMesh.instanceColor.needsUpdate = true;
        crownMesh.computeBoundingSphere();
      }
    });

    canopyClumps.forEach((item, index) => {
      const zoneScale = item.zone === "foothill" ? 1.08 : item.zone === "mid" ? 1.06 : 0.96;
      const k = tree * item.s * zoneScale;
      const height = k * item.sy;
      dummy.rotation.set(item.lean, item.r, 0);
      dummy.position.set(item.x, item.y, item.z);
      dummy.scale.set(k * item.sx * 1.2, height, k * item.sx * 1.16);
      dummy.updateMatrix();
      clumpStemRef.current?.setMatrixAt(index, dummy.matrix);
      clumpRef.current?.setMatrixAt(index, dummy.matrix);
      color.set(item.zone === "foothill" ? "#5c8042" : item.zone === "upper" ? "#456044" : "#3c6240");
      color.offsetHSL((item.tint - 0.5) * 0.03, (item.tint - 0.5) * 0.05, (item.tint - 0.5) * 0.06);
      clumpRef.current?.setColorAt(index, color);
    });
    if (clumpStemRef.current) {
      clumpStemRef.current.instanceMatrix.needsUpdate = true;
      clumpStemRef.current.computeBoundingSphere();
    }

    grass.forEach((item, index) => {
      const k = 2.5 * item.s;
      dummy.position.set(item.x, item.y + 0.25 * k, item.z);
      dummy.rotation.set(0, item.r, 0);
      dummy.scale.setScalar(k);
      dummy.updateMatrix();
      grassRef.current?.setMatrixAt(index, dummy.matrix);
    });

    [trunkRef, crownRef, clumpStemRef, clumpRef, grassRef].forEach((ref) => {
      if (!ref.current) return;
      ref.current.instanceMatrix.needsUpdate = true;
      if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
      ref.current.computeBoundingSphere();
    });
  }, [coconuts, treesByKind, canopyClumps, grass]);

  return (
    <group name="InstancedVegetation">
      <instancedMesh ref={trunkRef} args={[geometries.palmTrunk, materials.trunk, coconuts.length]} />
      <instancedMesh ref={crownRef} args={[geometries.palmCrown, materials.foliage, coconuts.length]} />
      {TREE_KINDS.map((kind, index) => (
        <instancedMesh
          key={`${kind}-trunk`}
          ref={(node) => {
            mountainTrunkRefs.current[index] = node;
          }}
          args={[geometries.trunks[index], materials.trunk, Math.max(1, treesByKind[index].length)]}
          count={treesByKind[index].length}
        />
      ))}
      {TREE_KINDS.map((kind, index) => (
        <instancedMesh
          key={`${kind}-crown`}
          ref={(node) => {
            mountainCrownRefs.current[index] = node;
          }}
          args={[geometries.crowns[index], materials.foliageMountain, Math.max(1, treesByKind[index].length)]}
          count={treesByKind[index].length}
        />
      ))}
      <instancedMesh
        ref={clumpStemRef}
        args={[geometries.clumpStem, materials.trunk, Math.max(1, canopyClumps.length)]}
        count={canopyClumps.length}
      />
      <instancedMesh
        ref={clumpRef}
        args={[geometries.clump, materials.canopyClump, Math.max(1, canopyClumps.length)]}
        count={canopyClumps.length}
      />
      <instancedMesh ref={grassRef} args={[geometries.grass, materials.foliage, grass.length]} />
    </group>
  );
}
