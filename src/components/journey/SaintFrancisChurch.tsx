"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  buildChurchGeometry,
  disposeChurchGeometry,
} from "@/components/journey/church/buildChurchGeometry";
import type { JourneyQuality } from "@/data/journeyWorld";

type Props = {
  quality: JourneyQuality;
  shadows: boolean;
};

export function SaintFrancisChurch({ quality, shadows }: Props) {
  const geometries = useMemo(() => buildChurchGeometry(quality), [quality]);
  const materials = useMemo(
    () => ({
      plaster: new THREE.MeshStandardMaterial({
        color: "#efe8dc",
        roughness: 0.88,
        metalness: 0.02,
      }),
      trim: new THREE.MeshStandardMaterial({
        color: "#cbb89a",
        roughness: 0.78,
        metalness: 0.03,
      }),
      brick: new THREE.MeshStandardMaterial({
        color: "#9a816c",
        roughness: 0.9,
        metalness: 0.02,
      }),
      roof: new THREE.MeshStandardMaterial({
        color: "#8a4034",
        roughness: 0.62,
        metalness: 0.18,
        side: THREE.DoubleSide,
      }),
      towerDome: new THREE.MeshStandardMaterial({
        color: "#d8d2c8",
        roughness: 0.7,
        metalness: 0.06,
      }),
      crossingDome: new THREE.MeshStandardMaterial({
        color: "#8a4034",
        roughness: 0.64,
        metalness: 0.12,
      }),
      opening: new THREE.MeshStandardMaterial({
        color: "#2b2622",
        roughness: 0.86,
        metalness: 0.04,
      }),
      wood: new THREE.MeshStandardMaterial({
        color: "#4a2f22",
        roughness: 0.78,
        metalness: 0.03,
      }),
      plinth: new THREE.MeshStandardMaterial({
        color: "#c3b49f",
        roughness: 0.9,
        metalness: 0.02,
      }),
      convent: new THREE.MeshStandardMaterial({
        color: "#e6dccb",
        roughness: 0.87,
        metalness: 0.02,
      }),
    }),
    [],
  );

  useEffect(() => () => disposeChurchGeometry(geometries), [geometries]);
  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
    },
    [materials],
  );

  return (
    <group name="SaintFrancisChurch">
      <mesh geometry={geometries.plinth} material={materials.plinth} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.brick} material={materials.brick} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.plaster} material={materials.plaster} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.convent} material={materials.convent} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.trim} material={materials.trim} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.roof} material={materials.roof} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.towerDome} material={materials.towerDome} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.crossingDome} material={materials.crossingDome} castShadow={shadows} receiveShadow />
      <mesh geometry={geometries.opening} material={materials.opening} receiveShadow />
      <mesh geometry={geometries.wood} material={materials.wood} castShadow={shadows} receiveShadow />
    </group>
  );
}
