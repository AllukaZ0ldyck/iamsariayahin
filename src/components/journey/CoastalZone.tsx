"use client";

import type { ReactNode } from "react";
import { SHORELINE, ZONES } from "@/data/journeyWorld";

/** Container for shoreline content along Tayabas Bay on the shared terrain. */
export function CoastalZone({ children }: { children?: ReactNode }) {
  return (
    <group name="CoastalZone" userData={{ zone: ZONES.coastal, shoreline: SHORELINE }}>
      {children}
    </group>
  );
}
