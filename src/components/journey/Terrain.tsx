"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { ENVIRONMENT_PALETTE as P } from "@/components/journey/environmentPalette";
import { fbm, LAYOUT, mountainInfluence, sampleTerrainExact, smoothstep, terrainHeight } from "@/data/journeyWorld";

type Props = {
  segments: number;
};

/**
 * Builds one axis of the terrain grid. Most vertices go to the core region
 * between Banahaw and the bay, and the spacing then opens up toward the horizon.
 */
function axis(segments: number, center: number, half: number) {
  const outer = LAYOUT.terrainHalfExtentUnits;
  const innerCount = Math.round(segments * 0.8);
  const sideCount = Math.max(2, Math.floor((segments - innerCount) / 2));
  const step = (half * 2) / innerCount;
  const coords: number[] = [];

  const outerSide = (start: number, end: number) => {
    const span = Math.abs(end - start);
    const dir = Math.sign(end - start);
    // Quadratic-plus-linear spacing that starts at the inner step.
    const result: number[] = [];
    const linear = step * sideCount;
    for (let k = 1; k <= sideCount; k += 1) {
      const t = k / sideCount;
      const offset = linear * t + (span - linear) * t * t * t;
      result.push(start + dir * offset);
    }
    return result;
  };

  coords.push(...outerSide(center - half, -outer).reverse());
  for (let i = 0; i <= innerCount; i += 1) coords.push(center - half + step * i);
  coords.push(...outerSide(center + half, outer));
  return coords;
}

const colors = {
  summit: new THREE.Color(P.mountainSummit),
  forest: new THREE.Color(P.mountainForest),
  forestLight: new THREE.Color(P.mountainForestLight),
  montane: new THREE.Color(P.mountainMontane),
  canopy: new THREE.Color(P.mountainCanopy),
  rock: new THREE.Color(P.mountainRock),
  soil: new THREE.Color(P.mountainSoil),
  ridge: new THREE.Color(P.mountainRidge),
  foothill: new THREE.Color(P.foothill),
  foothillLight: new THREE.Color(P.foothillLight),
  forestFloor: new THREE.Color(P.forestFloor),
  litter: new THREE.Color(P.litter),
  plain: new THREE.Color(P.plain),
  plainLight: new THREE.Color(P.plainLight),
  grove: new THREE.Color(P.grove),
  town: new THREE.Color(P.townGround),
  townDark: new THREE.Color(P.townGroundDark),
  townLawn: new THREE.Color(P.townLawn),
  coastal: new THREE.Color(P.coastalPlain),
  scrub: new THREE.Color(P.coastalScrub),
  sand: new THREE.Color(P.sand),
  wetSand: new THREE.Color(P.wetSand),
  seabed: new THREE.Color(P.seabed),
};

