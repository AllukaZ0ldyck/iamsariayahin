import type { Barangay, BarangayPhoto } from "@/types/content";

export function barangayPortrait(barangay: Barangay): BarangayPhoto | null {
  if (barangay.image?.scope === "place") return barangay.image;
  return (
    barangay.gallery.find((photo) => photo.scope === "place") ?? null
  );
}

export function barangayLandscape(barangay: Barangay): BarangayPhoto | null {
  if (barangay.image && barangay.image.scope !== "place") {
    return barangay.image;
  }
  return barangay.gallery.find((photo) => photo.scope !== "place") ?? null;
}

export function zoneAtlasLabel(zone: Barangay["zone"]) {
  if (zone === "coastal") return "Tayabas Bay coastal atlas";
  if (zone === "upland") return "Banahaw foothill atlas";
  if (zone === "poblacion") return "Poblacion town atlas";
  return "Agricultural plains atlas";
}
