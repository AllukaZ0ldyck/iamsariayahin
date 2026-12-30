"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ROAD_NETWORK, terrainHeight } from "@/data/journeyWorld";
import { LEGACY_MODEL_SCALE } from "@/data/worldScale";

type Props = {
  playing: boolean;
  visible: boolean;
};

export function JeepneyModel({ playing, visible }: Props) {
  const group = useRef<THREE.Group>(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        ROAD_NETWORK.maharlika
          .filter(([x]) => x > -220 && x < 320)
          .map(([x, z]) => new THREE.Vector3(x, 0, z)),
        false,
        "centripetal",
      ),
    [],
  );
  const progress = useRef(0);

  useFrame((_, delta) => {
    if (!group.current || !visible) return;
    if (playing) progress.current = (progress.current + delta * 0.035) % 1;
    const point = curve.getPoint(progress.current);
    const tangent = curve.getTangent(progress.current);
    const y = terrainHeight(point.x, point.z) + 0.45;
    group.current.position.set(point.x, y, point.z);
    group.current.rotation.y = Math.atan2(tangent.x, tangent.z);
  });

  return (
    <group ref={group} visible={visible} scale={LEGACY_MODEL_SCALE}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.15, 0.85, 3.3]} />
        <meshStandardMaterial color="#f4efe6" roughness={0.45} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.12, -0.1]} castShadow>
        <boxGeometry args={[1.18, 0.18, 3.1]} />
        <meshStandardMaterial color="#d4452f" roughness={0.4} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.72, 1.35]}>
        <boxGeometry args={[0.95, 0.42, 0.08]} />
        <meshStandardMaterial color="#8fb4c4" roughness={0.15} metalness={0.2} />
      </mesh>
      {[-0.85, 0.85].map((z) =>
        [-0.58, 0.58].map((x) => (
          <mesh key={`${x}-${z}`} position={[x, 0.22, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.16, 10]} />
            <meshStandardMaterial color="#1b211d" roughness={0.7} />
          </mesh>
        )),
      )}
    </group>
  );
}