function createTerrainGeometry(segments: number) {
  const half = LAYOUT.detailExtentUnits;
  const xs = axis(segments, 0, half);
  const zs = axis(segments, 0, half);
  const nx = xs.length;
  const nz = zs.length;
  const count = nx * nz;
  const positions = new Float32Array(count * 3);
  const colorArray = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const color = new THREE.Color();
  const layer = new THREE.Color();

  for (let j = 0; j < nz; j += 1) {
    for (let i = 0; i < nx; i += 1) {
      const x = xs[i];
      const z = zs[j];
      const k = j * nx + i;
      const s = sampleTerrainExact(x, z);
      positions[k * 3] = x;
      positions[k * 3 + 1] = s.height;
      positions[k * 3 + 2] = z;
      uvs[k * 2] = x / 200;
      uvs[k * 2 + 1] = z / 200;

      const patch = fbm(x / 380 + 21, z / 380 - 13, 3);
      const fine = fbm(x / 130 - 4, z / 130 + 9, 2);
      const grain = fbm(x / 72 + 8.4, z / 72 - 2.6, 2);
      const e = 14;
      const slope =
        Math.hypot(
          terrainHeight(x + e, z) - terrainHeight(x - e, z),
          terrainHeight(x, z + e) - terrainHeight(x, z - e),
        ) /
        (2 * e);

      // Agricultural plains with darker coconut groves.
      color.copy(colors.plain).lerp(colors.plainLight, smoothstep(0.35, 0.7, patch) * 0.8);
      color.lerp(colors.grove, smoothstep(0.4, 0.65, fine) * 0.45);

      // Coastal plain.
      const coastal = 1 - smoothstep(LAYOUT.coastalZoneDepthM * 0.55, LAYOUT.coastalZoneDepthM, s.shore + (patch - 0.5) * 900);
      layer.copy(colors.coastal).lerp(colors.scrub, smoothstep(0.35, 0.65, fine));
      color.lerp(layer, coastal * 0.8);

      // Foothills, forested slopes, montane cover, exposed soil, and ridge surfaces.
      const mass = mountainInfluence(s.elevation);
      const jitter = (patch - 0.5) * 48 + (grain - 0.5) * 22;
      const elev = s.elevation + jitter;
      const cover = fbm(x / 92 - 2.4, z / 92 + 6.8, 3);
      const drainNoise = fbm(x / 48 + 2.1, z / 104 - 4.2, 3);
      layer.copy(colors.foothill).lerp(colors.foothillLight, smoothstep(0.32, 0.7, patch) * 0.7);
      layer.lerp(colors.soil, smoothstep(0.38, 0.74, slope) * 0.22 + smoothstep(0.58, 0.84, 1 - grain) * 0.08);
      color.lerp(layer, smoothstep(175, 390, elev) * 0.96);
      color.lerp(colors.foothillLight, smoothstep(190, 360, elev) * (1 - mass) * smoothstep(0.48, 0.76, grain) * 0.16);

      layer.copy(colors.forestFloor).lerp(colors.forest, smoothstep(0.28, 0.7, cover));
      layer.lerp(colors.canopy, smoothstep(0.34, 0.76, fine) * 0.42);
      layer.lerp(colors.litter, smoothstep(0.55, 0.82, 1 - cover) * 0.28);
      color.lerp(layer, smoothstep(320, 640, elev) * 0.97);

      layer.copy(colors.montane).lerp(colors.forestLight, smoothstep(0.36, 0.74, patch) * 0.4);
      color.lerp(layer, smoothstep(980, 1400, elev) * 0.84);
      color.lerp(colors.ridge, smoothstep(1500, 1920, elev) * (0.26 + slope * 0.18));
      color.lerp(colors.summit, smoothstep(1820, 2140, elev) * 0.34);

      const steep = smoothstep(0.34, 0.88, slope);
      const exposed = smoothstep(0.58, 1.12, slope);
      const drainage = smoothstep(0.42, 0.74, 1 - drainNoise) * mass * smoothstep(0.16, 0.42, slope);
      const clearing = smoothstep(0.6, 0.84, 1 - patch) * mass * (1 - steep);
      const soilPatch = fbm(x / 68 + 11.4, z / 68 - 7.2, 2);
      const rockPatch = fbm(x / 54 - 5.6, z / 54 + 3.8, 2);
      color.lerp(colors.soil, steep * mass * (0.28 + soilPatch * 0.12 + smoothstep(680, 1500, elev) * 0.12));
      color.lerp(colors.litter, clearing * 0.16);
      color.lerp(colors.foothillLight, clearing * (1 - mass) * 0.14);
      color.lerp(colors.rock, exposed * mass * (0.3 + rockPatch * 0.12 + smoothstep(1180, 1880, elev) * 0.16));
      color.lerp(colors.ridge, exposed * smoothstep(1480, 2000, elev) * 0.24);
      color.lerp(colors.forestFloor, (1 - steep) * mass * smoothstep(0.3, 0.7, cover) * 0.4);
      color.lerp(colors.litter, (1 - steep) * mass * smoothstep(0.48, 0.78, 1 - cover) * 0.12);
      color.lerp(colors.foothillLight, (1 - steep) * mass * smoothstep(0.62, 0.86, 1 - cover) * 0.12);
      color.lerp(colors.soil, steep * (1 - exposed) * mass * smoothstep(0.42, 0.7, 1 - cover) * 0.14);
      color.multiplyScalar(1 - drainage * 0.12);

      // Town ground.
      if (s.town > 0) {
        layer.copy(colors.town).lerp(colors.townDark, smoothstep(0.35, 0.65, fine) * 0.5);
        layer.lerp(colors.townLawn, (1 - s.town) * 0.8);
        color.lerp(layer, smoothstep(0.1, 1, s.town) * 0.62);
      }

      // Black volcanic sand and seabed.
      const shore = s.shore + (patch - 0.5) * 140;
      color.lerp(colors.sand, 1 - smoothstep(LAYOUT.beachWidthM * 0.6, LAYOUT.beachWidthM * 1.6, shore));
      color.lerp(colors.wetSand, 1 - smoothstep(10, 90, shore));
      if (s.shore < 0) color.lerp(colors.seabed, smoothstep(0, 500, -s.shore));

      color.multiplyScalar(0.96 + fine * 0.07);
      colorArray[k * 3] = color.r;
      colorArray[k * 3 + 1] = color.g;
      colorArray[k * 3 + 2] = color.b;
    }
  }

  const indices = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let n = 0;
  for (let j = 0; j < nz - 1; j += 1) {
    for (let i = 0; i < nx - 1; i += 1) {
      const a = j * nx + i;
      const b = a + 1;
      const c = a + nx;
      const d = c + 1;
      indices[n++] = a;
      indices[n++] = c;
      indices[n++] = b;
      indices[n++] = b;
      indices[n++] = c;
      indices[n++] = d;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  geometry.computeBoundingBox();
  return geometry;
}

function createTerrainMaterial() {
  const material = new THREE.MeshLambertMaterial({ vertexColors: true });
  // Light per-pixel mottling keeps the ground from reading as interpolated vertices.
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vTerrainPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTerrainPos = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vTerrainPos;
float tHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float tNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x), mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
vec2 tp = vTerrainPos.xz;
float dist = distance(cameraPosition, vTerrainPos);
float mottle = tNoise(tp / 42.0) * 0.52 + tNoise(tp / 18.0) * 0.3 + tNoise(tp / 7.2) * 0.18;
float fade = 1.0 - smoothstep(1400.0, 3600.0, dist);
diffuseColor.rgb *= mix(1.0, 0.94 + mottle * 0.12, fade);
vec3 tdx = dFdx(vTerrainPos);
vec3 tdy = dFdy(vTerrainPos);
vec3 tn = normalize(cross(tdx, tdy));
if (tn.y < 0.0) tn = -tn;
float slope = 1.0 - clamp(tn.y, 0.0, 1.0);
float mountain = smoothstep(46.0, 110.0, vTerrainPos.y);
diffuseColor.rgb *= 1.0 - slope * mountain * 0.28;
float soilAmt = smoothstep(0.16, 0.46, slope) * mountain * (1.0 - smoothstep(0.52, 0.82, slope));
float soilVar = tNoise(tp / 56.0);
vec3 soilTint = mix(diffuseColor.rgb, vec3(0.41, 0.34, 0.25), 0.16 + soilVar * 0.08);
diffuseColor.rgb = mix(diffuseColor.rgb, soilTint, soilAmt * 0.22);
float rockAmt = smoothstep(0.28, 0.66, slope) * mountain;
float rockVar = tNoise(tp / 24.0) * 0.55 + tNoise(tp / 8.4) * 0.45;
vec3 rockTint = mix(diffuseColor.rgb, vec3(0.44, 0.42, 0.37), 0.34 + rockVar * 0.1);
diffuseColor.rgb = mix(diffuseColor.rgb, rockTint, rockAmt * 0.32);
float grain = tNoise(tp / 11.0) * 0.58 + tNoise(tp / 4.2) * 0.42;
diffuseColor.rgb *= mix(1.0, 0.965 + grain * 0.07, mountain * fade);
float elevH = smoothstep(48.0, 260.0, vTerrainPos.y);
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.93, 0.97, 1.03), elevH * 0.16);
float haze = smoothstep(2800.0, 7200.0, dist);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.792, 0.855, 0.908), haze * 0.28);`,
      );
  };
  material.customProgramCacheKey = () => "sariaya-terrain-221";
  return material;
}

/** Single continuous surface shared by the mountain, town, and coastal zones. */
export function Terrain({ segments }: Props) {
  const geometry = useMemo(() => createTerrainGeometry(segments), [segments]);
  const material = useMemo(() => createTerrainMaterial(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  return <mesh name="Terrain" geometry={geometry} material={material} receiveShadow />;
}
