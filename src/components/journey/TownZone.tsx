"use client";

import type { ReactNode } from "react";
import { ZONES } from "@/data/journeyWorld";

/** Container for Poblacion roads, buildings, and landmarks on the shared terrain. */
export function TownZone({ children }: { children?: ReactNode }) {
  return (
    <group name="TownZone" userData={{ zone: ZONES.town }}>
      {children}
    </group>
  );
}
