import { terrainHeight, WORLD, type Vec3 } from "@/data/journeyWorld";

export type CameraTargetId = "overview" | "banahaw" | "poblacion" | "tayabasBay";

export type CameraTarget = {
  label: string;
  /** World-space anchor the shot is framed around. */
  anchor: Vec3;
  /** Camera offset from the anchor, in world units. */
  offset: Vec3;
  /** Look-at offset from the anchor, in world units. */
  lookOffset: Vec3;
  fov: number;
  /** Shifts the framed subject away from the story card on wide screens. */
  wideShift: number;
  /** Camera offset used on portrait screens, where the story card fills the top. */
  portraitOffset?: Vec3;
  portraitLookOffset?: Vec3;
};

const townY = terrainHeight(WORLD.townCenter[0], WORLD.townCenter[2]);
const churchY = terrainHeight(WORLD.church[0], WORLD.church[2]);
const peakY = terrainHeight(WORLD.banahawMass[0], WORLD.banahawMass[2]);

/**
 * Foundation camera targets. Edit `offset`, `lookOffset`, or `fov` to retune a shot.
 */
export const CAMERA_TARGETS: Record<CameraTargetId, CameraTarget> = {
  overview: {
    label: "Town overview",
    anchor: [0, townY, 0],
    offset: [1150, 720, 2450],
    lookOffset: [20, -140, 40],
    fov: 42,
    wideShift: 0.13,
    portraitOffset: [720, 1040, 2860],
    portraitLookOffset: [80, -120, 280],
  },
  banahaw: {
    label: "Banahaw",
    anchor: [WORLD.banahawMass[0], peakY * 0.45, WORLD.banahawMass[2]],
    offset: [430, 88, 1320],
    lookOffset: [-18, 36, -28],
    fov: 36,
    wideShift: 0.12,
    portraitOffset: [280, 96, 1480],
    portraitLookOffset: [-6, 62, -24],
  },
  poblacion: {
    label: "Poblacion",
    anchor: [90, churchY, 80],
    offset: [90, 168, 390],
    lookOffset: [10, -8, -40],
    fov: 42,
    wideShift: 0.12,
    portraitOffset: [70, 210, 460],
    portraitLookOffset: [20, 10, -20],
  },
  tayabasBay: {
    label: "Tayabas Bay",
    anchor: [WORLD.coast[0], 0, WORLD.coast[2]],
    offset: [168, 128, 318],
    lookOffset: [178, 2, -62],
    fov: 42,
    wideShift: 0.07,
    portraitOffset: [78, 198, 448],
    portraitLookOffset: [8, 12, -36],
  },
};

export const CAMERA_CLIP = { near: 2, far: 16000 } as const;

export function resolveCameraTarget(id: CameraTargetId) {
  const t = CAMERA_TARGETS[id];
  const [ax, ay, az] = t.anchor;
  const position: Vec3 = [ax + t.offset[0], ay + t.offset[1], az + t.offset[2]];
  position[1] = Math.max(position[1], terrainHeight(position[0], position[2]) + 20);
  const target: Vec3 = [ax + t.lookOffset[0], ay + t.lookOffset[1], az + t.lookOffset[2]];
  const portrait = t.portraitOffset
    ? {
        position: [ax + t.portraitOffset[0], ay + t.portraitOffset[1], az + t.portraitOffset[2]] as Vec3,
        target: [
          ax + (t.portraitLookOffset ?? t.lookOffset)[0],
          ay + (t.portraitLookOffset ?? t.lookOffset)[1],
          az + (t.portraitLookOffset ?? t.lookOffset)[2],
        ] as Vec3,
      }
    : undefined;
  return { position, target, fov: t.fov, wideShift: t.wideShift, portrait };
}
