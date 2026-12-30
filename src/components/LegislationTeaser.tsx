"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  kindLabels,
  legislationCatalog,
  type MeasureKind,
} from "@/data/legislation";

const featuredKinds: MeasureKind[] = [
  "ordinance",
  "resolution",
  "appropriation",
  "kautusan",
];

export function LegislationTeaser() {
  const [kind, setKind] = useState<MeasureKind>("ordinance");
  const items = useMemo(
    () =>
      legislationCatalog
        .filter((item) => item.kind === kind)
        .slice(0, 4),
    [kind],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {featuredKinds.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setKind(item)}
            className={`scene-chip ${kind === item ? "is-active" : ""}`}
          >
            {kindLabels[item]}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/legislation/${item.slug}`}
            className="glass-card p-4 transition hover:-translate-y-0.5"
          >
            <p className="font-mono-metric text-[10px] text-terracotta uppercase">
              {item.number ?? kindLabels[item.kind]}
              {item.year ? ` · ${item.year}` : ""}
            </p>
            <p className="mt-1 font-semibold text-ink">{item.shortTitle}</p>
            <p className="mt-2 line-clamp-2 text-xs text-muted">{item.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
