"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ENVIRONMENT_PALETTE as P } from "@/components/journey/environmentPalette";
import { terrainHeight, ZONES, type Vec3 } from "@/data/journeyWorld";

type Props = {
  shadows: boolean;
  shadowMapSize: number;
};

export const LIGHTING = {
  /** Direction from the scene toward the sun: southwest, afternoon daylight. */
  sunDirection: [-0.55, 0.6, 0.58] as Vec3,
  sunIntensity: 2.5,
  hemisphereIntensity: 1.12,
  ambientIntensity: 0.1,
  fogNear: 1900,
  fogFar: 8600,
  exposure: 1.0,
  shadowDistance: 1400,
} as const;

function createSkyMaterial() {
  const sun = new THREE.Vector3(...LIGHTING.sunDirection).normalize();
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: {
      uZenith: { value: new THREE.Color(P.skyZenith) },
      uHorizon: { value: new THREE.Color(P.skyHorizon) },
      uSun: { value: sun },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,
    // Written in display space so the horizon matches the fog color exactly.
    toneMapped: false,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSun;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 color = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.45, h), 0.7));
        float glow = max(dot(d, uSun), 0.0);
        color += vec3(0.05, 0.04, 0.02) * pow(glow, 8.0) * smoothstep(0.0, 0.2, h);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

export function EnvironmentLighting({ shadows, shadowMapSize }: Props) {
  const get = useThree((state) => state.get);
  const skyMaterial = useMemo(() => createSkyMaterial(), []);
  useEffect(() => () => skyMaterial.dispose(), [skyMaterial]);
  const sky = useRef<THREE.Mesh>(null);
  useFrame(({ camera }) => {
    sky.current?.position.copy(camera.position);
  });

  useEffect(() => {
    const { gl, scene } = get();
    gl.toneMappingExposure = LIGHTING.exposure;
    // Fog and background only take effect on the root scene.
    const previous = { fog: scene.fog, background: scene.background };
    scene.fog = new THREE.Fog(P.skyHorizon, LIGHTING.fogNear, LIGHTING.fogFar);
    scene.background = new THREE.Color(P.skyHorizon);
    return () => {
      scene.fog = previous.fog;
      scene.background = previous.background;
    };
  }, [get]);

  const { position, target, extent } = useMemo(() => {
    const b = ZONES.town.bounds;
    const cx = (b.minX + b.maxX) / 2;
    const cz = (b.minZ + b.maxZ) / 2;
    const cy = terrainHeight(cx, cz);
    const dir = new THREE.Vector3(...LIGHTING.sunDirection).normalize();
    const targetObject = new THREE.Object3D();
    targetObject.position.set(cx, cy, cz);
    targetObject.updateMatrixWorld();
    return {
      position: [cx + dir.x * LIGHTING.shadowDistance, cy + dir.y * LIGHTING.shadowDistance, cz + dir.z * LIGHTING.shadowDistance] as Vec3,
      target: targetObject,
      extent: Math.max(b.width, b.depth) * 0.6,
    };
  }, []);

  return (
    <group name="EnvironmentLighting">
      <mesh ref={sky} name="Sky" material={skyMaterial} renderOrder={-10} frustumCulled={false}>
        <sphereGeometry args={[6000, 32, 16]} />
      </mesh>

      <hemisphereLight args={[P.skyLight, P.groundLight, LIGHTING.hemisphereIntensity]} />
      <ambientLight intensity={LIGHTING.ambientIntensity} />
      <primitive object={target} />
      <directionalLight
        key={shadowMapSize}
        name="Sun"
        color={P.sun}
        intensity={LIGHTING.sunIntensity}
        position={position}
        target={target}
        castShadow={shadows}
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-left={-extent}
        shadow-camera-right={extent}
        shadow-camera-top={extent}
        shadow-camera-bottom={-extent}
        shadow-camera-near={LIGHTING.shadowDistance - extent * 1.5}
        shadow-camera-far={LIGHTING.shadowDistance + extent * 1.5}
        shadow-bias={-0.0003}
        shadow-normalBias={0.6}
        shadow-radius={2.6}
      />
    </group>
  );
}
