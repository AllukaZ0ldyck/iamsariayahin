import Link from "next/link";
import { getBarangay } from "@/data/barangays";
import {
  kindLabels,
  relatedMeasures,
  topicLabels,
  type LegislativeMeasure,
} from "@/data/legislation";
import { residentBrief } from "@/lib/plainMeasure";
import { discrepanciesFor } from "@/lib/legislationAudit";

export function MeasureDetail({ measure }: { measure: LegislativeMeasure }) {
  const related = relatedMeasures(measure);
  const brief = residentBrief(measure);
  const discrepancies = discrepanciesFor(measure.slug);

  return (
    <div>
      <Link
        href="/legislation"
        className="text-sm font-semibold text-terracotta hover:underline"
      >
        ← Legislative catalog
      </Link>
      <p className="mt-6 font-mono-metric text-[11px] tracking-[0.16em] text-terracotta uppercase">
        {kindLabels[measure.kind]}
        {measure.number ? ` · ${measure.number}` : ""}
        {measure.year ? ` · ${measure.year}` : ""}
      </p>
      <h1 className="mt-2 text-3xl text-ink sm:text-4xl">{measure.shortTitle}</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-coconut">
        {measure.title}
      </p>
      <p className="mt-3 text-sm text-muted">{measure.status}</p>
      {measure.elisType ? (
        <p className="mt-1 text-sm text-muted">ELIS type: {measure.elisType}</p>
      ) : null}
      {discrepancies.length > 0 ? (
        <section className="record-panel mt-6 p-4">
          <h2 className="text-lg text-ink">Source notes</h2>
          <ul className="mt-3 space-y-2">
            {discrepancies.map((item) => (
              <li key={item.id} className="text-sm text-coconut">
                <span className="font-semibold text-ink">{item.title}.</span>{" "}
                {item.detail}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-2">
        {measure.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-full bg-parchment-deep px-3 py-1 text-xs font-semibold text-coconut"
          >
            {topicLabels[topic] ?? topic}
          </span>
        ))}
      </div>

      <section className="glass-card mt-8 p-5">
        <h2 className="text-xl text-ink">In resident language</h2>
        <p className="mt-3 text-sm leading-relaxed text-coconut">{brief.headline}</p>
        <p className="mt-2 text-sm text-muted">Topics: {brief.topics}. {brief.who}</p>
        <p className="mt-2 text-sm text-coconut">{brief.action}</p>
        <p className="mt-2 text-xs text-muted">{brief.note}</p>
      </section>

      <section className="glass-card mt-6 p-5">
        <h2 className="text-xl text-ink">What the public record says</h2>
        <p className="mt-3 text-sm leading-relaxed text-coconut">
          {measure.summary}
        </p>
        {measure.sponsor ? (
          <p className="mt-3 text-sm text-muted">Sponsor noted: {measure.sponsor}</p>
        ) : null}
        {measure.sessionDate ? (
          <p className="mt-1 text-sm text-muted">
            Session date noted: {measure.sessionDate}
          </p>
        ) : null}
        {measure.amountPhp ? (
          <p className="mt-1 font-mono-metric text-sm text-ink">
            Amount: ₱
            {measure.amountPhp.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })}
          </p>
        ) : null}
      </section>

      {measure.attachments.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-xl text-ink">Files</h2>
          <ul className="mt-3 space-y-2">
            {measure.attachments.map((href) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-terracotta hover:underline"
                >
                  Open attached PDF
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {measure.barangaySlugs.length > 0 ? (
        <section className="mt-8">
          <h2 className="text-xl text-ink">Barangays named in the record</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {measure.barangaySlugs.map((slug) => {
              const barangay = getBarangay(slug);
              return (
                <li key={slug}>
                  <Link
                    href={`/barangays/${slug}`}
                    className="inline-block rounded-full bg-white px-3 py-1 text-sm text-ink ring-1 ring-coconut/15 hover:ring-terracotta"
                  >
                    {barangay?.name ?? slug}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mt-8">
        <h2 className="text-xl text-ink">Sources</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {measure.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta hover:underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <dl className="mt-4 grid gap-2 text-sm text-coconut">
          <div>
            <dt className="text-xs text-muted uppercase">Catalog origin</dt>
            <dd>{measure.origin}</dd>
          </div>
          {measure.documentNumber ? (
            <div>
              <dt className="text-xs text-muted uppercase">ELIS document</dt>
              <dd className="font-mono-metric">{measure.documentNumber}</dd>
            </div>
          ) : null}
          {measure.elisNo ? (
            <div>
              <dt className="text-xs text-muted uppercase">ELIS number</dt>
              <dd className="font-mono-metric">{measure.elisNo}</dd>
            </div>
          ) : null}
          {measure.category ? (
            <div>
              <dt className="text-xs text-muted uppercase">Source category</dt>
              <dd>{measure.category}</dd>
            </div>
          ) : null}
        </dl>
      </section>

      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl text-ink">Related records</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/legislation/${item.slug}`}
                  className="glass-card block p-4 hover:-translate-y-0.5"
                >
                  <span className="font-mono-metric text-[10px] text-terracotta uppercase">
                    {kindLabels[item.kind]}
                    {item.number ? ` · ${item.number}` : ""}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink">
                    {item.shortTitle}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
