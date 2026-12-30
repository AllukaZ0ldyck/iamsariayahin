import { terrainHeight, WORLD, type Vec3 } from "@/data/journeyWorld";
import { resolveCameraTarget, type CameraTargetId } from "@/data/cameraTargets";
import { LEGACY_MODEL_SCALE } from "@/data/worldScale";

export type JourneySceneId =
  | "overview"
  | "heritage"
  | "agawan"
  | "banahaw"
  | "coast"
  | "community";

export type JourneyCameraPose = {
  position: Vec3;
  target: Vec3;
  fov: number;
  duration: number;
  focus: number;
  /** Fraction of the viewport the subject is shifted on wide screens. */
  wideShift?: number;
  portrait?: { position: Vec3; target: Vec3 };
};

export type JourneyHotspot = {
  id: string;
  scene: JourneySceneId;
  n: number;
  x: number;
  y: number;
  title: string;
  body: string;
  href: string;
  position: Vec3;
  photoId?: string;
};

export type JourneyScene = {
  id: JourneySceneId;
  label: string;
  kicker: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  camera: { x: number; y: number; scale: number };
  camera3d: JourneyCameraPose;
  photoId?: string;
  showJeepney: boolean;
  showBoat: boolean;
};

function grounded(x: number, z: number, lift: number): Vec3 {
  return [x, terrainHeight(x, z) + lift, z];
}

function pin(at: Vec3, lift: number, dz = 0): Vec3 {
  return grounded(at[0], at[2] + dz * LEGACY_MODEL_SCALE, lift * LEGACY_MODEL_SCALE);
}

function targetPose(id: CameraTargetId, duration: number, focus: number): JourneyCameraPose {
  return { ...resolveCameraTarget(id), duration, focus };
}

function orbitPose(at: Vec3, offset: Vec3, fov: number, duration: number, focus: number): JourneyCameraPose {
  const y = terrainHeight(at[0], at[2]);
  const px = at[0] + offset[0];
  const pz = at[2] + offset[2];
  return {
    position: [px, Math.max(y + offset[1], terrainHeight(px, pz) + 10), pz],
    target: [at[0], y + 6, at[2]],
    fov,
    duration,
    focus,
    wideShift: 0.12,
  };
}

export const journeyScenes: JourneyScene[] = [
  {
    id: "overview",
    label: "Town",
    kicker: "13.97°N, 121.53°E · ZIP 4322",
    title: "Sariaya, from Banahaw to Tayabas Bay",
    body: "The only Mount Banahaw town in Quezon and Laguna with a sea coast. Art Deco mansions, harvest festivals, black volcanic sand, and 43 barangays—built for visitors and Taga-Sariaya alike.",
    href: "/discover",
    cta: "Look closer",
    camera: { x: 0, y: 0, scale: 1 },
    camera3d: targetPose("overview", 1.35, 0.012),
    photoId: "church-front",
    showJeepney: true,
    showBoat: true,
  },
  {
    id: "heritage",
    label: "Heritage",
    kicker: "Poblacion Heritage Zone",
    title: "Art Deco capital of Southern Luzon",
    body: "Church fabric from 1748, Juan Arellano’s 1931 municipio, and Heritage Houses declared in 2008. UP AIT is helping mark seven Rizal Street houses with QR walking-tour codes.",
    href: "/heritage",
    cta: "Open the walking map",
    camera: { x: -40, y: -20, scale: 1.28 },
    camera3d: targetPose("poblacion", 1.25, 0.022),
    photoId: "church",
    showJeepney: true,
    showBoat: false,
  },
  {
    id: "agawan",
    label: "Agawan",
    kicker: "Every 15 May",
    title: "Happy Pandemonium on the plaza",
    body: "Bagakay, kiping, and the scramble for San Isidro Labrador. In 2026 the festival still ran, while the house-decoration contest was cancelled during the energy emergency.",
    href: "/culture",
    cta: "Walk the festival",
    camera: { x: -20, y: -10, scale: 1.32 },
    camera3d: orbitPose(WORLD.plaza, [50, 70, 130], 40, 1.2, 0.024),
    photoId: "bagakay",
    showJeepney: false,
    showBoat: false,
  },
  {
    id: "banahaw",
    label: "Banahaw",
    kicker: "Kabundukan · 2,167 m",
    title: "Sacred mountain, living watershed",
    body: "Sariaya’s high point is Mount Banahaw. The 1734 crater-lake breach is tied to the town’s move inland. Follow protected-area rules before any trek.",
    href: "/explore",
    cta: "Read eco guidelines",
    camera: { x: 20, y: 90, scale: 1.22 },
    camera3d: targetPose("banahaw", 1.45, 0.01),
    showJeepney: false,
    showBoat: false,
  },
  {
    id: "coast",
    label: "Coast",
    kicker: "Karagatan · Castañas",
    title: "Where the town began, on black sand",
    body: "Franciscans arrived at Castañas in 1599. Today the Eco-Tourism Road links Guisguis and Bignay resorts. The sand is volcanic black—resort photos sometimes hide that.",
    href: "/explore",
    cta: "Browse resorts",
    camera: { x: 10, y: -110, scale: 1.25 },
    camera3d: targetPose("tayabasBay", 1.4, 0.014),
    photoId: "beach",
    showJeepney: false,
    showBoat: true,
  },
  {
    id: "community",
    label: "Community",
    kicker: "Taga-Sariaya hub",
    title: "Market, tiangge, and town services",
    body: "Public market on Maharlika, Friday–Sunday agri tiangge in Sampaloc 2, and a new municipal hall opened in November 2025. Hotlines and fares stay labeled when sources vary.",
    href: "/community",
    cta: "Open community hub",
    camera: { x: -70, y: -8, scale: 1.26 },
    camera3d: orbitPose(WORLD.market, [-120, 110, 220], 40, 1.2, 0.02),
    photoId: "town-road",
    showJeepney: true,
    showBoat: false,
  },
];

