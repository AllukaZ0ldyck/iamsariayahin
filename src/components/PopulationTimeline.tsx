"use client";

import { useState } from "react";
import { censusSeries } from "@/data/civic";

export function PopulationTimeline() {
  const [index, setIndex] = useState(censusSeries.length - 1);
  const point = censusSeries[index];
  const peak = censusSeries[censusSeries.length - 1].population;
  const prev = index > 0 ? censusSeries[index - 1] : null;
  const delta = prev ? point.population - prev.population : null;

  return (
    <div className="editorial-panel p-5">
      <p className="section-index">Census timeline</p>
      <h2 className="mt-1 font-serif text-2xl text-ink">Sariaya since 1903</h2>
      <p className="mt-4 font-mono-metric text-4xl text-terracotta">
        {point.population.toLocaleString()}
      </p>
      <p className="text-sm text-muted">
        {point.year} census
        {delta !== null ? ` · ${delta > 0 ? "+" : ""}${delta.toLocaleString()} since ${prev?.year}` : ""}
      </p>
      <input
        type="range"
        min={0}
        max={censusSeries.length - 1}
        value={index}
        onChange={(event) => setIndex(Number(event.target.value))}
        className="mt-4 w-full"
        aria-label="Census year"
      />
      <div className="mt-4 flex h-24 items-end gap-1">
        {censusSeries.map((item, itemIndex) => (
          <button
            key={item.year}
            type="button"
            onClick={() => setIndex(itemIndex)}
            className={`flex-1 rounded-sm ${
              itemIndex === index ? "bg-terracotta" : "bg-banahaw/60"
            }`}
            style={{ height: `${Math.max(10, (item.population / peak) * 100)}%` }}
            aria-label={`${item.year}: ${item.population}`}
          />
        ))}
      </div>
    </div>
  );
}
