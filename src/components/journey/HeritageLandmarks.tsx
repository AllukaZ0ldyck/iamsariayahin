"use client";

import type { ReactNode } from "react";
import {
  ROAD_NETWORK,
  terrainHeight,
  TOWN_GRID_ROTATION,
  WORLD,
  type JourneyQuality,
  type Path2,
  type Vec3,
} from "@/data/journeyWorld";
import { LEGACY_MODEL_SCALE } from "@/data/worldScale";
import type { JourneyMaterials } from "@/components/journey/journeyMaterials";
import { SaintFrancisChurch } from "@/components/journey/SaintFrancisChurch";
import { EnriquezHouse } from "@/components/journey/EnriquezHouse";
import { CHURCH_FACADE_YAW } from "@/components/journey/church/churchDimensions";

type Props = {
  materials: JourneyMaterials;
  shadows: boolean;
  highlightId: string | null;
  quality: JourneyQuality;
};

function Highlight({
  active,
  radius,
}: {
  active: boolean;
  radius: number;
}) {
  if (!active) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.7, 0]}>
      <ringGeometry args={[radius, radius + 0.35, 32]} />
      <meshStandardMaterial
        color="#d4452f"
        emissive="#d4452f"
        emissiveIntensity={0.7}
        roughness={0.4}
      />
    </mesh>
  );
}

function Gala({ materials, shadows }: { materials: JourneyMaterials; shadows: boolean }) {
  return (
    <group>
      <mesh position={[0, 3.3, 0]} material={materials.plasterCream} castShadow={shadows} receiveShadow>
        <boxGeometry args={[11.2, 6.6, 7.4]} />
      </mesh>
      <mesh position={[0, 4.2, 3.5]} material={materials.plasterCream} castShadow={shadows}>
        <boxGeometry args={[3.4, 7.4, 1.6]} />
      </mesh>
      <mesh position={[0, 7.6, 3.55]} material={materials.glass}>
        <boxGeometry args={[1.8, 3.6, 0.08]} />
      </mesh>
      <mesh position={[0, 7.15, 0]} material={materials.roofMetal} castShadow={shadows}>
        <boxGeometry args={[12.4, 0.22, 8.8]} />
      </mesh>
      <mesh position={[-3.6, 4.6, 3.75]} material={materials.concrete}>
        <boxGeometry args={[2.4, 0.12, 1.1]} />
      </mesh>
      <mesh position={[3.6, 4.6, 3.75]} material={materials.concrete}>
        <boxGeometry args={[2.4, 0.12, 1.1]} />
      </mesh>
    </group>
  );
}

function Municipio({ materials, shadows }: { materials: JourneyMaterials; shadows: boolean }) {
  return (
    <group>
      <mesh position={[0, 3.2, 0]} material={materials.plasterWarm} castShadow={shadows} receiveShadow>
        <boxGeometry args={[8.8, 6.4, 6.2]} />
      </mesh>
      <mesh position={[0, 6.7, 3.05]} material={materials.trim} castShadow={shadows}>
        <boxGeometry args={[3.2, 1.8, 0.3]} />
      </mesh>
      <mesh position={[0, 7.7, 3.05]} material={materials.trim}>
        <coneGeometry args={[1.7, 1.1, 3]} />
      </mesh>
      <mesh position={[0, 2.1, 3.15]} material={materials.wood}>
        <boxGeometry args={[1.5, 2.4, 0.12]} />
      </mesh>
      {[-2.6, 2.6].map((x) => (
        <mesh key={x} position={[x, 4.4, 3.14]} material={materials.shutter}>
          <boxGeometry args={[1.4, 1.6, 0.08]} />
        </mesh>
      ))}
    </group>
  );
}

function Plaza({ materials, shadows }: { materials: JourneyMaterials; shadows: boolean }) {
  return (
    <group>
      <mesh position={[0, 1.7, 0]} material={materials.concrete} castShadow={shadows}>
        <boxGeometry args={[1.5, 3.4, 1.5]} />
      </mesh>
      <mesh position={[0, 3.7, 0]} material={materials.trim} castShadow={shadows}>
        <cylinderGeometry args={[0.28, 0.38, 1.1, 8]} />
      </mesh>
      <mesh position={[3.8, 0.7, -2.4]} material={materials.concrete} receiveShadow>
        <boxGeometry args={[3.4, 1.4, 3.4]} />
      </mesh>
      <mesh position={[3.8, 1.55, -2.4]} material={materials.plasterCream} castShadow={shadows}>
        <cylinderGeometry args={[1.5, 1.7, 0.3, 12]} />
      </mesh>
    </group>
  );
}