export const journeyHotspots: JourneyHotspot[] = [
  {
    id: "church",
    scene: "heritage",
    n: 1,
    x: 790,
    y: 455,
    title: "Saint Francis of Assisi Parish",
    body: "Diocesan Shrine of Santo Cristo de Burgos. Barn-style Baroque church completed in 1748; feast on 14 September.",
    href: "/heritage",
    position: pin(WORLD.church, 12, 4.5),
    photoId: "church",
  },
  {
    id: "plaza",
    scene: "agawan",
    n: 2,
    x: 860,
    y: 500,
    title: "Town plaza & Glorietta",
    body: "Rizal monument and Glorietta inaugurated on 30 December 1924. Agawan processions and December Belenismo gather here.",
    href: "/culture",
    position: pin(WORLD.plaza, 7.2),
    photoId: "glorietta",
  },
  {
    id: "enriquez",
    scene: "heritage",
    n: 3,
    x: 900,
    y: 430,
    title: "Enriquez House",
    body: "Twin-turret Beaux-Arts mansion for Governor Natalio Enriquez, designed by Andres Luna de San Pedro. Heritage House, 2008.",
    href: "/heritage",
    position: pin(WORLD.enriquez, 9.4),
    photoId: "enriquez",
  },
  {
    id: "municipio",
    scene: "heritage",
    n: 4,
    x: 740,
    y: 510,
    title: "Old municipal hall",
    body: "Juan Arellano Art Deco municipio completed 3 July 1931. A 2026 petition seeks National Cultural Treasure status; the result is not confirmed on this site.",
    href: "/heritage",
    position: pin(WORLD.municipio, 8.6),
    photoId: "municipal-hall",
  },
  {
    id: "gala",
    scene: "heritage",
    n: 5,
    x: 930,
    y: 545,
    title: "Gala-Rodriguez House",
    body: "Juan Nakpil Art Deco mansion. Prearranged tours; Wikivoyage lists Plaza de Shalom contacts—confirm before visiting.",
    href: "/heritage",
    position: pin(WORLD.gala, 9.2),
    photoId: "gala-rodriguez",
  },
  {
    id: "banahaw",
    scene: "banahaw",
    n: 6,
    x: 820,
    y: 145,
    title: "Mount Banahaw",
    body: "Highest peak in CALABARZON and a sacred Tagalog landscape. Sariaya covers the breached crater wall tied to the 1734 flood.",
    href: "/explore",
    position: grounded(WORLD.banahawMass[0], WORLD.banahawMass[2], 30),
  },
  {
    id: "castanas",
    scene: "coast",
    n: 7,
    x: 780,
    y: 860,
    title: "Castañas & Tayabas Bay",
    body: "First documented mission site, 1599. Coastal barangays now hold black-sand resorts along the Quezon Eco-Tourism Road.",
    href: "/barangays/castanas",
    position: pin(WORLD.castanas, 5.5),
    photoId: "beach",
  },
  {
    id: "market",
    scene: "community",
    n: 8,
    x: 980,
    y: 470,
    title: "Public market & Maharlika",
    body: "Buses and jeepneys stop near the market on General Luna. Tricycle terminals sit by the market and at Quezon Avenue / Magdami.",
    href: "/community",
    position: pin(WORLD.market, 6.4),
    photoId: "town-road",
  },
];

export const SCENE_HOTSPOTS: Record<JourneySceneId, string[] | "all"> = {
  overview: "all",
  heritage: ["church", "enriquez", "municipio", "gala", "plaza"],
  agawan: ["plaza", "church"],
  banahaw: ["banahaw"],
  coast: ["castanas"],
  community: ["market", "plaza", "municipio"],
};

export function sceneById(id: JourneySceneId) {
  return journeyScenes.find((scene) => scene.id === id) ?? journeyScenes[0];
}

export function hotspotById(id: string | null) {
  if (!id) return null;
  return journeyHotspots.find((item) => item.id === id) ?? null;
}

export function visibleHotspotsFor(sceneId: JourneySceneId) {
  const visible = SCENE_HOTSPOTS[sceneId];
  if (visible === "all") return journeyHotspots;
  return journeyHotspots.filter((item) => visible.includes(item.id));
}

export function cameraForSelection(
  sceneId: JourneySceneId,
  hotspotId: string | null,
): JourneyCameraPose {
  const scene = sceneById(sceneId);
  const hotspot = hotspotById(hotspotId);
  if (!hotspot) return scene.camera3d;

  if (hotspot.id === "banahaw" || hotspot.id === "castanas") return scene.camera3d;

  const [x, y, z] = hotspot.position;
  const px = x + 40;
  const pz = z + 70;
  return {
    position: [px, Math.max(y + 30, terrainHeight(px, pz) + 10), pz],
    target: [x, y - 6, z],
    fov: 36,
    duration: 1.15,
    focus: 0.034,
    wideShift: 0.12,
  };
}
