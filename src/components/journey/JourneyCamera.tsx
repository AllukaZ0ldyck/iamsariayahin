"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import type { JourneyCameraPose } from "@/data/journey";
import { terrainHeight } from "@/data/journeyWorld";

type Props = {
  pose: JourneyCameraPose;
  reducedMotion: boolean;
  orbit: RefObject<{ x: number; y: number }>;
  scrollOffset: RefObject<number>;
};

/** Reference framing the camera targets were authored against. */
const REFERENCE_ASPECT = 16 / 10;
const MIN_GROUND_CLEARANCE = 8;

/**
 * Widens the vertical field of view on portrait screens so roughly the same
 * horizontal sweep stays in frame, and moves the subject clear of the story card.
 */
function framing(fov: number, aspect: number, wideShift: number) {
  const vertical = THREE.MathUtils.degToRad(fov);
  let next = vertical;
  if (aspect < 1) {
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * REFERENCE_ASPECT * 0.5);
    next = Math.min(THREE.MathUtils.degToRad(72), 2 * Math.atan(Math.tan(horizontal / 2) / aspect));
  } else if (aspect < REFERENCE_ASPECT) {
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * REFERENCE_ASPECT);
    next = Math.max(vertical, 2 * Math.atan(Math.tan(horizontal / 2) / aspect));
  }
  return {
    fov: THREE.MathUtils.radToDeg(next),
    shiftX: aspect >= 1.2 ? -wideShift : 0,
    shiftY: aspect < 1 ? -0.15 : 0,
  };
}

export function JourneyCamera({ pose, reducedMotion, orbit, scrollOffset }: Props) {
  const portrait = useThree((state) => state.size.width < state.size.height);
  const base = useRef(new THREE.Vector3(...pose.position));
  const target = useRef(new THREE.Vector3(...pose.target));
  const lens = useRef({ fov: pose.fov, shift: pose.wideShift ?? 0 });
  const offset = useRef(new THREE.Vector3());
  const shown = useRef<JourneyCameraPose | null>(null);

  useEffect(() => {
    const shot = portrait && pose.portrait ? pose.portrait : pose;
    if (!shown.current || shown.current === pose) {
      shown.current = pose;
      base.current.set(...shot.position);
      target.current.set(...shot.target);
      lens.current.fov = pose.fov;
      lens.current.shift = pose.wideShift ?? 0;
      return;
    }
    shown.current = pose;
    const duration = reducedMotion ? 0 : pose.duration;
    const options = { duration, ease: "power2.inOut", overwrite: true } as const;
    const tweens = [
      gsap.to(base.current, { x: shot.position[0], y: shot.position[1], z: shot.position[2], ...options }),
      gsap.to(target.current, { x: shot.target[0], y: shot.target[1], z: shot.target[2], ...options }),
      gsap.to(lens.current, { fov: pose.fov, shift: pose.wideShift ?? 0, ...options }),
    ];
    return () => tweens.forEach((tween) => tween.kill());
  }, [pose, portrait, reducedMotion]);

  useFrame((state) => {
    const camera = state.camera as THREE.PerspectiveCamera;
    const shot = window.__journeyShotCamera;
    if (shot) {
      camera.fov = shot.fov;
      camera.clearViewOffset();
      camera.position.set(...shot.position);
      camera.lookAt(...shot.target);
      camera.updateProjectionMatrix();
      return;
    }
    const { width, height } = state.size;
    const { fov, shiftX, shiftY } = framing(lens.current.fov, width / height, lens.current.shift);
    camera.fov = fov;
    camera.setViewOffset(width, height, shiftX * width, shiftY * height, width, height);

    // Drag orbits gently around the look-at point, within fixed limits.
    offset.current.subVectors(base.current, target.current);
    const yaw = THREE.MathUtils.clamp(orbit.current.x / 160, -0.45, 0.45);
    const pitch = THREE.MathUtils.clamp(orbit.current.y / 200 - scrollOffset.current * 0.04, -0.12, 0.2);
    const radius = offset.current.length();
    const theta = Math.atan2(offset.current.x, offset.current.z) - yaw;
    const phi = THREE.MathUtils.clamp(Math.asin(offset.current.y / radius) + pitch, 0.02, 1.3);
    camera.position.set(
      target.current.x + radius * Math.cos(phi) * Math.sin(theta),
      target.current.y + radius * Math.sin(phi),
      target.current.z + radius * Math.cos(phi) * Math.cos(theta),
    );
    const floor = terrainHeight(camera.position.x, camera.position.z) + MIN_GROUND_CLEARANCE;
    if (camera.position.y < floor) camera.position.y = floor;
    camera.lookAt(target.current);
  });

  return null;
}
