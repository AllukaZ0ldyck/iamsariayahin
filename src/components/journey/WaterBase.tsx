"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ENVIRONMENT_PALETTE as P } from "@/components/journey/environmentPalette";
import { LIGHTING } from "@/components/journey/EnvironmentLighting";
import { LAYOUT, SEA_LEVEL, TERRAIN_FIELD, terrainFieldData } from "@/data/journeyWorld";

type Props = {
  segments: number;
  animate: boolean;
};

function shoreTexture() {
  const { resolution } = TERRAIN_FIELD;
  const shore = terrainFieldData().shore;
  const data = new Uint8Array(resolution * resolution);
  for (let i = 0; i < data.length; i += 1) {
    // 0 at the shoreline, 255 at 4 km offshore.
    data[i] = Math.round(Math.min(1, Math.max(0, -shore[i] / 4000)) * 255);
  }
  const texture = new THREE.DataTexture(data, resolution, resolution, THREE.RedFormat, THREE.UnsignedByteType);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

const vertexShader = /* glsl */ `
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uShore;
  uniform vec2 uField;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uFoam;
  uniform vec3 uSun;
  uniform float uTime;
  varying vec3 vWorld;
  #include <fog_pars_fragment>
  float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float ripple(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 uv = (vWorld.xz - uField.x) / uField.y;
    float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    float depth = mix(1.0, texture2D(uShore, uv).r, inside);
    float meters = depth * 4000.0;

    vec2 p = vWorld.xz;
    float r1 = ripple(p / 38.0 + vec2(uTime * 0.04, uTime * 0.02));
    float r2 = ripple(p / 15.0 - vec2(uTime * 0.05, -uTime * 0.03));
    float r3 = ripple(p / 160.0 + vec2(3.0, 7.0));
    vec3 n = normalize(vec3((r1 - 0.5) * 0.06, 1.0, (r2 - 0.5) * 0.06));
    vec3 v = normalize(cameraPosition - vWorld);

    vec3 color = mix(uShallow, uDeep, smoothstep(100.0, 3200.0, meters + (r3 - 0.5) * 600.0));
    color *= 0.97 + r1 * 0.06;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 5.0);
    color = mix(color, uSky, 0.06 + fresnel * 0.4);
    vec3 h = normalize(uSun + v);
    color += vec3(1.0, 0.95, 0.85) * pow(max(dot(n, h), 0.0), 240.0) * 0.12;
    float surf = meters + (r1 - 0.5) * 80.0 + sin(uTime * 0.8) * 10.0;
    float foam = (1.0 - smoothstep(20.0, 110.0, surf)) * inside;
    color = mix(color, uFoam, foam * (0.35 + r2 * 0.3));
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

/** Sea-level water plane for Tayabas Bay, tinted by distance from the shoreline. */
export function WaterBase({ segments, animate }: Props) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const material = useMemo(() => {
    const texture = shoreTexture();
    return new THREE.ShaderMaterial({
      fog: true,
      uniforms: {
        ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
        uShore: { value: texture },
        uField: { value: new THREE.Vector2(TERRAIN_FIELD.min, TERRAIN_FIELD.size) },
        uDeep: { value: new THREE.Color(P.waterDeep) },
        uShallow: { value: new THREE.Color(P.waterShallow) },
        uSky: { value: new THREE.Color(P.skyHorizon) },
        uFoam: { value: new THREE.Color(P.foam) },
        uSun: { value: new THREE.Vector3(...LIGHTING.sunDirection).normalize() },
        uTime: { value: 0 },
      },
      vertexShader,
      fragmentShader,
    });
  }, []);

  useEffect(() => {
    materialRef.current = material;
    return () => {
      (material.uniforms.uShore.value as THREE.Texture).dispose();
      material.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    if (!animate || !materialRef.current) return;
    materialRef.current.uniforms.uTime.value += delta;
  });

  // The plane runs under the land so the terrain itself draws the shoreline.
  const size = LAYOUT.terrainHalfExtentUnits * 2;

  return (
    <mesh name="WaterBase" rotation={[-Math.PI / 2, 0, 0]} position={[0, SEA_LEVEL, 0]} material={material}>
      <planeGeometry args={[size, size, segments, segments]} />
    </mesh>
  );
}
