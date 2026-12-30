import Link from "next/link";
import { kindLabels, measuresForBarangay } from "@/data/legislation";

export function BarangayLegislation({ slug }: { slug: string }) {
  const measures = measuresForBarangay(slug);
  if (measures.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-2xl text-ink">Legislative records naming this barangay</h2>
      <p className="mt-2 text-sm text-muted">
        Matches come from titles in the public catalog. A missing hit does not
        mean the barangay is outside a town-wide ordinance.
      </p>
      <ul className="mt-4 grid gap-2">
        {measures.map((item) => (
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
  );
}
