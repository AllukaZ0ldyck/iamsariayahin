"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  CASTANAS_AZORA,
  CASTANAS_BOATS,
  CASTANAS_CHURCH,
  CASTANAS_COMMUNITY,
  CASTANAS_DEPOT_BERTH,
  CASTANAS_DEPOT_PIER,
  CASTANAS_EAST_PIER,
  CASTANAS_LANDING,
  CASTANAS_RIVER_MOUTH,
  CASTANAS_TANKER,
  CASTANAS_TANKS,
  GUISGUIS_PIER,
  type LatLng,
} from "@/data/castanasCoast";
import {
  geoToWorld,
  sampleTerrain,
  SEA_LEVEL,
  terrainHeight,
  type JourneyQuality,
} from "@/data/journeyWorld";
import type { JourneyMaterials } from "@/components/journey/journeyMaterials";

type Props = {
  materials: JourneyMaterials;
  shadows: boolean;
  quality: JourneyQuality;
};

const HOUSE_COUNT: Record<JourneyQuality, number> = {
  desktop: 16,
  tablet: 12,
  mobile: 8,
};

const BOAT_COUNT: Record<JourneyQuality, number> = {
  desktop: 6,
  tablet: 5,
  mobile: 4,
};

function worldOf(point: LatLng): [number, number] {
  const [x, , z] = geoToWorld(point.lat, point.lng);
  return [x, z];
}

function heading(a: [number, number], b: [number, number]) {
  return Math.atan2(b[0] - a[0], b[1] - a[1]);
}

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function Pier({
  path,
  width,
  material,
  shadows,
}: {
  path: LatLng[];
  width: number;
  material: THREE.Material;
  shadows: boolean;
}) {
  const segments = useMemo(() => {
    const points = path.map(worldOf);
    const items: Array<{
      position: [number, number, number];
      rotation: number;
      length: number;
      piles: number[];
    }> = [];
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i];
      const b = points[i + 1];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (length < 0.4) continue;
      const mx = (a[0] + b[0]) / 2;
      const mz = (a[1] + b[1]) / 2;
      const landY = terrainHeight(mx, mz);
      const y = Math.max(SEA_LEVEL + 1.05, landY + 0.3);
      const pileCount = Math.max(1, Math.round(length / 7));
      const piles = Array.from({ length: pileCount }, (_, pile) => {
        const t = pileCount === 1 ? 0 : pile / (pileCount - 1) - 0.5;
        return t * length * 0.86;
      });
      items.push({
        position: [mx, y, mz],
        rotation: heading(a, b),
        length: length + width * 0.2,
        piles,
      });
    }
    return items;
  }, [path, width]);

  return (
    <group>
      {segments.map((segment, index) => (
        <group key={index} position={segment.position} rotation={[0, segment.rotation, 0]}>
          <mesh material={material} castShadow={shadows} receiveShadow>
            <boxGeometry args={[width, 0.38, segment.length]} />
          </mesh>
          {segment.piles.map((along) =>
            [-0.32, 0.32].map((side) => (
              <mesh
                key={`${along}-${side}`}
                position={[side * width, -0.85, along]}
                material={material}
                castShadow={shadows}
              >
                <boxGeometry args={[0.22, 1.6, 0.22]} />
              </mesh>
            )),
          )}
        </group>
      ))}
    </group>
  );
}

function Banca({
  position,
  rotation,
  color,
}: {
  position: [number, number, number];
  rotation: number;
  color: string;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1.7, 0.48, 7.2]} />
        <meshStandardMaterial color={color} roughness={0.62} metalness={0.04} />
      </mesh>
      <mesh position={[1.3, -0.04, 0]} rotation={[0, 0, 0.22]}>
        <cylinderGeometry args={[0.07, 0.07, 5.8, 5]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.82} />
      </mesh>
      <mesh position={[-1.3, -0.04, 0]} rotation={[0, 0, -0.22]}>
        <cylinderGeometry args={[0.07, 0.07, 5.8, 5]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.82} />
      </mesh>
    </group>
  );
}

