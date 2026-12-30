"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { buildMassingGeometries } from "@/components/journey/poblacionMassing";
import {
  LAYOUT,
  localScaleAt,
  ROAD_NETWORK,
  sampleTerrain,
  terrainHeight,
  TOWN_GRID_ROTATION,
  WORLD,
  type JourneyQuality,
  type Path2,
} from "@/data/journeyWorld";
import { buildPoblacionLayout } from "@/data/poblacionLayout";
import { SCALE } from "@/data/worldScale";
import type { JourneyMaterials } from "@/components/journey/journeyMaterials";

type Props = {
  materials: JourneyMaterials;
  quality: JourneyQuality;
  shadows: boolean;
};

/** Small clearance above the terrain surface. */
const ROAD_LIFT = 0.35;
const TOWN_HIGHWAY_WIDTH = 11.4;
const TOWN_HIGHWAY_SIDEWALK = 1.4;

/**
 * Roads keep their built width inside the 1:1 core. In the compressed region
 * they narrow with the terrain, down to a floor that stays legible from afar.
 */
function roadWidthAt(width: number, x: number, z: number, floor: number) {
  const scale = localScaleAt(x, z);
  return Math.max(width * floor, width * scale);
}

function resample(path: Path2, spacing: number): Path2 {
  const limit = LAYOUT.terrainHalfExtentUnits - 40;
  const inside = path.filter(([x, z]) => Math.abs(x) < limit && Math.abs(z) < limit);
  if (inside.length < 2) return [];
  const curve = new THREE.CatmullRomCurve3(
    inside.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    "centripetal",
  );
  const steps = Math.max(2, Math.ceil(curve.getLength() / spacing));
  return curve.getSpacedPoints(steps).map((p) => [p.x, p.z]);
}

function townRuns(path: Path2, spacing = 12): Path2[] {
  const points = resample(path, spacing);
  const runs: Path2[] = [];
  let current: Path2 = [];
  for (const point of points) {
    if (sampleTerrain(point[0], point[1]).town > 0.2) {
      current.push(point);
    } else if (current.length) {
      if (current.length >= 2) runs.push(current);
      current = [];
    }
  }
  if (current.length >= 2) runs.push(current);
  return runs;
}

