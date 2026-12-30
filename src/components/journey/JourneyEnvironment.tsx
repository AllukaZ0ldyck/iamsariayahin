"use client";

import { CoastalEnvironment } from "@/components/journey/CoastalEnvironment";
import { CoastalZone } from "@/components/journey/CoastalZone";
import { EnvironmentLighting } from "@/components/journey/EnvironmentLighting";
import { HeritageLandmarks } from "@/components/journey/HeritageLandmarks";
import { InstancedVegetation } from "@/components/journey/InstancedVegetation";
import { MountainZone } from "@/components/journey/MountainZone";
import { PoblacionEnvironment } from "@/components/journey/PoblacionEnvironment";
import { Terrain } from "@/components/journey/Terrain";
import { TownZone } from "@/components/journey/TownZone";
import { WaterBase } from "@/components/journey/WaterBase";
import type { JourneyMaterials } from "@/components/journey/journeyMaterials";
import { QUALITY, type JourneyQuality } from "@/data/journeyWorld";

type Props = {
  materials: JourneyMaterials;
  quality: JourneyQuality;
  highlightId: string | null;
  animate: boolean;
};

export function JourneyEnvironment({
  materials,
  quality,
  highlightId,
  animate,
}: Props) {
  const preset = QUALITY[quality];

  return (
    <group name="JourneyEnvironment">
      <EnvironmentLighting shadows={preset.shadows} shadowMapSize={preset.shadowMap} />
      <Terrain segments={preset.terrainSegments} />
      <WaterBase segments={preset.waterDetail} animate={animate} />
      <MountainZone />
      <TownZone>
        <PoblacionEnvironment
          materials={materials}
          quality={quality}
          shadows={preset.shadows}
        />
        <HeritageLandmarks
          materials={materials}
          shadows={preset.shadows}
          highlightId={highlightId}
          quality={quality}
        />
      </TownZone>
      <CoastalZone>
        <CoastalEnvironment
          materials={materials}
          shadows={preset.shadows}
          quality={quality}
        />
      </CoastalZone>
      <InstancedVegetation
        materials={materials}
        coconutCount={preset.coconutCount}
        treeCount={preset.treeCount}
        canopyCount={preset.canopyCount}
        grassCount={preset.grassCount}
      />
    </group>
  );
}
