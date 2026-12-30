"use client";

import { useEffect, useMemo, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { BoatModel } from "@/components/journey/BoatModel";
import { JeepneyModel } from "@/components/journey/JeepneyModel";
import { JourneyCamera } from "@/components/journey/JourneyCamera";
import { JourneyEnvironment } from "@/components/journey/JourneyEnvironment";
import {
  JourneyHotspotMarkers,
  JourneyPinProjector,
} from "@/components/journey/JourneyHotspots";
import { JourneyPerfProbe } from "@/components/journey/JourneyPerfProbe";
import { JourneyPostFX } from "@/components/journey/JourneyPostFX";
import {
  createJourneyMaterials,
  disposeJourneyMaterials,
} from "@/components/journey/journeyMaterials";
import {
  cameraForSelection,
  sceneById,
  visibleHotspotsFor,
  type JourneySceneId,
} from "@/data/journey";
import { QUALITY, type JourneyQuality } from "@/data/journeyWorld";
import { CAMERA_CLIP } from "@/data/cameraTargets";

export type JourneyCanvasProps = {
  sceneId: JourneySceneId;
  hotspotId: string | null;
  playing: boolean;
  quality: JourneyQuality;
  reducedMotion: boolean;
  orbit: RefObject<{ x: number; y: number }>;
  scrollOffset: RefObject<number>;
};

export default function JourneyCanvas({
  sceneId,
  hotspotId,
  playing,
  quality,
  reducedMotion,
  orbit,
  scrollOffset,
}: JourneyCanvasProps) {
  const materials = useMemo(() => createJourneyMaterials(), []);
  const scene = sceneById(sceneId);
  const pose = useMemo(
    () => cameraForSelection(sceneId, hotspotId),
    [sceneId, hotspotId],
  );
  const preset = QUALITY[quality];
  const visibleIds = useMemo(
    () => visibleHotspotsFor(sceneId).map((item) => item.id),
    [sceneId],
  );
  const animate = playing && !reducedMotion;

  useEffect(() => {
    return () => disposeJourneyMaterials(materials);
  }, [materials]);

  return (
    <Canvas
      shadows={preset.shadows ? "percentage" : false}
      dpr={preset.dpr}
      performance={{ min: 0.5 }}
      gl={{
        antialias: preset.antialias,
        powerPreference: "high-performance",
        alpha: false,
      }}
      camera={{
        fov: pose.fov,
        near: CAMERA_CLIP.near,
        far: CAMERA_CLIP.far,
        position: pose.position,
      }}
      onCreated={({ gl }) => {
        gl.shadowMap.autoUpdate = true;
      }}
    >
      <JourneyCamera
        pose={pose}
        reducedMotion={reducedMotion}
        orbit={orbit}
        scrollOffset={scrollOffset}
      />
      <JourneyEnvironment
        materials={materials}
        quality={quality}
        highlightId={hotspotId}
        animate={animate}
      />
      <JeepneyModel playing={animate} visible={scene.showJeepney} />
      <BoatModel playing={animate} visible={scene.showBoat} />
      <JourneyHotspotMarkers visibleIds={visibleIds} selectedId={hotspotId} />
      <JourneyPinProjector visibleIds={visibleIds} />
      <JourneyPerfProbe />
      <JourneyPostFX
        enabled={preset.dof && !reducedMotion && Boolean(hotspotId)}
        focus={pose.focus}
      />
    </Canvas>
  );
}
