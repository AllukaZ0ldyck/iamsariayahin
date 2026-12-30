"use client";

import { useMemo, useState } from "react";
import { bulletinItems } from "@/data/directory";

const categoryColors: Record<string, string> = {
  announcement: "bg-coconut/10 text-coconut",
  health: "bg-terracotta/15 text-terracotta-deep",
  sports: "bg-banahaw/15 text-banahaw",
  youth: "bg-banahaw-soft/20 text-banahaw",
  livelihood: "bg-parchment-deep text-coconut",
};

const categories = [
  "all",
  "announcement",
  "health",
  "livelihood",
  "sports",
  "youth",
] as const;

export function BulletinBoard() {
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const items = useMemo(
    () =>
      bulletinItems.filter((item) =>
        category === "all" ? true : item.category === category,
      ),
    [category],
  );

  return (
    <div className="space-y-4">
      <p className="rounded-2xl border border-hairline bg-card px-4 py-3 text-sm text-muted">
        As of December 2026. Sourced reports from the municipal site, Sariaya
        PIO coverage, and local news. This is not a live LGU feed—confirm newer
        details with the municipality or Sariaya PIO.
      </p>
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`scene-chip ${category === item ? "is-active" : ""}`}
          >
            {item === "all" ? "All notes" : item}
          </button>
        ))}
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="glass-card p-4">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${categoryColors[item.category]}`}
              >
                {item.category}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-lg text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-coconut">{item.summary}</p>
            <p className="mt-3 text-xs text-muted">{item.dateLabel}</p>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-semibold text-terracotta hover:underline"
              >
                {item.sourceLabel ?? "Source"}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
