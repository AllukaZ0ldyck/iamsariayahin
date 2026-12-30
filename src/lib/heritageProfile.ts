import { galleryPhoto } from "@/data/gallery";
import { heritageStops } from "@/data/heritage";
import {
  catalogKindLabels,
  catalogSource,
  heritageCatalog,
} from "@/data/heritageCatalog";
import { barangays } from "@/data/barangays";
import { haversineKm, formatKm } from "@/lib/geo";
import type {
  Barangay,
  GalleryPhoto,
  HeritageCatalogItem,
  HeritageStop,
} from "@/types/content";
import {
  catalogHref,
  catalogIdByStopId,
  catalogIdForStop,
} from "@/lib/heritageLinks";

export { catalogHref, catalogIdForStop };

const photoIdsByCatalogId: Record<string, string[]> = {
  "saint-francis-of-assisi-parish-church": [
    "church",
    "church-front",
    "church-2024-2",
    "church-door",
  ],
  "sariaya-glorietta": ["glorietta"],
  "dr-jose-rizal-monument": ["rizal"],
  "gov-natalio-enriquez-house": ["enriquez"],
  "gala-rodriguez-nhi-heritage-house": ["gala-rodriguez", "gala-rodriguez-nhi"],
  "don-catalino-rodriguez-house": ["villa-sariaya"],
  "municipio-de-sariaya": ["municipal-hall", "plaza-hall"],
  "emralino-rodriguez-ancestral-house": ["emralino"],
  "don-lucio-rodriguez-house": ["lucio-rodriguez"],
  "do-a-margarita-rodriguez-house": ["margarita-house"],
  "our-lady-of-mount-carmel-seminary": ["carmel"],
  "tumbaga-ruins": ["tumbaga", "ruins"],
  "colegio-de-santo-cristo-de-burgos": ["colegio"],
  "alcala-ancestral-house": ["alcala-pantoc"],
  "de-luna-house": ["ramon-de-luna"],
  "parish-of-saint-joseph": ["aglipayan"],
  "mamala-i-elementary-school": ["mamala"],
  "morong-elementary-school": ["morong"],
};

const townCoreStreets = [
  "general luna",
  "rizal",
  "quezon",
  "magdami",
  "argente",
  "daliz",
  "bonifacio",
  "mabini",
  "rodriguez",
  "valderas",
  "velderas",
  "p. gomez",
  "del pilar",
  "dela cruz",
  "de la cruz",
  "maharlika",
  "sariaya park",
  "pablo street",
  "arellano",
];

export type HeritageBarangayLink = {
  barangay: Barangay;
  reason: string;
};

export type HeritageProfile = {
  item: HeritageCatalogItem;
  displayName: string;
  kindLabel: string;
  plainDescription: string;
  photos: GalleryPhoto[];
  walkStop: HeritageStop | null;
  barangay: HeritageBarangayLink | null;
  nearby: Array<HeritageCatalogItem & { distanceLabel: string }>;
  related: HeritageCatalogItem[];
  gaps: string[];
  source: typeof catalogSource;
};

