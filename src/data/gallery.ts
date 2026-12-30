import type { GalleryCategory, GalleryPhoto } from "@/types/content";
import meta from "@/data/galleryMeta.json";

const fallbackCategory: Record<string, GalleryCategory> = {
  church: "heritage",
  "church-front": "heritage",
  rizal: "heritage",
  glorietta: "heritage",
  enriquez: "heritage",
  "gala-rodriguez": "heritage",
  "gala-rodriguez-nhi": "heritage",
  "municipal-hall": "heritage",
  "plaza-hall": "heritage",
  emralino: "heritage",
  "lucio-rodriguez": "heritage",
  bagakay: "culture",
  tumbaga: "heritage",
  "fire-station": "town",
  aglipayan: "heritage",
  "town-road": "town",
  colegio: "town",
  carmel: "heritage",
  "love-marker": "town",
  "alcala-pantoc": "barangay",
};

export const galleryPhotos = (meta as Array<GalleryPhoto & { category?: GalleryCategory }>).map(
  (photo) => ({
    ...photo,
    category: photo.category ?? fallbackCategory[photo.id] ?? "town",
  }),
);

export function galleryPhoto(id: string) {
  return galleryPhotos.find((photo) => photo.id === id);
}
