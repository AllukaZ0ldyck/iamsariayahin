"use client";

import { useFrame, useThree } from "@react-three/fiber";

declare global {
  interface Window {
    __journeyPerf?: {
      calls: number;
      triangles: number;
      geometries: number;
      textures: number;
      frame: number;
    };
    __journeyShotCamera?: {
      position: [number, number, number];
      target: [number, number, number];
      fov: number;
    };
  }
}

/** Writes renderer stats for Stage 2 performance measurement. */
export function JourneyPerfProbe() {
  const gl = useThree((state) => state.gl);
  useFrame(() => {
    window.__journeyPerf = {
      calls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
      frame: gl.info.render.frame,
    };
  });
  return null;
}
