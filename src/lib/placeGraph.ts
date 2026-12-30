import { barangays, getBarangay } from "@/data/barangays";
import { historyEvents } from "@/data/history";
import { resorts } from "@/data/tourism";
import {
  catalogDisplayName,
  catalogItemsForBarangay,
} from "@/lib/heritageProfile";
import { normalizeBarangayName } from "@/lib/barangayMatch";
import type { Barangay, HistoryEvent, Resort } from "@/types/content";
import { visitPaths } from "@/lib/heritageLinks";

export { visitPaths };

export type RelatedLink = {
  href: string;
  label: string;
  detail: string;
};

export function resortsForBarangay(barangay: Barangay): Resort[] {
  const key = normalizeBarangayName(barangay.name);
  return resorts.filter(
    (resort) => normalizeBarangayName(resort.barangay) === key,
  );
}

export function barangaySlugForResort(resort: Resort) {
  const key = normalizeBarangayName(resort.barangay);
  return (
    barangays.find((barangay) => normalizeBarangayName(barangay.name) === key)
      ?.slug ?? null
  );
}

export function historyForBarangay(slug: string): HistoryEvent[] {
  const rules: Record<string, string[]> = {
    castanas: ["1599", "1631"],
    "tumbaga-1": ["1734-1743", "1748"],
    "tumbaga-2": ["1734-1743"],
    "barangay-1": ["1748", "1930s", "2008"],
    "barangay-2": ["1748", "1930s", "2008"],
    "barangay-3": ["1748", "1930s", "2008"],
    "barangay-4": ["1930s", "2008"],
    "barangay-5": ["1930s", "2008", "2025-new-hall"],
    "barangay-6": ["1930s", "2025-new-hall"],
  };
  const ids = new Set(rules[slug] ?? []);
  for (const event of historyEvents) {
    if (event.barangaySlugs?.includes(slug)) ids.add(event.id);
  }
  return historyEvents.filter((event) => ids.has(event.id));
}

export function relatedLinksForBarangay(slug: string): RelatedLink[] {
  const barangay = getBarangay(slug);
  if (!barangay) return [];

  const links: RelatedLink[] = [];
  const heritage = catalogItemsForBarangay(slug).slice(0, 4);
  for (const item of heritage) {
    links.push({
      href: `/heritage/${item.id}`,
      label: catalogDisplayName(item.name),
      detail: "Cultural property",
    });
  }

  for (const resort of resortsForBarangay(barangay).slice(0, 3)) {
    links.push({
      href: "/explore#resorts",
      label: resort.name,
      detail: "Listed resort",
    });
  }

  for (const event of historyForBarangay(slug).slice(0, 3)) {
    links.push({
      href: `/history#${event.id}`,
      label: event.title,
      detail: event.year,
    });
  }

  if (barangay.zone === "poblacion") {
    links.push({
      href: "/heritage",
      label: "Poblacion heritage walk",
      detail: "Walking tour",
    });
    links.push({
      href: "/culture",
      label: "Agawan Festival",
      detail: "Town feast",
    });
  }
  if (barangay.zone === "coastal") {
    links.push({
      href: "/explore#resorts",
      label: "Coastal resort directory",
      detail: "Visit",
    });
    links.push({
      href: "/explore#itinerary",
      label: "Beach day-trip plan",
      detail: "Itinerary",
    });
  }
  if (barangay.zone === "upland") {
    links.push({
      href: "/explore",
      label: "Banahaw visitor notes",
      detail: "Eco guidelines",
    });
  }
  if (barangay.zone === "plains") {
    links.push({
      href: "/culture",
      label: "Harvest festival and food",
      detail: "Culture",
    });
  }

  links.push({
    href: "/explore#itinerary",
    label: "Build a Sariaya day trip",
    detail: "Plan a visit",
  });

  const seen = new Set<string>();
  return links.filter((link) => {
    const key = `${link.href}-${link.label}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

