"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  buildEnriquezGeometry,
  disposeEnriquezGeometry,
} from "@/components/journey/enriquez/buildEnriquezGeometry";
import type { JourneyQuality } from "@/data/journeyWorld";

type Props = {
  quality: JourneyQuality;
  shadows: boolean;
};

export function EnriquezHouse({ quality, shadows }: Props) {
  const geometries = useMemo(() => buildEnriquezGeometry(quality), [quality]);
  const materials = useMemo(
    () => ({
      plaster: new THREE.MeshStandardMaterial({
        color: "#e7e1d6",
        roughness: 0.9,
        metalness: 0.02,
      }),
      trim: new THREE.MeshStandardMaterial({
        color: "#d8d0c2",
        roughness: 0.82,
        metalness: 0.03,
      }),
      roof: new THREE.MeshStandardMaterial({
        color: "#9a4e34",
        roughness: 0.74,
        metalness: 0.05,
        side: THREE.DoubleSide,
      }),
      opening: new THREE.MeshStandardMaterial({
        color: "#2a2420",
        roughness: 0.88,
        metalness: 0.04,
      }),
      wood: new THREE.MeshStandardMaterial({
        color: "#8a4030",
        roughness: 0.7,
        metalness: 0.04,
      }),
      plinth: new THREE.MeshStandardMaterial({
        color: "#cfc6b6",
        roughness: 0.92,
        metalness: 0.02,
      }),
    }),
    [],
  );

  useEffect(() => () => disposeEnriquezGeometry(geometries), [geometries]);
  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
    },
    [materials],
  );

  return (
    <group name="EnriquezHouse">
      <mesh geometry={geometries.plinth} material={materials.plinth} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.plaster} material={materials.plaster} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.trim} material={materials.trim} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.roof} material={materials.roof} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.opening} material={materials.opening} receiveShadow />
      <mesh geometry={geometries.wood} material={materials.wood} castShadow={shadows} receiveShadow />
    </group>
  );
}
