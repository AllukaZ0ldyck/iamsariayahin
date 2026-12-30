import type { HeritageCatalogItem, HeritageCatalogKind } from "@/types/content";
import catalog from "@/data/heritageCatalog.json";

export const heritageCatalog = catalog as HeritageCatalogItem[];

export const catalogKindLabels: Record<HeritageCatalogKind, string> = {
  house: "Ancestral / heritage house",
  church: "Church or seminary",
  school: "School or Gabaldon fabric",
  cemetery: "Cemetery or mausoleum",
  plaza: "Plaza monument",
  civic: "Civic building",
  ruins: "Ruins",
};

export const catalogSource = {
  label: "Wikipedia – List of Cultural Properties in Sariaya, Quezon",
  url: "https://en.wikipedia.org/wiki/List_of_Cultural_Properties_of_the_Philippines_in_Sariaya,_Quezon",
};