function ribbon(path: Path2, width: number, floor: number, lift: number) {
  const points = resample(path, 8);
  if (points.length < 2) return null;
  const count = points.length;
  const positions = new Float32Array(count * 6);
  const uvs = new Float32Array(count * 4);
  const indices: number[] = [];
  let run = 0;

  for (let i = 0; i < count; i += 1) {
    const [x, z] = points[i];
    const [ax, az] = points[Math.max(0, i - 1)];
    const [bx, bz] = points[Math.min(count - 1, i + 1)];
    const tx = bx - ax;
    const tz = bz - az;
    const tl = Math.hypot(tx, tz) || 1;
    const w = roadWidthAt(width, x, z, floor) / 2;
    const sx = (-tz / tl) * w;
    const sz = (tx / tl) * w;
    if (i > 0) run += Math.hypot(x - points[i - 1][0], z - points[i - 1][1]);
    // Outside the gentle town grid, allow extra clearance over coarser terrain.
    const scale = localScaleAt(x, z);
    const clearance = lift + (1 - scale) * 1.6;
    const edgeY = (ex: number, ez: number) => {
      const mid = terrainHeight(x, z);
      const edge = terrainHeight(ex, ez);
      return Math.max(mid, edge) + clearance;
    };
    positions.set([x + sx, edgeY(x + sx, z + sz), z + sz, x - sx, edgeY(x - sx, z - sz), z - sz], i * 6);
    uvs.set([0, run / 20, 1, run / 20], i * 4);
    if (i < count - 1) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function mergeRibbons(list: Array<THREE.BufferGeometry | null>) {
  const valid = list.filter((g): g is THREE.BufferGeometry => g !== null);
  if (valid.length === 0) return null;
  const merged = mergeGeometries(valid);
  valid.forEach((g) => g.dispose());
  return merged;
}

function civicDisc(x: number, z: number, radius: number, y: number) {
  const geometry = new THREE.CircleGeometry(radius, 28);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(x, y, z);
  return geometry;
}

export function PoblacionEnvironment({ materials, quality, shadows }: Props) {
  const layout = useMemo(() => buildPoblacionLayout(quality), [quality]);

  useEffect(() => {
    (window as Window & { __poblacionLayout?: typeof layout.stats }).__poblacionLayout = layout.stats;
  }, [layout]);

  const roads = useMemo(() => {
    const highways = mergeRibbons([
      ribbon(ROAD_NETWORK.maharlika, TOWN_HIGHWAY_WIDTH, 0.62, ROAD_LIFT + 0.1),
      ribbon(ROAD_NETWORK.ecoTourism, SCALE.road.regional, 0.65, ROAD_LIFT),
      ribbon(ROAD_NETWORK.coastalAccess, SCALE.road.regional, 0.6, ROAD_LIFT),
      ...(ROAD_NETWORK.streets["Mabini Extension"] ?? []).map((path) =>
        ribbon(path, SCALE.road.regional, 0.6, ROAD_LIFT),
      ),
      ribbon(ROAD_NETWORK.lutucanGuisguis, SCALE.road.regional, 0.6, ROAD_LIFT),
      ...ROAD_NETWORK.castanasLocal.map((path) => ribbon(path, SCALE.road.street, 0.55, ROAD_LIFT)),
    ]);
    const streets = mergeRibbons(
      layout.streets.map((street) => ribbon(street.path, street.width, 0.72, ROAD_LIFT)),
    );
    const sidewalks = mergeRibbons([
      ...townRuns(ROAD_NETWORK.maharlika).map((path) =>
        ribbon(path, TOWN_HIGHWAY_WIDTH + TOWN_HIGHWAY_SIDEWALK * 2, 0.62, ROAD_LIFT - 0.03),
      ),
      ...layout.streets
        .filter((street) => street.sidewalk > 0)
        .map((street) => ribbon(street.path, street.width + street.sidewalk * 2, 0.72, ROAD_LIFT - 0.04)),
    ]);
    return { highways, streets, sidewalks };
  }, [layout.streets]);

  const civic = useMemo(() => {
    const plazaY = terrainHeight(WORLD.plaza[0], WORLD.plaza[2]) + 0.08;
    return civicDisc(WORLD.plaza[0], WORLD.plaza[2], 23.5, plazaY);
  }, []);

  const massing = useMemo(
    () => buildMassingGeometries(layout.buildings, quality),
    [layout.buildings, quality],
  );

  const townMaterials = useMemo(
    () => ({
      walls: new THREE.MeshLambertMaterial({ vertexColors: true }),
      roofs: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
      highway: new THREE.MeshStandardMaterial({
        color: "#6f6b64",
        roughness: 0.92,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4,
      }),
      street: new THREE.MeshStandardMaterial({
        color: "#8d877c",
        roughness: 0.94,
        metalness: 0,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      }),
      sidewalk: new THREE.MeshStandardMaterial({
        color: "#b7b0a3",
        roughness: 0.92,
        metalness: 0.01,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
      civic: new THREE.MeshStandardMaterial({
        color: "#c3b39f",
        roughness: 0.88,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    }),
    [],
  );

  useEffect(
    () => () => {
      roads.highways?.dispose();
      roads.streets?.dispose();
      roads.sidewalks?.dispose();
    },
    [roads],
  );

  useEffect(
    () => () => {
      civic?.dispose();
    },
    [civic],
  );

  useEffect(
    () => () => {
      massing.walls.dispose();
      massing.roofs.dispose();
    },
    [massing],
  );

  useEffect(
    () => () => {
      townMaterials.walls.dispose();
      townMaterials.roofs.dispose();
      townMaterials.highway.dispose();
      townMaterials.street.dispose();
      townMaterials.sidewalk.dispose();
      townMaterials.civic.dispose();
    },
    [townMaterials],
  );

  const plazaY = terrainHeight(WORLD.plaza[0], WORLD.plaza[2]);
  const marketY = terrainHeight(WORLD.market[0], WORLD.market[2]);

  return (
    <group name="PoblacionEnvironment">
      {civic ? <mesh name="CivicGround" geometry={civic} material={townMaterials.civic} receiveShadow /> : null}
      {roads.sidewalks ? (
        <mesh name="TownSidewalks" geometry={roads.sidewalks} material={townMaterials.sidewalk} receiveShadow />
      ) : null}
      {roads.highways ? (
        <mesh name="Highways" geometry={roads.highways} material={townMaterials.highway} receiveShadow />
      ) : null}
      {roads.streets ? (
        <mesh name="Streets" geometry={roads.streets} material={townMaterials.street} receiveShadow />
      ) : null}

      <mesh position={[WORLD.plaza[0], plazaY - 0.2, WORLD.plaza[2]]} material={materials.plaza} receiveShadow>
        <cylinderGeometry args={[SCALE.plaza.radius, SCALE.plaza.radius, 1.4, 32]} />
      </mesh>

      <mesh name="PoblacionWalls" geometry={massing.walls} material={townMaterials.walls} receiveShadow />
      <mesh name="PoblacionRoofs" geometry={massing.roofs} material={townMaterials.roofs} receiveShadow />

      <group position={[WORLD.market[0], marketY, WORLD.market[2]]} rotation={[0, TOWN_GRID_ROTATION, 0]}>
        <mesh
          position={[0, SCALE.commerce.height / 2 - 0.3, 0]}
          material={materials.plasterWarm}
          castShadow={shadows}
          receiveShadow
        >
          <boxGeometry args={[SCALE.commerce.width, SCALE.commerce.height + 0.6, SCALE.commerce.depth]} />
        </mesh>
        <mesh position={[0, SCALE.commerce.height + 0.2, 0]} material={materials.roofMetal} castShadow={shadows}>
          <boxGeometry args={[SCALE.commerce.width + 1.5, 0.4, SCALE.commerce.depth + 1.5]} />
        </mesh>
      </group>
    </group>
  );
}
