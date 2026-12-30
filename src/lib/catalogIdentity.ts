import { heritageCatalog } from "@/data/heritageCatalog";
import { catalogDisplayName, stripCatalogHtml } from "@/lib/heritageProfile";
import type { HeritageCatalogItem, HeritageCatalogKind } from "@/types/content";

const catalogIndexById = new Map(
  heritageCatalog.map((item, index) => [item.id, index + 1]),
);

export function catalogNumber(id: string) {
  return catalogIndexById.get(id) ?? 0;
}

export function catalogNumberLabel(id: string) {
  const value = catalogNumber(id);
  return value > 0 ? String(value).padStart(3, "0") : "—";
}

export function catalogYearLabel(description: string) {
  const text = stripCatalogHtml(description);
  if (!text) return null;
  const decade = text.match(/\b((?:1[6-9]|20)\d0)s\b/i);
  if (decade) return `${decade[1]}s`;
  const circa = text.match(/\b(?:circa|c\.)\s*((?:1[6-9]|20)\d{2})\b/i);
  if (circa) return `c. ${circa[1]}`;
  const year = text.match(/\b((?:1[6-9]|20)\d{2})\b/);
  return year ? year[1] : null;
}

export function catalogStreetLabel(address: string) {
  const cleaned = address
    .replace(/,?\s*Sariaya,?\s*Quezon( Province)?/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return null;
  const withoutNumber = cleaned.replace(/^#?\d+[A-Za-z]?\s+/, "");
  const street = withoutNumber
    .replace(/\b(cor\.?|corner)\b.*$/i, "")
    .replace(/\b(?:street|st\.?|avenue|ave\.?)\b\.?/gi, "")
    .replace(/[.,;:]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return street || cleaned;
}

export function catalogNoteOrGap(item: HeritageCatalogItem) {
  const description = stripCatalogHtml(item.description);
  if (description) return description;
  return null;
}

export const catalogKindTone: Record<HeritageCatalogKind, string> = {
  house: "archive-tone-house",
  church: "archive-tone-church",
  school: "archive-tone-school",
  civic: "archive-tone-civic",
  plaza: "archive-tone-plaza",
  cemetery: "archive-tone-cemetery",
  ruins: "archive-tone-ruins",
};

export function catalogIdentity(item: HeritageCatalogItem) {
  return {
    number: catalogNumberLabel(item.id),
    name: catalogDisplayName(item.name),
    year: catalogYearLabel(item.description),
    street: catalogStreetLabel(item.address),
    note: catalogNoteOrGap(item),
    tone: catalogKindTone[item.kind],
  };
}
