import {
  legislationCatalog,
  type LegislativeMeasure,
} from "@/data/legislation";

export type DiscrepancyKind =
  | "duplicate-filing"
  | "number-collision"
  | "related-source"
  | "truncated-title"
  | "number-title-mismatch"
  | "missing-number"
  | "missing-year";

export type CatalogDiscrepancy = {
  id: string;
  kind: DiscrepancyKind;
  title: string;
  detail: string;
  slugs: string[];
};

function normalizeTitle(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function looksTruncated(title: string) {
  return /^(xecutive|utive|ecutive)\b/i.test(title.trim());
}

function titleOrdinanceNumber(title: string) {
  const match = title.match(
    /\b(?:municipal ordinance no\.?|ordinance no\.?|kautusang pambayan blg\.?)\s*([0-9]{2,4}-[0-9]{2,4}|[0-9]{4}-[0-9]{2,4})\b/i,
  );
  return match?.[1] ?? null;
}

export function catalogDiscrepancies(
  source: LegislativeMeasure[] = legislationCatalog,
): CatalogDiscrepancy[] {
  const items: CatalogDiscrepancy[] = [];

  const byNumberYear = new Map<string, LegislativeMeasure[]>();
  for (const record of source) {
    if (!record.number || !record.year) continue;
    const key = `${record.kind}|${record.number}|${record.year}`;
    const list = byNumberYear.get(key) ?? [];
    list.push(record);
    byNumberYear.set(key, list);
  }

  for (const group of byNumberYear.values()) {
    if (group.length < 2) continue;
    const titles = new Set(group.map((item) => normalizeTitle(item.title)));
    const documents = new Set(
      group.map((item) => item.documentNumber).filter(Boolean),
    );
    if (titles.size === 1 && documents.size > 1) {
      items.push({
        id: `dup-${group.map((item) => item.slug).join("-")}`,
        kind: "duplicate-filing",
        title: `Possible duplicate provincial filings for ${group[0].number}`,
        detail:
          "These records share a municipal number, year, and title, but carry different ELIS document numbers and PDF paths. Both source filings are kept. The catalog does not merge them.",
        slugs: group.map((item) => item.slug),
      });
    } else if (titles.size > 1) {
      items.push({
        id: `collision-${group.map((item) => item.slug).join("-")}`,
        kind: "number-collision",
        title: `Same catalog number, different titles: ${group[0].number}`,
        detail:
          "The public sources assign the same number and year to records with different titles. Both entries stay as published. Confirm the signed text with the Sangguniang Bayan secretariat.",
        slugs: group.map((item) => item.slug),
      });
    }
  }

  const byTitle = new Map<string, LegislativeMeasure[]>();
  for (const record of source) {
    const key = normalizeTitle(record.title);
    const list = byTitle.get(key) ?? [];
    list.push(record);
    byTitle.set(key, list);
  }
  for (const group of byTitle.values()) {
    if (group.length < 2) continue;
    const origins = new Set(group.map((item) => item.origin));
    if (origins.size > 1) {
      items.push({
        id: `related-${group.map((item) => item.slug).join("-")}`,
        kind: "related-source",
        title: "Same measure listed from more than one public source",
        detail:
          "A municipal listing and a provincial ELIS record appear to describe the same ordinance. Both source trails are kept so the finding aid stays traceable.",
        slugs: group.map((item) => item.slug),
      });
    }
  }

  for (const record of source) {
    if (looksTruncated(record.title)) {
      items.push({
        id: `trunc-${record.slug}`,
        kind: "truncated-title",
        title: "Source title appears truncated",
        detail: `The public title is recorded as “${record.title.slice(0, 80)}…”. The catalog keeps that source wording and does not restore missing letters.`,
        slugs: [record.slug],
      });
    }

    const titleNumber =
      titleOrdinanceNumber(record.title) ??
      record.title.match(/^(\d{4}-\d{2,4})\b/)?.[1] ??
      null;
    if (
      record.number &&
      titleNumber &&
      record.number !== titleNumber &&
      !record.number.includes(titleNumber)
    ) {
      items.push({
        id: `num-${record.slug}`,
        kind: "number-title-mismatch",
        title: `Catalog number ${record.number} differs from the number in the title`,
        detail: `The title names ${titleNumber}. The catalog number is left as recorded from the source index.`,
        slugs: [record.slug],
      });
    }

    if (!record.number) {
      items.push({
        id: `missing-number-${record.slug}`,
        kind: "missing-number",
        title: "No document number published",
        detail:
          "The source used here does not give a municipal or provincial number. The record stays unnumbered.",
        slugs: [record.slug],
      });
    }

    if (!record.year) {
      items.push({
        id: `missing-year-${record.slug}`,
        kind: "missing-year",
        title: "No year published",
        detail: "The source used here does not give a year. The record stays undated.",
        slugs: [record.slug],
      });
    }
  }

  return items;
}

export function discrepanciesFor(slug: string) {
  return catalogDiscrepancies().filter((item) => item.slugs.includes(slug));
}

export function catalogAuditSummary() {
  const discrepancies = catalogDiscrepancies();
  return {
    total: legislationCatalog.length,
    withPdf: legislationCatalog.filter((item) => item.attachments.length > 0)
      .length,
    withoutPdf: legislationCatalog.filter((item) => item.attachments.length === 0)
      .length,
    provincialReviewWrappers: legislationCatalog.filter(
      (item) =>
        item.elisType === "SP Resolution" &&
        item.kind !== "resolution" &&
        item.kind !== "provincial-review",
    ).length,
    discrepancies,
  };
}
