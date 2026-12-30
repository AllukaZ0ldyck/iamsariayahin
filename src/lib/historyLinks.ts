import { historyEvents } from "@/data/history";
import { catalogHref } from "@/lib/heritageLinks";
import type { HistoryEvent } from "@/types/content";

export function historyEventsForCatalog(catalogId: string): HistoryEvent[] {
  return historyEvents.filter((event) =>
    event.heritageIds?.includes(catalogId),
  );
}

export function historyEventsForBarangaySlug(slug: string): HistoryEvent[] {
  return historyEvents.filter((event) => event.barangaySlugs?.includes(slug));
}

export function heritageHrefList(ids: string[] | undefined) {
  return (ids ?? []).map((id) => ({ id, href: catalogHref(id) }));
}
