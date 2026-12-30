"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { geoToWorld, SEA_LEVEL } from "@/data/journeyWorld";
import { LEGACY_MODEL_SCALE } from "@/data/worldScale";

type Props = {
  playing: boolean;
  visible: boolean;
};

const BAY_PATH: Array<[number, number]> = [
  [13.8688, 121.5498],
  [13.8664, 121.5546],
  [13.8672, 121.5608],
  [13.8696, 121.5664],
];

export function BoatModel({ playing, visible }: Props) {
  const group = useRef<THREE.Group>(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        BAY_PATH.map(([lat, lng]) => {
          const [x, , z] = geoToWorld(lat, lng);
          return new THREE.Vector3(x, SEA_LEVEL + 0.45, z);
        }),
      ),
    [],
  );
  const progress = useRef(0.15);

  useFrame(({ clock }, delta) => {
    if (!group.current || !visible) return;
    if (playing) progress.current = (progress.current + delta * 0.02) % 1;
    const point = curve.getPoint(progress.current);
    const tangent = curve.getTangent(progress.current);
    const bob = playing ? Math.sin(clock.elapsedTime * 1.4) * 0.08 : 0;
    group.current.position.set(point.x, point.y + bob, point.z);
    group.current.rotation.y = Math.atan2(tangent.x, tangent.z);
  });

  return (
    <group ref={group} visible={visible} scale={LEGACY_MODEL_SCALE}>
      <mesh castShadow>
        <boxGeometry args={[0.7, 0.28, 3.4]} />
        <meshStandardMaterial color="#efe6d4" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh position={[0.85, -0.05, 0]} rotation={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.05, 0.05, 2.8, 6]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
      <mesh position={[-0.85, -0.05, 0]} rotation={[0, 0, -0.2]}>
        <cylinderGeometry args={[0.05, 0.05, 2.8, 6]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.55, -0.2]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#d4452f" roughness={0.5} />
      </mesh>
    </group>
  );
}