export function stripCatalogHtml(value: string) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s*\[\d+\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function catalogDisplayName(name: string) {
  return name.replace(/\.(jpe?g|png|gif|webp)$/i, "").trim();
}

export function withIndefiniteArticle(label: string) {
  const lower = label.toLowerCase();
  return `${/^[aeiou]/.test(lower) ? "an" : "a"} ${lower}`;
}

export function getCatalogItem(id: string) {
  return heritageCatalog.find((item) => item.id === id);
}

export function allCatalogIds() {
  return heritageCatalog.map((item) => item.id);
}

function photosFor(item: HeritageCatalogItem): GalleryPhoto[] {
  const ids = photoIdsByCatalogId[item.id] ?? [];
  return ids
    .map((id) => galleryPhoto(id))
    .filter((photo): photo is GalleryPhoto => Boolean(photo));
}

function walkStopFor(item: HeritageCatalogItem): HeritageStop | null {
  const stopId = Object.entries(catalogIdByStopId).find(
    ([, catalogId]) => catalogId === item.id,
  )?.[0];
  if (!stopId) return null;
  return heritageStops.find((stop) => stop.id === stopId) ?? null;
}

function photoBarangay(photos: GalleryPhoto[]): HeritageBarangayLink | null {
  const blob = photos
    .map((photo) => `${photo.caption} ${photo.alt} ${photo.sourceUrl}`)
    .join(" ")
    .toLowerCase();
  if (/\bpantoc\b/.test(blob)) {
    const barangay = barangays.find((entry) => entry.slug === "talaan-pantoc");
    return barangay
      ? {
          barangay,
          reason:
            "The Commons photograph used here is titled for Barangay Pantoc. The cultural-property list does not name a barangay.",
        }
      : null;
  }
  return null;
}

function namedBarangay(item: HeritageCatalogItem): HeritageBarangayLink | null {
  const blob = `${item.name} ${item.address} ${item.description}`.toLowerCase();
  if (item.id === "tumbaga-ruins") {
    const barangay = barangays.find((entry) => entry.slug === "tumbaga-1");
    return barangay
      ? {
          barangay,
          reason:
            "Barangay notes on this site associate the Lumangbayan / Tumbaga town site with Tumbaga 1. The cultural-property list itself prints a Mabini Street address.",
        }
      : null;
  }
  if (/\bmamala\s*(i|1)\b/.test(blob)) {
    const barangay = barangays.find((entry) => entry.slug === "mamala-1");
    return barangay
      ? { barangay, reason: "The source list names Barangay Mamala I." }
      : null;
  }
  if (/\bmamala\s*(ii|2)\b/.test(blob)) {
    const barangay = barangays.find((entry) => entry.slug === "mamala-2");
    return barangay
      ? { barangay, reason: "The source list names Barangay Mamala II." }
      : null;
  }

  const ranked = [...barangays].sort((a, b) => b.name.length - a.name.length);
  for (const barangay of ranked) {
    const name = barangay.name.toLowerCase();
    if (blob.includes(name) || blob.includes(`brgy. ${name}`) || blob.includes(`barangay ${name}`)) {
      return {
        barangay,
        reason: `The source list names ${barangay.name}.`,
      };
    }
  }
  return null;
}

function nearestBarangay(item: HeritageCatalogItem): HeritageBarangayLink | null {
  if (item.lat == null || item.lng == null) return null;
  let best: { barangay: Barangay; km: number } | null = null;
  for (const barangay of barangays) {
    const km = haversineKm(
      { lat: item.lat, lng: item.lng },
      barangay.coordinates,
    );
    if (!best || km < best.km) best = { barangay, km };
  }
  if (!best || best.km > 2.4) return null;
  return {
    barangay: best.barangay,
    reason: `Nearest PhilAtlas barangay reference point is ${best.barangay.name}, about ${formatKm(best.km)} away. This is a proximity hint, not a legal boundary assignment.`,
  };
}

function townCoreHint(item: HeritageCatalogItem) {
  const address = item.address.toLowerCase();
  return townCoreStreets.some((street) => address.includes(street));
}

function nearbyItems(item: HeritageCatalogItem) {
  if (item.lat == null || item.lng == null) return [];
  return heritageCatalog
    .filter(
      (other) =>
        other.id !== item.id && other.lat != null && other.lng != null,
    )
    .map((other) => {
      const km = haversineKm(
        { lat: item.lat!, lng: item.lng! },
        { lat: other.lat!, lng: other.lng! },
      );
      return { ...other, km };
    })
    .filter((other) => other.km <= 0.45)
    .sort((a, b) => a.km - b.km)
    .slice(0, 6)
    .map(({ km, ...other }) => ({ ...other, distanceLabel: formatKm(km) }));
}

function relatedItems(item: HeritageCatalogItem) {
  return nearbyItems(item)
    .filter((other) => other.kind === item.kind)
    .slice(0, 6);
}

export function getHeritageProfile(id: string): HeritageProfile | null {
  const item = getCatalogItem(id);
  if (!item) return null;

  const photos = photosFor(item);
  const walkStop = walkStopFor(item);
  const named = namedBarangay(item);
  const fromPhoto = named ? null : photoBarangay(photos);
  const nearest = named || fromPhoto ? null : nearestBarangay(item);
  const barangay = named ?? fromPhoto ?? nearest;
  const plainDescription = stripCatalogHtml(item.description);
  const gaps: string[] = [];

  if (!plainDescription) {
    gaps.push(
      "The Wikipedia cultural-property list records this name and address without a historical note.",
    );
  }
  if (photos.length === 0) {
    gaps.push(
      "No freely licensed photograph of this property is on the site yet.",
    );
  }
  if (item.lat == null || item.lng == null) {
    gaps.push("The source list does not publish a reliable map point.");
  }
  if (!barangay && townCoreHint(item)) {
    gaps.push(
      "The address sits on a town-core street. The source list does not name Poblacion 1–6.",
    );
  } else if (!barangay) {
    gaps.push("The source list does not name a barangay for this property.");
  }
  if (!walkStop) {
    gaps.push(
      "This record is not one of the six walking-tour stops, so architect, visit notes, and interior details are not expanded here.",
    );
  }

  return {
    item,
    displayName: catalogDisplayName(item.name),
    kindLabel: catalogKindLabels[item.kind],
    plainDescription,
    photos,
    walkStop,
    barangay,
    nearby: nearbyItems(item),
    related: relatedItems(item),
    gaps,
    source: catalogSource,
  };
}

export function catalogItemsForBarangay(slug: string) {
  return heritageCatalog.filter((item) => {
    const profile = getHeritageProfile(item.id);
    return profile?.barangay?.barangay.slug === slug;
  });
}
