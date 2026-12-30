import Link from "next/link";
import {
  catalogAuditSummary,
  type CatalogDiscrepancy,
} from "@/lib/legislationAudit";

const kindLabel: Record<CatalogDiscrepancy["kind"], string> = {
  "duplicate-filing": "Possible duplicate filing",
  "number-collision": "Number collision",
  "related-source": "Related source records",
  "truncated-title": "Truncated source title",
  "number-title-mismatch": "Number and title differ",
  "missing-number": "Number unpublished",
  "missing-year": "Year unpublished",
};

export function LegislationAuditNotes() {
  const summary = catalogAuditSummary();

  return (
    <section id="audit" className="record-panel mt-14 p-5">
      <p className="font-mono-metric text-[10px] tracking-[0.16em] text-terracotta uppercase">
        Source audit
      </p>
      <h2 className="mt-2 text-3xl text-ink">Catalog discrepancies</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-coconut">
        {summary.total} records were checked for classification, titles, dates,
        numbers, PDF associations, duplicate filings, and source references.
        Uncertain fields stay as published. Nothing in this list silently
        rewrites a source title, number, or PDF.
      </p>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-muted uppercase">Records with a PDF</dt>
          <dd className="font-mono-metric text-2xl text-ink">{summary.withPdf}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted uppercase">No public PDF on file</dt>
          <dd className="font-mono-metric text-2xl text-ink">{summary.withoutPdf}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted uppercase">
            Provincial review wrappers
          </dt>
          <dd className="font-mono-metric text-2xl text-ink">
            {summary.provincialReviewWrappers}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted">
        Many municipal ordinances appear on Quezon ELIS as Sangguniang
        Panlalawigan resolutions because the provincial file is the review
        record. The catalog keeps the municipal kind and the ELIS type side by
        side.
      </p>
      <ul className="mt-6 space-y-3">
        {summary.discrepancies.map((item) => (
          <li key={item.id} className="border-l-2 border-terracotta pl-3">
            <p className="font-mono-metric text-[10px] tracking-wide text-terracotta uppercase">
              {kindLabel[item.kind]}
            </p>
            <p className="mt-1 font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-sm text-coconut">{item.detail}</p>
            <p className="mt-2 flex flex-wrap gap-2">
              {item.slugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/legislation/${slug}`}
                  className="text-sm font-semibold text-terracotta hover:underline"
                >
                  {slug}
                </Link>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