function VillaSariaya({ materials, shadows }: { materials: JourneyMaterials; shadows: boolean }) {
  return (
    <group>
      <mesh position={[0, 3.4, 0]} material={materials.plasterCream} castShadow={shadows} receiveShadow>
        <boxGeometry args={[12, 6.8, 6.4]} />
      </mesh>
      <mesh position={[0, 6.95, 0.4]} material={materials.roofDark} castShadow={shadows}>
        <boxGeometry args={[12.6, 0.2, 7.2]} />
      </mesh>
    </group>
  );
}

/**
 * Landmark meshes put the façade on local +Z. A yaw of atan2(dx, dz) turns
 * that façade toward a world offset (dx, dz).
 */
function yawToward(from: Vec3, toX: number, toZ: number) {
  return Math.atan2(toX - from[0], toZ - from[2]);
}

function nearestOnPath(path: Path2, x: number, z: number) {
  let best = Infinity;
  let found: [number, number] = [x, z];
  for (let i = 0; i < path.length - 1; i += 1) {
    const [ax, az] = path[i];
    const [bx, bz] = path[i + 1];
    const vx = bx - ax;
    const vz = bz - az;
    const len2 = vx * vx + vz * vz || 1;
    const t = Math.min(1, Math.max(0, ((x - ax) * vx + (z - az) * vz) / len2));
    const px = ax + vx * t;
    const pz = az + vz * t;
    const d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < best) {
      best = d;
      found = [px, pz];
    }
  }
  return found;
}

function facingStreet(at: Vec3, path: Path2) {
  const [x, z] = nearestOnPath(path, at[0], at[2]);
  return yawToward(at, x, z);
}

function nearestStreet(at: Vec3) {
  const paths: Path2[] = [ROAD_NETWORK.maharlika, ...Object.values(ROAD_NETWORK.streets).flat()];
  let best = Infinity;
  let chosen = ROAD_NETWORK.maharlika;
  for (const path of paths) {
    const [x, z] = nearestOnPath(path, at[0], at[2]);
    const d = (x - at[0]) ** 2 + (z - at[2]) ** 2;
    if (d < best) {
      best = d;
      chosen = path;
    }
  }
  return facingStreet(at, chosen);
}

function Landmark({
  at,
  facing,
  scale = LEGACY_MODEL_SCALE,
  yOffset = -0.4,
  children,
}: {
  at: Vec3;
  facing: number;
  scale?: number;
  yOffset?: number;
  children: ReactNode;
}) {
  return (
    <group
      position={[at[0], terrainHeight(at[0], at[2]) + yOffset, at[2]]}
      rotation={[0, facing, 0]}
      scale={scale}
    >
      {children}
    </group>
  );
}

export function HeritageLandmarks({ materials, shadows, highlightId, quality }: Props) {
  return (
    <group name="HeritageLandmarks">
      <Landmark
        at={WORLD.church}
        facing={CHURCH_FACADE_YAW}
        scale={1}
        yOffset={0.02}
      >
        <SaintFrancisChurch quality={quality} shadows={shadows} />
        <Highlight active={highlightId === "church"} radius={14} />
      </Landmark>
      <Landmark at={WORLD.plaza} facing={TOWN_GRID_ROTATION}>
        <group position={[0, 0.4, 0]}>
          <Plaza materials={materials} shadows={shadows} />
        </group>
        <Highlight active={highlightId === "plaza"} radius={6.5} />
      </Landmark>
      <Landmark
        at={WORLD.enriquez}
        facing={facingStreet(WORLD.enriquez, ROAD_NETWORK.maharlika)}
        scale={1}
        yOffset={0.02}
      >
        <EnriquezHouse quality={quality} shadows={shadows} />
        <Highlight active={highlightId === "enriquez"} radius={12.4} />
      </Landmark>
      <Landmark at={WORLD.municipio} facing={nearestStreet(WORLD.municipio)}>
        <Municipio materials={materials} shadows={shadows} />
        <Highlight active={highlightId === "municipio"} radius={6} />
      </Landmark>
      <Landmark at={WORLD.gala} facing={nearestStreet(WORLD.gala)}>
        <Gala materials={materials} shadows={shadows} />
        <Highlight active={highlightId === "gala"} radius={7} />
      </Landmark>
      <Landmark at={WORLD.villaSariaya} facing={nearestStreet(WORLD.villaSariaya)}>
        <VillaSariaya materials={materials} shadows={shadows} />
      </Landmark>
    </group>
  );
}
