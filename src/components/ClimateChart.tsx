"use client";

import { useState } from "react";
import { climateNote, rainfallMm } from "@/data/civic";

export function ClimateChart() {
  const [active, setActive] = useState(10);
  const peak = Math.max(...rainfallMm.map((item) => item.mm));
  const current = rainfallMm[active];

  return (
    <div className="editorial-panel p-5">
      <p className="section-index">Climate sketch</p>
      <h2 className="mt-1 font-serif text-2xl text-ink">Rain through the year</h2>
      <p className="mt-2 text-sm text-muted">{climateNote}</p>
      <div className="mt-5 flex h-40 items-end gap-1">
        {rainfallMm.map((item, index) => (
          <button
            key={item.month}
            type="button"
            onClick={() => setActive(index)}
            className="flex flex-1 flex-col items-center gap-1"
            aria-label={`${item.month}: ${item.mm} mm`}
          >
            <span
              className={`w-full rounded-sm ${
                index === active ? "bg-terracotta" : "bg-banahaw/70"
              }`}
              style={{ height: `${Math.max(8, (item.mm / peak) * 100)}%` }}
            />
            <span className="font-mono-metric text-[10px] text-muted">
              {item.month}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-3 font-mono-metric text-sm text-ink">
        {current.month}: {current.mm} mm average rainfall
      </p>
    </div>
  );
}
