import type { GalleryPhoto } from "@/types/content";

export type DocumentaryKind =
  | "contemporary-heritage"
  | "contemporary-place"
  | "landscape"
  | "festival"
  | "food"
  | "modern-documentation";

export const documentaryLabels: Record<DocumentaryKind, string> = {
  "contemporary-heritage": "Contemporary photograph of a heritage structure",
  "contemporary-place": "Contemporary place photograph",
  landscape: "Landscape photograph",
  festival: "Festival photograph",
  food: "Food photograph",
  "modern-documentation": "Modern documentation",
};

export function documentaryKind(photo: GalleryPhoto): DocumentaryKind {
  if (photo.category === "heritage") return "contemporary-heritage";
  if (photo.category === "coast") return "landscape";
  if (photo.category === "culture") return "festival";
  if (photo.category === "food") return "food";
  if (photo.category === "barangay") return "contemporary-place";
  return "modern-documentation";
}

export function documentaryLabel(photo: GalleryPhoto) {
  return documentaryLabels[documentaryKind(photo)];
}

export const documentaryHoldings = {
  archivalPhotographs: 0,
  historicalDocuments: 0,
  note: "The licensed gallery on this site is contemporary photography and modern documentation. No archival photograph or historical document scan is currently on file. Credits and licenses stay with each picture.",
};
