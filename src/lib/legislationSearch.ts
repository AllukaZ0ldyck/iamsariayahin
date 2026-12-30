import {
  kindLabels,
  legislationCatalog,
  topicLabels,
  type LegislativeMeasure,
  type MeasureKind,
} from "@/data/legislation";

export type MeasureFilters = {
  query: string;
  kind: MeasureKind | "all";
  year: number | "all";
  topic: string | "all";
  hasPdf?: boolean;
};

export function filterMeasures(
  filters: MeasureFilters,
  source: LegislativeMeasure[] = legislationCatalog,
) {
  const q = filters.query.trim().toLowerCase();
  return source.filter((item) => {
    if (filters.kind !== "all" && item.kind !== filters.kind) return false;
    if (filters.year !== "all" && item.year !== filters.year) return false;
    if (filters.topic !== "all" && !item.topics.includes(filters.topic)) {
      return false;
    }
    if (filters.hasPdf && item.attachments.length === 0) return false;
    if (!q) return true;
    const hay = [
      item.title,
      item.shortTitle,
      item.summary,
      item.number ?? "",
      item.status,
      kindLabels[item.kind],
      item.category ?? "",
      ...item.topics.map((topic) => topicLabels[topic] ?? topic),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
