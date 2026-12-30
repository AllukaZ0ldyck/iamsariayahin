"use client";

import { useMemo, type ReactNode } from "react";
import { GEO_REFERENCES, geoToWorld, terrainHeight, WORLD, ZONES } from "@/data/journeyWorld";

/** World-space anchors for content added to the mountain zone in later stages. */
export function mountainAnchors() {
  const at = (x: number, z: number) => [x, terrainHeight(x, z), z] as [number, number, number];
  const sanCristobal = geoToWorld(GEO_REFERENCES.sanCristobal.lat, GEO_REFERENCES.sanCristobal.lng);
  const lucban = geoToWorld(GEO_REFERENCES.banahawDeLucban.lat, GEO_REFERENCES.banahawDeLucban.lng);
  return {
    banahawSummit: at(WORLD.banahawMass[0], WORLD.banahawMass[2]),
    sanCristobal: at(sanCristobal[0], sanCristobal[2]),
    banahawDeLucban: at(lucban[0], lucban[2]),
    sampalocBogon: at(WORLD.upland[0], WORLD.upland[2]),
    concepcionBanahaw: at(WORLD.banahawFoothills[0], WORLD.banahawFoothills[2]),
  };
}

/**
 * Reserved slots for later mountain storytelling. Stage 2 only records the
 * geographic anchors. It does not add trails, boundaries, or visitor facilities.
 */
export const MOUNTAIN_STORY_SLOTS = {
  profile: "banahawSummit",
  watershed: "banahawMassif",
  landscape: "sariayaSouthSlopes",
  landmarks: ["banahawSummit", "sanCristobal", "banahawDeLucban", "concepcionBanahaw", "sampalocBogon"],
  environment: "verifiedReferencesOnly",
  safety: "protectedAreaGuidance",
  protectedArea: "mountsBanahawSanCristobal",
} as const;

/**
 * Container for mountain-zone content. The mountain surface itself belongs
 * to the shared `Terrain` mesh.
 */
export function MountainZone({ children }: { children?: ReactNode }) {
  const anchors = useMemo(() => mountainAnchors(), []);
  return (
    <group name="MountainZone" userData={{ zone: ZONES.mountain, anchors, storySlots: MOUNTAIN_STORY_SLOTS }}>
      {children}
    </group>
  );
}