function Instances({
  items,
  geometry,
  material,
  shadows,
}: {
  items: Array<{ matrix: THREE.Matrix4; color: THREE.Color }>;
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  shadows: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    items.forEach((item, i) => {
      mesh.setMatrixAt(i, item.matrix);
      mesh.setColorAt(i, item.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  if (items.length === 0) return null;
  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, items.length]}
      castShadow={shadows}
      receiveShadow
    />
  );
}

/** Castañas community, fish landing, oil depot, piers, and fishing boats. */
export function CoastalEnvironment({ materials, shadows, quality }: Props) {
  const church = useMemo(() => worldOf(CASTANAS_CHURCH), []);
  const landing = useMemo(() => worldOf(CASTANAS_LANDING), []);
  const azora = worldOf(CASTANAS_AZORA);
  const berthStart = worldOf(CASTANAS_DEPOT_BERTH[0]);
  const berthEnd = worldOf(CASTANAS_DEPOT_BERTH[2]);
  const tankerYaw = heading(berthStart, berthEnd);
  const tankerBase = worldOf(CASTANAS_TANKER);
  const tanker = [
    tankerBase[0] + Math.cos(tankerYaw) * 3.4,
    tankerBase[1] - Math.sin(tankerYaw) * 3.4,
  ] as [number, number];
  const churchYaw = heading(church, landing);
  const landingYaw = heading(landing, worldOf(CASTANAS_DEPOT_PIER[0]));

  const assets = useMemo(() => {
    const wall = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const roof = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const tank = new THREE.CylinderGeometry(0.5, 0.5, 1, 16).translate(0, 0.5, 0);
    const wallMaterial = new THREE.MeshLambertMaterial({ color: "#ffffff" });
    const roofMaterial = new THREE.MeshLambertMaterial({ color: "#ffffff" });
    const tankMaterial = new THREE.MeshLambertMaterial({ color: "#ffffff" });
    return { wall, roof, tank, wallMaterial, roofMaterial, tankMaterial };
  }, []);

  useEffect(
    () => () => Object.values(assets).forEach((asset) => asset.dispose()),
    [assets],
  );

  const houses = useMemo(() => {
    const rand = seeded(41);
    const anchors = CASTANAS_COMMUNITY.map(worldOf);
    const tanks = CASTANAS_TANKS.map(worldOf);
    const wallTints = ["#efe6d2", "#e4d3b8", "#f3f0e8", "#d7c4aa", "#cfd6d2"].map(
      (c) => new THREE.Color(c),
    );
    const roofTints = ["#8e5a45", "#8a8f93", "#6d5a4c", "#9b6a50", "#5f6d74"].map(
      (c) => new THREE.Color(c),
    );
    const walls: Array<{ matrix: THREE.Matrix4; color: THREE.Color }> = [];
    const roofs: Array<{ matrix: THREE.Matrix4; color: THREE.Color }> = [];
    const taken: Array<[number, number]> = [];
    const dummy = new THREE.Object3D();
    const target = HOUSE_COUNT[quality];

    for (let attempt = 0; attempt < target * 18 && taken.length < target; attempt += 1) {
      const anchor = anchors[Math.floor(rand() * anchors.length)];
      const x = anchor[0] + (rand() - 0.5) * 34;
      const z = anchor[1] + (rand() - 0.5) * 34;
      const sample = sampleTerrain(x, z);
      if (sample.shore < 22) continue;
      if (Math.hypot(x - church[0], z - church[1]) < 16) continue;
      if (Math.hypot(x - landing[0], z - landing[1]) < 14) continue;
      if (tanks.some(([tx, tz]) => Math.hypot(x - tx, z - tz) < 18)) continue;
      if (taken.some(([tx, tz]) => (tx - x) ** 2 + (tz - z) ** 2 < 121)) continue;
      taken.push([x, z]);

      const width = 6.2 + rand() * 2.2;
      const depth = 5.4 + rand() * 1.8;
      const height = rand() < 0.22 ? 6.6 : 4.2;
      const rotation = rand() * Math.PI;
      const y = terrainHeight(x, z) - 0.35;

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rotation, 0);
      dummy.scale.set(width, height + 0.35, depth);
      dummy.updateMatrix();
      walls.push({
        matrix: dummy.matrix.clone(),
        color: wallTints[taken.length % wallTints.length],
      });

      dummy.position.set(x, y + height + 0.35, z);
      dummy.scale.set(width + 0.8, 1.3, depth + 0.8);
      dummy.updateMatrix();
      roofs.push({
        matrix: dummy.matrix.clone(),
        color: roofTints[Math.floor(rand() * roofTints.length)],
      });
    }
    return { walls, roofs };
  }, [church, landing, quality]);

  const tanks = useMemo(() => {
    const dummy = new THREE.Object3D();
    return CASTANAS_TANKS.map((tank, index) => {
      const [x, z] = worldOf(tank);
      // Regional compression shrinks mapped diameters; keep the farm readable.
      const diameter = Math.max(4.6, tank.diameterM * 0.2);
      const height = diameter * 0.7;
      const y = terrainHeight(x, z) - 0.2;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(diameter, height, diameter);
      dummy.updateMatrix();
      return {
        matrix: dummy.matrix.clone(),
        color: new THREE.Color(index % 3 === 0 ? "#f4f1ea" : "#ebe6dc"),
      };
    });
  }, []);

  const boats = useMemo(() => {
    const rand = seeded(9);
    return CASTANAS_BOATS.slice(0, BOAT_COUNT[quality]).map((boat, index) => {
      const [x, z] = worldOf(boat);
      return {
        position: [x, SEA_LEVEL + 0.28, z] as [number, number, number],
        rotation: rand() * Math.PI * 2,
        color: ["#efe6d4", "#d9c7a4", "#c45c3e", "#efe6d4", "#7ea0b5"][index % 5],
      };
    });
  }, [quality]);

  const churchY = terrainHeight(church[0], church[1]);
  const landingY = terrainHeight(landing[0], landing[1]);
  const azoraY = terrainHeight(azora[0], azora[1]);
  const depotPad = worldOf({ lat: 13.8782, lng: 121.5596 });
  const depotY = terrainHeight(depotPad[0], depotPad[1]);
  const river = worldOf(CASTANAS_RIVER_MOUTH);

  return (
    <group name="CoastalEnvironment">
      <Instances
        items={houses.walls}
        geometry={assets.wall}
        material={assets.wallMaterial}
        shadows={shadows}
      />
      <Instances
        items={houses.roofs}
        geometry={assets.roof}
        material={assets.roofMaterial}
        shadows={shadows}
      />
      <Instances
        items={tanks}
        geometry={assets.tank}
        material={assets.tankMaterial}
        shadows={shadows}
      />

      <group position={[church[0], churchY, church[1]]} rotation={[0, churchYaw, 0]}>
        <mesh position={[0, 3.8, 0]} material={materials.plasterWhite} castShadow={shadows} receiveShadow>
          <boxGeometry args={[9.2, 6.8, 15.5]} />
        </mesh>
        <mesh position={[0, 8.1, 0]} material={materials.roofClay} castShadow={shadows}>
          <boxGeometry args={[10.1, 1.1, 16.2]} />
        </mesh>
        <mesh position={[0, 7.1, 8.2]} material={materials.plasterCream} castShadow={shadows}>
          <boxGeometry args={[4.6, 9.6, 3.8]} />
        </mesh>
        <mesh position={[0, 12.4, 8.2]} material={materials.roofClay} castShadow={shadows}>
          <coneGeometry args={[2.6, 2.4, 4]} />
        </mesh>
      </group>

      <group position={[landing[0], landingY, landing[1]]} rotation={[0, landingYaw, 0]}>
        <mesh position={[0, 2.6, 0]} material={materials.plasterWarm} castShadow={shadows} receiveShadow>
          <boxGeometry args={[13.5, 4.6, 8.6]} />
        </mesh>
        <mesh position={[0, 5.4, 0]} material={materials.roofMetal} castShadow={shadows}>
          <boxGeometry args={[14.6, 0.4, 9.6]} />
        </mesh>
        <mesh position={[0, 0.25, 6.2]} material={materials.concrete} receiveShadow>
          <boxGeometry args={[16, 0.5, 4.5]} />
        </mesh>
      </group>

      <group position={[azora[0], azoraY, azora[1]]} rotation={[0, landingYaw, 0]}>
        <mesh position={[0, 2.6, 0]} material={materials.weatheredWhite} castShadow={shadows} receiveShadow>
          <boxGeometry args={[10, 4.6, 7]} />
        </mesh>
        <mesh position={[0, 5.4, 0]} material={materials.roofMetal} castShadow={shadows}>
          <boxGeometry args={[11, 0.32, 7.8]} />
        </mesh>
      </group>

      <mesh
        position={[depotPad[0], depotY + 0.08, depotPad[1]]}
        rotation={[-Math.PI / 2, 0, 0.4]}
        material={materials.concrete}
        receiveShadow
      >
        <planeGeometry args={[42, 28]} />
      </mesh>

      <Pier path={CASTANAS_DEPOT_PIER} width={3.6} material={materials.concrete} shadows={shadows} />
      <Pier path={CASTANAS_DEPOT_BERTH} width={5.4} material={materials.concrete} shadows={shadows} />
      <Pier path={CASTANAS_EAST_PIER} width={3.4} material={materials.concrete} shadows={shadows} />
      <Pier path={GUISGUIS_PIER} width={3.2} material={materials.concrete} shadows={shadows} />

      <group position={[tanker[0], SEA_LEVEL + 1.1, tanker[1]]} rotation={[0, tankerYaw, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.4, 2.2, 26]} />
          <meshStandardMaterial color="#8d3b32" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[0, 1.6, -8.2]} castShadow>
          <boxGeometry args={[4.8, 2.1, 5.6]} />
          <meshStandardMaterial color="#efe8dc" roughness={0.5} metalness={0.08} />
        </mesh>
      </group>

      {boats.map((boat, index) => (
        <Banca key={index} position={boat.position} rotation={boat.rotation} color={boat.color} />
      ))}

      <mesh position={[river[0], SEA_LEVEL + 0.05, river[1]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7.5, 16]} />
        <meshStandardMaterial color="#3d6d78" roughness={0.35} metalness={0.05} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
